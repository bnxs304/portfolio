import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { profile, universeBodies } from '../data/site.js'

function makeLabelSprite(text, active) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  const font = '650 24px Outfit, Segoe UI, sans-serif'
  context.font = font
  const width = Math.ceil(context.measureText(text).width + 36)
  const height = 46
  canvas.width = width * 2
  canvas.height = height * 2
  context.scale(2, 2)
  context.font = font
  context.fillStyle = active ? 'rgba(232, 194, 122, 0.96)' : 'rgba(6, 14, 24, 0.9)'
  context.strokeStyle = active ? '#e8c27a' : 'rgba(126, 240, 255, 0.72)'
  context.lineWidth = 2
  context.beginPath()
  context.roundRect(1, 1, width - 2, height - 2, 8)
  context.fill()
  context.stroke()
  context.fillStyle = active ? '#16120c' : '#e8fbff'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(text, width / 2, height / 2 + 1)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  })
  const sprite = new THREE.Sprite(material)
  sprite.scale.set(width / 98, height / 98, 1)
  sprite.renderOrder = 10
  sprite.raycast = () => null
  sprite.userData.dispose = () => {
    texture.dispose()
    material.dispose()
  }
  return sprite
}

function PlanetLabel({ text, active, offset, outward = 0 }) {
  const sprite = useMemo(() => makeLabelSprite(text, active), [text, active])
  const ref = useRef()

  useEffect(() => () => sprite.userData.dispose?.(), [sprite])

  useFrame(() => {
    if (!ref.current || !outward) return
    const parent = ref.current.parent
    if (!parent) return
    const radius = Math.hypot(parent.position.x, parent.position.z) || 1
    ref.current.position.set(
      (parent.position.x / radius) * outward,
      offset,
      (parent.position.z / radius) * outward,
    )
  })

  return <primitive ref={ref} object={sprite} position={[0, offset, 0]} />
}

function Dust() {
  const positions = useMemo(() => {
    const values = new Float32Array(420 * 3)
    for (let i = 0; i < 420; i += 1) {
      const radius = 2.4 + Math.random() * 8.4
      const angle = Math.random() * Math.PI * 2
      values[i * 3] = Math.cos(angle) * radius
      values[i * 3 + 1] = (Math.random() - 0.5) * 1.4
      values[i * 3 + 2] = Math.sin(angle) * radius
    }
    return values
  }, [])

  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#9ad7ff" size={0.035} transparent opacity={0.45} depthWrite={false} />
    </points>
  )
}

function MapPlate() {
  const ticks = useMemo(() => {
    const values = []
    for (let i = 0; i < 24; i += 1) {
      const angle = (i / 24) * Math.PI * 2
      values.push({
        x: Math.cos(angle) * 7.55,
        z: Math.sin(angle) * 7.55,
        rot: -angle,
      })
    }
    return values
  }, [])

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.62, 0]} raycast={() => null}>
        <circleGeometry args={[8.15, 72]} />
        <meshBasicMaterial color="#071422" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} raycast={() => null}>
        <ringGeometry args={[5.62, 5.68, 96]} />
        <meshBasicMaterial color="#7ef0ff" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} raycast={() => null}>
        <ringGeometry args={[7.42, 7.5, 96]} />
        <meshBasicMaterial color="#e8c27a" transparent opacity={0.22} />
      </mesh>
      {ticks.map((tick) => (
        <mesh
          key={`${tick.x}-${tick.z}`}
          position={[tick.x, -0.58, tick.z]}
          rotation={[-Math.PI / 2, 0, tick.rot]}
          raycast={() => null}
        >
          <planeGeometry args={[0.18, 0.035]} />
          <meshBasicMaterial color="#7ef0ff" transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  )
}

function StarCore({ selected, onSelect, onHover }) {
  const glow = useRef()
  const corona = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (glow.current) glow.current.scale.setScalar(1 + Math.sin(t * 1.4) * 0.05)
    if (corona.current) corona.current.rotation.z = t * 0.12
  })

  return (
    <group>
      <mesh
        onClick={(event) => {
          event.stopPropagation()
          onSelect('core')
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          setHovered(true)
          onHover('core')
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          onHover(null)
          document.body.style.cursor = ''
        }}
        scale={selected || hovered ? 1.06 : 1}
      >
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshStandardMaterial
          color="#f6dc96"
          emissive="#e8c27a"
          emissiveIntensity={selected || hovered ? 1.9 : 1.55}
          roughness={0.28}
        />
      </mesh>
      <mesh ref={glow} raycast={() => null}>
        <sphereGeometry args={[1.62, 32, 32]} />
        <meshBasicMaterial color="#e8c27a" transparent opacity={0.16} />
      </mesh>
      <mesh raycast={() => null}>
        <sphereGeometry args={[2.15, 32, 32]} />
        <meshBasicMaterial color="#7ef0ff" transparent opacity={0.05} />
      </mesh>
      <mesh ref={corona} rotation={[-Math.PI / 2.4, 0.2, 0]} raycast={() => null}>
        <ringGeometry args={[1.85, 2.05, 64]} />
        <meshBasicMaterial color="#e8c27a" transparent opacity={0.28} side={THREE.DoubleSide} />
      </mesh>
      <pointLight color="#ffe6b0" intensity={22} distance={30} />
      <PlanetLabel text={profile.name} active={selected} offset={2.35} />
    </group>
  )
}

function Planet({ body, selected, onSelect, onHover }) {
  const group = useRef()
  const spin = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }, delta) => {
    if (group.current) {
      const t = clock.elapsedTime * body.speed + body.phase
      group.current.position.set(Math.cos(t) * body.orbit, Math.sin(t * 0.35) * 0.28, Math.sin(t) * body.orbit)
    }
    if (spin.current) spin.current.rotation.y += delta * 0.35
  })

  return (
    <group ref={group}>
      <mesh
        onClick={(event) => {
          event.stopPropagation()
          onSelect(body.id)
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          setHovered(true)
          onHover(body.id)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          onHover(null)
          document.body.style.cursor = ''
        }}
      >
        <sphereGeometry args={[Math.max(body.size + 0.18, 0.52), 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={spin} scale={selected || hovered ? 1.16 : 1} raycast={() => null}>
        <sphereGeometry args={[body.size, 32, 32]} />
        <meshStandardMaterial
          color={body.color}
          emissive={body.color}
          emissiveIntensity={selected || hovered ? 0.7 : 0.28}
          roughness={0.38}
          metalness={0.18}
        />
      </mesh>
      <mesh scale={1.22} raycast={() => null}>
        <sphereGeometry args={[body.size, 24, 24]} />
        <meshBasicMaterial color={body.color} transparent opacity={selected || hovered ? 0.22 : 0.12} />
      </mesh>
      {body.ring ? (
        <mesh rotation={[-Math.PI / 2.3, 0.18, 0]} raycast={() => null}>
          <ringGeometry args={[body.size + 0.18, body.size + 0.38, 48]} />
          <meshBasicMaterial color={body.color} transparent opacity={0.55} side={THREE.DoubleSide} />
        </mesh>
      ) : null}
      {hovered || selected ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
          <ringGeometry args={[body.size + 0.42, body.size + 0.5, 48]} />
          <meshBasicMaterial color="#7ef0ff" transparent opacity={0.9} />
        </mesh>
      ) : null}
      <PlanetLabel
        text={body.short || body.label}
        active={selected || hovered}
        offset={body.size + 0.98}
        outward={body.kind === 'site' ? 0.92 : 0.7}
      />
    </group>
  )
}

function Orbits({ activeOrbit }) {
  const rings = useMemo(
    () => [...new Set(universeBodies.map((body) => body.orbit))],
    [],
  )

  return rings.map((radius) => {
    const siteRing = radius > 5.6
    return (
      <group key={radius}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.014, radius + 0.014, 128]} />
          <meshBasicMaterial
            color={activeOrbit === radius ? '#7ef0ff' : siteRing ? '#9ad7ff' : '#e8c27a'}
            transparent
            opacity={activeOrbit === radius ? 0.62 : siteRing ? 0.22 : 0.28}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.05, radius + 0.05, 128]} />
          <meshBasicMaterial
            color="#7ef0ff"
            transparent
            opacity={activeOrbit === radius ? 0.1 : 0.035}
          />
        </mesh>
      </group>
    )
  })
}

function CameraRig() {
  const { camera, size } = useThree()

  useEffect(() => {
    const narrow = size.width < 520
    camera.position.set(0, narrow ? 11.2 : 9.2, narrow ? 25.2 : 21.4)
    camera.fov = narrow ? 48 : 42
    camera.updateProjectionMatrix()
  }, [camera, size.width])

  return null
}

function Scene({ selected, onSelect, autoRotate, transparent }) {
  const [hovered, setHovered] = useState(null)
  const [interacting, setInteracting] = useState(false)
  const activeBody = universeBodies.find((body) => body.id === (hovered || selected))

  return (
    <>
      <CameraRig />
      {transparent ? null : <color attach="background" args={['#040812']} />}
      {transparent ? null : <fog attach="fog" args={['#040812', 20, 46]} />}
      <ambientLight intensity={0.36} />
      <Dust />
      <MapPlate />
      <Orbits activeOrbit={activeBody?.orbit} />
      <StarCore selected={selected === 'core'} onSelect={onSelect} onHover={setHovered} />
      {universeBodies.map((body) => (
        <Planet
          key={body.id}
          body={body}
          selected={selected === body.id}
          onSelect={onSelect}
          onHover={setHovered}
        />
      ))}
      <OrbitControls
        enablePan={false}
        minDistance={9}
        maxDistance={28}
        autoRotate={autoRotate && !hovered && !interacting && !selected}
        autoRotateSpeed={0.28}
        onStart={() => setInteracting(true)}
        onEnd={() => setInteracting(false)}
      />
    </>
  )
}

export default function UniverseCanvas({ selected, onSelect, autoRotate = true, transparent = false }) {
  return (
    <Canvas
      camera={{ position: [0, 9.2, 21.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: transparent, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        if (transparent) gl.setClearColor(0x000000, 0)
      }}
    >
      <Scene selected={selected} onSelect={onSelect} autoRotate={autoRotate} transparent={transparent} />
    </Canvas>
  )
}
