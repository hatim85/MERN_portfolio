"use client"

import { useEffect, useRef, useState } from "react"

export function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<any>(null)
  const animationRef = useRef<number>()
  const [isMobile, setIsMobile] = useState(false)
  const [isLowPerformance, setIsLowPerformance] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
      )
    }

    const checkPerformance = () => {
      // Reduce complexity on lower-end devices
      setIsLowPerformance(navigator.hardwareConcurrency < 4 || window.innerWidth < 768)
    }

    checkMobile()
    checkPerformance()
    window.addEventListener("resize", checkMobile)

    let THREE: any
    let scene: any,
      camera: any,
      renderer: any,
      nodes: any[] = []

    const initThree = async () => {
      // Dynamic import for Three.js to avoid SSR issues
      THREE = await import("three")

      // Scene setup
      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile })

      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setClearColor(0x000000, 0)
      renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2))

      if (mountRef.current) {
        mountRef.current.appendChild(renderer.domElement)
      }

      const nodeCount = isLowPerformance ? 8 : isMobile ? 12 : 20
      const nodeGeometry = new THREE.SphereGeometry(isMobile ? 0.08 : 0.1, isMobile ? 8 : 16, isMobile ? 8 : 16)
      const nodeMaterial = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: isMobile ? 0.6 : 0.8,
      })

      // Create floating nodes
      for (let i = 0; i < nodeCount; i++) {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial.clone())
        const spread = isMobile ? 6 : 10
        node.position.set(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread,
        )
        nodes.push(node)
        scene.add(node)
      }

      // Create connections between nodes
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: isMobile ? 0.2 : 0.3,
      })

      const connectionProbability = isMobile ? 0.8 : 0.7
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (Math.random() > connectionProbability) {
            const points = [nodes[i].position, nodes[j].position]
            const geometry = new THREE.BufferGeometry().setFromPoints(points)
            const line = new THREE.Line(geometry, lineMaterial)
            scene.add(line)
          }
        }
      }

      camera.position.z = isMobile ? 6 : 5

      // Animation loop
      const animate = () => {
        animationRef.current = requestAnimationFrame(animate)

        const rotationSpeed = isMobile ? 0.005 : 0.01
        const floatSpeed = isMobile ? 0.0005 : 0.001
        const sceneRotationSpeed = isMobile ? 0.001 : 0.002

        // Rotate nodes
        nodes.forEach((node, index) => {
          node.rotation.x += rotationSpeed
          node.rotation.y += rotationSpeed
          node.position.y += Math.sin(Date.now() * floatSpeed + index) * floatSpeed
        })

        // Rotate entire scene slowly
        scene.rotation.y += sceneRotationSpeed

        renderer.render(scene, camera)
      }

      animate()

      // Handle resize
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2))
      }

      window.addEventListener("resize", handleResize)
      sceneRef.current = { scene, camera, renderer, handleResize }
    }

    initThree()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (sceneRef.current) {
        window.removeEventListener("resize", sceneRef.current.handleResize)
        window.removeEventListener("resize", checkMobile)
        if (mountRef.current && sceneRef.current.renderer.domElement) {
          mountRef.current.removeChild(sceneRef.current.renderer.domElement)
        }
        sceneRef.current.renderer.dispose()
      }
    }
  }, [isMobile, isLowPerformance])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: isMobile
          ? "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.05) 0%, rgba(15, 23, 42, 1) 70%)"
          : "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.1) 0%, rgba(15, 23, 42, 1) 70%)",
      }}
    />
  )
}
