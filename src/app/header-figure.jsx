'use client'

import { useEffect, useRef } from 'react'

const width = 68
const height = 43
const ledge = 34
const duration = 4200

function ramp(time, start, end) {
  return Math.max(0, Math.min(1, (time - start) / (end - start)))
}

function ease(progress) {
  return progress * progress * (3 - 2 * progress)
}

function stroke(context, ...points) {
  context.beginPath()
  context.moveTo(...points[0])
  for (const point of points.slice(1)) context.lineTo(...point)
  context.stroke()
}

function drawFigure(context, time, paper) {
  const climb = ease(ramp(time, 560, 1580))
  const walk = ramp(time, 1580, 2820)
  const sit = ease(ramp(time, 2820, 3290))
  const sway = Math.sin(walk * Math.PI * 6) * (1 - sit)
  const kick = Math.sin(ramp(time, 3290, duration) * Math.PI * 2) * 1.6 * sit
  const hipX = 9 + walk * 40
  const hipY = 20 + (1 - climb) * 24 + sit * 13
  const lean = (1 - climb) * 3 + sway * 0.45
  const shoulderX = hipX - 1.4 + lean
  const shoulderY = hipY - 9.7
  const headX = shoulderX + 0.1
  const headY = shoulderY - 4.9
  const kneeY = hipY + 6.3 - sit * 4.5

  context.clearRect(0, 0, width, height)
  context.save()
  if (time < 2820) {
    context.beginPath()
    context.rect(0, 0, width, ledge)
    context.clip()
  }

  context.globalAlpha = ease(ramp(time, 80, 350))
  context.strokeStyle = '#4c4c4c'
  context.fillStyle = paper
  context.lineWidth = 0.8
  context.lineCap = 'round'
  context.lineJoin = 'round'

  const farKnee = hipX - sway * 2.2 + sit * 4.6
  const farAnkle = farKnee - 0.6 + sway * 1.2 + kick * 0.3
  stroke(context, [hipX - 0.7, hipY], [farKnee, kneeY], [farAnkle, hipY + 12.2 - sit * 7.1], [farAnkle + 1.8, hipY + 12.5 - sit * 7.1])

  const nearKnee = hipX + sway * 2.5 + sit * 6.6
  const nearAnkle = nearKnee - sway * 0.9 + kick
  stroke(context, [hipX + 0.6, hipY], [nearKnee, kneeY + 0.9], [nearAnkle, hipY + 12.4 - sit * 5.8], [nearAnkle + 2.2, hipY + 12.8 - sit * 5.8])

  context.beginPath()
  context.moveTo(shoulderX - 0.9, shoulderY)
  context.quadraticCurveTo(shoulderX - 2, shoulderY + 3.6, hipX - 1.2, hipY)
  context.quadraticCurveTo(hipX + 0.6, hipY + 0.8, hipX + 1.8, hipY - 0.4)
  context.quadraticCurveTo(shoulderX + 1.7, shoulderY + 3.2, shoulderX + 0.5, shoulderY)
  context.closePath()
  context.fill()
  context.stroke()

  const elbow = shoulderX + 1.2 + sway
  stroke(context, [shoulderX + 0.2, shoulderY + 1.2], [elbow, shoulderY + 5], [elbow + 0.8 + sit * 2.9, shoulderY + 7.4 - sit * 0.9])
  stroke(context, [headX, headY + 2.7], [shoulderX, shoulderY])

  context.beginPath()
  context.ellipse(headX, headY, 2.4, 3.05, -0.17, 0, Math.PI * 2)
  context.fill()
  context.stroke()
  context.beginPath()
  context.moveTo(headX - 1.85, headY - 1.55)
  context.quadraticCurveTo(headX + 0.05, headY - 2.6, headX + 1.7, headY - 1.45)
  context.stroke()
  context.fillStyle = '#4c4c4c'
  context.fillRect(headX + 1.1, headY - 0.15, 0.65, 0.65)
  context.restore()
}

export default function HeaderFigure() {
  const canvas = useRef(null)

  useEffect(() => {
    const element = canvas.current
    const context = element.getContext('2d')
    if (!context) return

    const scale = window.devicePixelRatio || 1
    element.width = width * scale
    element.height = height * scale
    context.scale(scale, scale)
    const paper = getComputedStyle(element).getPropertyValue('--paper').trim()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    let startedAt

    function animate(now) {
      startedAt ??= now
      const time = Math.min(now - startedAt, duration)
      drawFigure(context, time, paper)
      if (time < duration) frame = window.requestAnimationFrame(animate)
    }

    function settle() {
      window.cancelAnimationFrame(frame)
      drawFigure(context, duration, paper)
    }

    if (motion.matches) settle()
    else frame = window.requestAnimationFrame(animate)

    motion.addEventListener('change', settle)
    return () => {
      window.cancelAnimationFrame(frame)
      motion.removeEventListener('change', settle)
    }
  }, [])

  return <canvas className="header-figure" width={width} height={height} ref={canvas} aria-hidden="true" />
}
