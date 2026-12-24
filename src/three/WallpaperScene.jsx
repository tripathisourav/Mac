// import { useEffect, useMemo, useRef } from 'react'
// import { Canvas, useFrame } from '@react-three/fiber'
// import { EffectComposer, Bloom } from '@react-three/postprocessing'
// import * as THREE from 'three'

// const auroraVert = /* glsl */ `
//   void main() {
//     gl_Position = vec4(position.xy, 0.0, 1.0);
//   }
// `

// const auroraFrag = /* glsl */ `
//   precision highp float;
//   uniform float uTime;
//   uniform vec2  uRes;
//   uniform vec2  uMouse;

//   float hash(vec2 p) {
//     return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
//   }
//   float noise(vec2 p) {
//     vec2 i = floor(p), f = fract(p);
//     f = f * f * (3.0 - 2.0 * f);
//     return mix(
//       mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
//       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
//       f.y
//     );
//   }
//   float fbm(vec2 p) {
//     float v = 0.0, a = 0.5;
//     for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
//     return v;
//   }

//   void main() {
//     vec2 uv = gl_FragCoord.xy / uRes;
//     vec2 p  = uv * vec2(uRes.x / uRes.y, 1.0) + uMouse * 0.03;
//     vec2 q  = vec2(
//       fbm(p * 1.6 + uTime * 0.04),
//       fbm(p * 1.6 - uTime * 0.03 + 4.0)
//     );

//     vec3 c = vec3(0.039, 0.039, 0.059);
//     c = mix(c, vec3(0.388, 0.400, 0.945), smoothstep(0.35, 0.80, fbm(p + q)) * 0.65);
//     c = mix(c, vec3(0.545, 0.361, 0.965), smoothstep(0.45, 0.85, fbm(p * 1.3 - q + 2.0)) * 0.55);
//     c = mix(c, vec3(0.078, 0.722, 0.651), smoothstep(0.50, 0.85, fbm(p * 0.9 + q.yx + 7.0)) * 0.45);

//     c *= 1.0 - 0.45 * smoothstep(0.35, 0.90, length(uv - 0.5));
//     c += (hash(gl_FragCoord.xy) - 0.5) * 0.04;

//     gl_FragColor = vec4(c, 1.0);
//   }
// `

// const AuroraPlane = () => {
//   const mat = useRef()
//   const mouse = useRef({ x: 0, y: 0 })

//   useEffect(() => {
//     const onMove = (e) => {
//       mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
//       mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
//     }
//     window.addEventListener('pointermove', onMove)
//     return () => window.removeEventListener('pointermove', onMove)
//   }, [])

//   const uniforms = useMemo(
//     () => ({
//       uTime: { value: 0 },
//       uMouse: { value: new THREE.Vector2(0, 0) },
//       uRes: { value: new THREE.Vector2(1, 1) },
//     }),
//     []
//   )

//   useFrame((state, delta) => {
//     if (!mat.current) return
//     const u = mat.current.uniforms
//     u.uTime.value += delta
//     u.uRes.value.set(state.size.width, state.size.height)
//     u.uMouse.value.x += (mouse.current.x * 0.5 - u.uMouse.value.x) * 0.05
//     u.uMouse.value.y += (mouse.current.y * 0.5 - u.uMouse.value.y) * 0.05
//   })

//   return (
//     <mesh>
//       <planeGeometry args={[2, 2]} />
//       <shaderMaterial
//         ref={mat}
//         vertexShader={auroraVert}
//         fragmentShader={auroraFrag}
//         uniforms={uniforms}
//         depthWrite={false}
//       />
//     </mesh>
//   )
// }

// const Particles = () => {
//   const group = useRef()
//   const count = 90

//   const positions = useMemo(() => {
//     const a = new Float32Array(count * 3)
//     for (let i = 0; i < count; i++) {
//       a[i * 3] = (Math.random() - 0.5) * 2
//       a[i * 3 + 1] = (Math.random() - 0.5) * 2
//       a[i * 3 + 2] = (Math.random() - 0.5) * 0.6
//     }
//     return a
//   }, [])

//   useFrame((state, delta) => {
//     if (!group.current) return
//     group.current.rotation.z += delta * 0.04
//     group.current.position.x = state.pointer.x * 0.1
//     group.current.position.y = state.pointer.y * 0.1
//   })

//   return (
//     <group ref={group}>
//       <points>
//         <bufferGeometry>
//           <bufferAttribute attach="attributes-position" args={[positions, 3]} />
//         </bufferGeometry>
//         <pointsMaterial
//           size={0.012}
//           color="#c4b5fd"
//           transparent
//           opacity={0.85}
//           sizeAttenuation
//           depthWrite={false}
//           blending={THREE.AdditiveBlending}
//         />
//       </points>
//     </group>
//   )
// }

// const WallpaperScene = ({ mobile, enableBloom }) => (
//   <Canvas
//     style={{
//       position: 'fixed',
//       inset: 0,
//       zIndex: 0,
//       pointerEvents: 'none',
//     }}
//     dpr={[1, 1.5]}
//     gl={{ antialias: false, powerPreference: 'high-performance' }}
//     orthographic
//     camera={{ position: [0, 0, 1], zoom: 1 }}
//   >
//     <AuroraPlane />
//     {!mobile && <Particles />}
//     {enableBloom && (
//       <EffectComposer>
//         <Bloom luminanceThreshold={0.4} intensity={0.55} mipmapBlur />
//       </EffectComposer>
//     )}
//   </Canvas>
// )

// export default WallpaperScene