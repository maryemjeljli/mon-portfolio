import { useRef, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Html, Sparkles } from '@react-three/drei'
import { useScrollProgress } from '../hooks/useScrollProgress'

function CameraRig({ progressRef }) {
  useFrame(({ camera }) => {
    const p = progressRef.current
    camera.position.z = 7 - p * 3.5
    camera.position.y = p * -0.3
    camera.lookAt(0, 0, 0)
  })
  return null
}

function CodeWindow() {
  return (
    <Html transform distanceFactor={4} position={[0, 0, 0]} style={{ pointerEvents: 'none' }}>
     <div className="w-[85vw] max-w-[480px] rounded-xl overflow-hidden border border-accent/30 shadow-2xl shadow-accent/20 bg-[#0d0d14]/90 backdrop-blur">
        <div className="flex items-center gap-2 px-4 py-3 bg-[#13131a] border-b border-white/5">
          <span className="w-3 h-3 rounded-full bg-red-400/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <span className="w-3 h-3 rounded-full bg-green-400/80" />
          <span className="ml-3 text-xs text-text-secondary font-body">portfolio.jsx</span>
        </div>
        <pre className="p-5 text-[13px] leading-relaxed font-mono">
          <code>
            <span className="text-accent-light">const</span> <span className="text-text">dev</span> = {'{'}
            {'\n'}  role: <span className="text-green-400">'Ingénieure Informatique'</span>,
            {'\n'}  Name: [<span className="text-green-400">'Mariem'</span> <span className="text-green-400">'Jeljli'</span>],
            {'\n'}  passion: <span className="text-green-400">'AI × Web × Mobile'</span>,
            {'\n'}  available: <span className="text-accent-light">true</span>
            {'\n'}{'}'}
          </code>
        </pre>
      </div>
    </Html>
  )
}

function AIHalo() {
  const meshRef = useRef()
  useFrame((state, delta) => {
    if (meshRef.current) meshRef.current.rotation.z += delta * 0.1
  })
  return (
    <mesh ref={meshRef} position={[0, 0, -0.5]}>
      <ringGeometry args={[2.2, 2.25, 64]} />
      <meshBasicMaterial color="#6366f1" transparent opacity={0.4} />
    </mesh>
  )
}

export default function HeroScrollSection() {
  const containerRef = useRef(null)
  const progress = useScrollProgress(containerRef)
  const fadeRef = useRef(null)

  useEffect(() => {
    let raf
    const fadeStart = 0.7
    const update = () => {
      const p = progress.current
      let opacity = 1
      if (p > fadeStart) {
        opacity = Math.max(1 - (p - fadeStart) / (1 - fadeStart), 0)
      }
      if (fadeRef.current) fadeRef.current.style.opacity = opacity
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [progress])

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={fadeRef} className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.6} />
              <pointLight position={[3, 3, 3]} intensity={1} color="#a78bfa" />
              <pointLight position={[-3, -2, 2]} intensity={0.6} color="#6366f1" />

              <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
                <CodeWindow />
                <AIHalo />
              </Float>

              <Sparkles count={100} scale={7} size={2} speed={0.25} color="#a78bfa" opacity={0.5} />
              <Environment preset="city" />
              <CameraRig progressRef={progress} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </div>
  )
}