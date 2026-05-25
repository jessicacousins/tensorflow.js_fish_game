import { useEffect, useRef, useState, useCallback } from 'react'
import '@tensorflow/tfjs-backend-webgl'

const VIDEO_WIDTH = 640
const VIDEO_HEIGHT = 480
const MIN_KEYPOINT_SCORE = 0.25

function keypointByName(keypoints, name) {
  return keypoints.find((point) => point.name === name || point.part === name)
}

function normalizeHand(hand, width, height) {
  return {
    side: (hand.handedness || '').toLowerCase(),
    landmarks: hand.keypoints.map((point) => ({
      x: point.x / width,
      y: point.y / height,
      z: point.z || 0,
    })),
  }
}

export function useMediaPipe({ enabled=true }={}) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const poseDetectorRef = useRef(null)
  const handDetectorRef = useRef(null)
  const rafRef = useRef(null)
  const streamRef = useRef(null)
  const runningRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)
  const [tracking, setTracking] = useState({ pose:null, hands:[] })
  const lastPoseRef = useRef({x:.5,y:.5})

  const drawFrame = useCallback((video, poses, hands) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const width = video.videoWidth || VIDEO_WIDTH
    const height = video.videoHeight || VIDEO_HEIGHT
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, width, height)
    ctx.save()
    ctx.scale(-1, 1)
    ctx.translate(-width, 0)
    ctx.drawImage(video, 0, 0, width, height)
    ctx.restore()

    ctx.save()
    ctx.strokeStyle = 'rgba(56, 189, 248, .9)'
    ctx.fillStyle = 'rgba(125, 211, 252, .95)'
    ctx.lineWidth = 3

    const pose = poses[0]
    if (pose?.keypoints?.length) {
      pose.keypoints
        .filter((point) => (point.score ?? 1) >= MIN_KEYPOINT_SCORE)
        .forEach((point) => {
          ctx.beginPath()
          ctx.arc(point.x, point.y, 4, 0, Math.PI * 2)
          ctx.fill()
        })
    }

    hands.forEach((hand) => {
      hand.keypoints.forEach((point) => {
        ctx.beginPath()
        ctx.arc(point.x, point.y, 3, 0, Math.PI * 2)
        ctx.fill()
      })
    })
    ctx.restore()
  }, [])

  const updateTracking = useCallback((video, poses, hands) => {
    const width = video.videoWidth || VIDEO_WIDTH
    const height = video.videoHeight || VIDEO_HEIGHT
    const pose = poses[0]
    let poseData = null

    if (pose?.keypoints?.length) {
      const nose = keypointByName(pose.keypoints, 'nose')
      const leftShoulder = keypointByName(pose.keypoints, 'left_shoulder')
      const rightShoulder = keypointByName(pose.keypoints, 'right_shoulder')
      const hasNose = nose && (nose.score ?? 1) >= MIN_KEYPOINT_SCORE
      const hasShoulders =
        leftShoulder && rightShoulder &&
        (leftShoulder.score ?? 1) >= MIN_KEYPOINT_SCORE &&
        (rightShoulder.score ?? 1) >= MIN_KEYPOINT_SCORE

      if (hasNose || hasShoulders) {
        const bodyX = hasShoulders ? (leftShoulder.x + rightShoulder.x) / 2 : nose.x
        const bodyY = hasNose ? nose.y : (leftShoulder.y + rightShoulder.y) / 2
        const prev = lastPoseRef.current
        const targetX = Math.min(Math.max(bodyX / width, 0), 1)
        const targetY = Math.min(Math.max(bodyY / height, 0), 1)
        const sx = prev.x + (targetX - prev.x) * .12
        const sy = prev.y + (targetY - prev.y) * .12
        lastPoseRef.current = {x:sx,y:sy}
        poseData = {x:sx,y:sy}
      }
    }

    setTracking({
      pose: poseData,
      hands: hands.map((hand) => normalizeHand(hand, width, height)),
    })
  }, [])

  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    runningRef.current = true
    setReady(false)
    setError(null)
    setTracking({ pose:null, hands:[] })

    async function init() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Camera API is not available in this browser')
        }

        const [tf, poseDetection, handPoseDetection] = await Promise.all([
          import('@tensorflow/tfjs'),
          import('@tensorflow-models/pose-detection'),
          import('@tensorflow-models/hand-pose-detection'),
        ])

        try {
          await tf.setBackend('webgl')
        } catch {
          await tf.setBackend('cpu')
        }
        await tf.ready()

        const poseDetector = await poseDetection.createDetector(
          poseDetection.SupportedModels.MoveNet,
          {
            modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING,
            enableSmoothing: true,
            minPoseScore: .25,
          },
        )
        const handDetector = await handPoseDetection.createDetector(
          handPoseDetection.SupportedModels.MediaPipeHands,
          {
            runtime: 'tfjs',
            modelType: 'lite',
            maxHands: 2,
          },
        )
        if (cancelled) {
          poseDetector.dispose()
          handDetector.dispose()
          return
        }

        poseDetectorRef.current = poseDetector
        handDetectorRef.current = handDetector

        const video = videoRef.current
        if (!video) return

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {width: VIDEO_WIDTH, height: VIDEO_HEIGHT, facingMode: 'user'},
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        streamRef.current = stream
        video.srcObject = stream
        await video.play()

        if (!cancelled) setReady(true)

        async function detectFrame() {
          if (!runningRef.current || cancelled) return
          try {
            if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
              const [poses, hands] = await Promise.all([
                poseDetector.estimatePoses(video, {maxPoses: 1, flipHorizontal: true}),
                handDetector.estimateHands(video, {flipHorizontal: true, staticImageMode: false}),
              ])
              if (!cancelled) {
                drawFrame(video, poses, hands)
                updateTracking(video, poses, hands)
              }
            }
          } catch (err) {
            console.error(err)
          }
          rafRef.current = requestAnimationFrame(detectFrame)
        }

        rafRef.current = requestAnimationFrame(detectFrame)
      } catch(err) {
        console.error(err)
        if (!cancelled) setError(err.message || 'Camera tracking error')
      }
    }

    init()

    return () => {
      cancelled = true
      runningRef.current = false
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
      if (poseDetectorRef.current?.dispose) poseDetectorRef.current.dispose()
      if (handDetectorRef.current?.dispose) handDetectorRef.current.dispose()
      poseDetectorRef.current = null
      handDetectorRef.current = null
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      const video = videoRef.current
      if (video?.srcObject) video.srcObject = null
    }
  }, [enabled, drawFrame, updateTracking])

  return { videoRef, canvasRef, tracking, ready, error }
}
