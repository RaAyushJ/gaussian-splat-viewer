import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Viewer3DProps {
  fileUrl: string
  fileName: string
}

export default function Viewer3D({ fileUrl, fileName }: Viewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const meshRef = useRef<THREE.Points | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0f172a)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 5
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xffffff, 0.5)
    pointLight.position.set(10, 10, 10)
    scene.add(pointLight)

    // Load PLY file
    const loadPLY = async () => {
      try {
        const response = await fetch(fileUrl)
        const arrayBuffer = await response.arrayBuffer()
        const geometry = parsePLY(arrayBuffer)
        
        if (geometry) {
          const material = new THREE.PointsMaterial({
            size: 0.02,
            sizeAttenuation: true,
            vertexColors: true
          })
          
          const points = new THREE.Points(geometry, material)
          
          // Center the geometry
          geometry.computeBoundingBox()
          const center = new THREE.Vector3()
          geometry.boundingBox?.getCenter(center)
          geometry.translate(-center.x, -center.y, -center.z)
          
          // Scale to fit view
          geometry.computeBoundingSphere()
          const sphere = geometry.boundingSphere
          if (sphere) {
            camera.position.z = sphere.radius * 2.5
          }
          
          scene.add(points)
          meshRef.current = points
        }
      } catch (error) {
        console.error('Error loading PLY:', error)
      }
    }

    loadPLY()

    // Mouse controls
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true
      previousMousePosition = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !meshRef.current) return

      const deltaX = e.clientX - previousMousePosition.x
      const deltaY = e.clientY - previousMousePosition.y

      meshRef.current.rotation.y += deltaX * 0.01
      meshRef.current.rotation.x += deltaY * 0.01

      previousMousePosition = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      isDragging = false
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      camera.position.z += e.deltaY * 0.005
      camera.position.z = Math.max(0.1, Math.min(100, camera.position.z))
    }

    renderer.domElement.addEventListener('mousedown', onMouseDown)
    renderer.domElement.addEventListener('mousemove', onMouseMove)
    renderer.domElement.addEventListener('mouseup', onMouseUp)
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false })

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('mousedown', onMouseDown)
      renderer.domElement.removeEventListener('mousemove', onMouseMove)
      renderer.domElement.removeEventListener('mouseup', onMouseUp)
      renderer.domElement.removeEventListener('wheel', onWheel)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [fileUrl])

  return <div ref={containerRef} className="w-full h-full" />
}

function parsePLY(arrayBuffer: ArrayBuffer): THREE.BufferGeometry | null {
  const view = new DataView(arrayBuffer)
  let offset = 0
  let line = ''
  let vertexCount = 0
  let propertyNames: string[] = []
  let format = 'ascii'

  // Read header
  while (offset < view.byteLength) {
    let char = ''
    while (view.getUint8(offset) !== 10 && offset < view.byteLength) {
      char += String.fromCharCode(view.getUint8(offset))
      offset++
    }
    offset++ // Skip newline

    if (char.startsWith('element vertex')) {
      vertexCount = parseInt(char.split(' ')[2])
    } else if (char.startsWith('format')) {
      format = char.split(' ')[1]
    } else if (char.startsWith('property')) {
      const parts = char.split(' ')
      propertyNames.push(parts[2])
    } else if (char === 'end_header') {
      break
    }
  }

  const geometry = new THREE.BufferGeometry()
  const positions: number[] = []
  const colors: number[] = []

  if (format === 'ascii') {
    for (let i = 0; i < vertexCount; i++) {
      let dataLine = ''
      while (view.getUint8(offset) !== 10 && offset < view.byteLength) {
        dataLine += String.fromCharCode(view.getUint8(offset))
        offset++
      }
      offset++

      const values = dataLine.trim().split(/\s+/)
      const x = parseFloat(values[0])
      const y = parseFloat(values[1])
      const z = parseFloat(values[2])

      positions.push(x, y, z)

      // Extract colors if available
      let r = 1, g = 1, b = 1
      const colorIndices = propertyNames.filter((p, i) => ['red', 'green', 'blue'].includes(p) || p.includes('rgb'))
      if (colorIndices.length > 0) {
        const rIdx = propertyNames.indexOf('red')
        const gIdx = propertyNames.indexOf('green')
        const bIdx = propertyNames.indexOf('blue')
        
        if (rIdx !== -1) r = parseInt(values[rIdx]) / 255
        if (gIdx !== -1) g = parseInt(values[gIdx]) / 255
        if (bIdx !== -1) b = parseInt(values[bIdx]) / 255
      }

      colors.push(r, g, b)
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3))
  if (colors.length > 0) {
    geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3))
  }

  return geometry
}
