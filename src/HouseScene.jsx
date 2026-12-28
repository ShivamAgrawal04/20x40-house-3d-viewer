import React,{useEffect}from"react";import{Canvas,useThree}from"@react-three/fiber";import{OrbitControls,ContactShadows}from"@react-three/drei";
function Camera({view}){const{camera}=useThree();useEffect(()=>{const p={overview:[15,13,17],ground:[13,7,15],upper:[15,15,13],front:[0,7,22]}[view]||[15,13,17];camera.position.set(...p);camera.lookAt(0,2.5,0)},[camera,view]);return null}
function Room({position,size,color}){return <mesh position={position} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={.78}/></mesh>}
function House(){return <group>
<Room position={[0,.05,0]} size={[6.3,.15,12.4]} color="#777b76"/>
<Room position={[0,1.5,0]} size={[6.05,3,12.1]} color="#e6dfd0"/>
<Room position={[0,3.05,0]} size={[6.2,.15,12.25]} color="#343a36"/>
<Room position={[0,1.1,6.08]} size={[2.2,2.2,.08]} color="#293a36"/>
<Room position={[-2.95,1.3,0]} size={[.15,2.6,12]} color="#d4cbb8"/>
<Room position={[2.95,1.3,0]} size={[.15,2.6,12]} color="#d4cbb8"/>
<Room position={[0,1.3,-5.95]} size={[6,2.6,.15]} color="#d4cbb8"/>
<Room position={[0,1.3,0]} size={[.12,2.6,11.9]} color="#c2b9a7"/>
<Room position={[0,1.3,0]} size={[5.9,2.6,.12]} color="#c2b9a7"/>
<Room position={[-1.3,.48,2.2]} size={[2.1,.8,1]} color="#82705c"/>
<Room position={[1.35,.45,-2.6]} size={[2.2,.7,1.2]} color="#b7b1a4"/>
<Room position={[1.3,.85,-2.6]} size={[1.9,.12,.95]} color="#e5dfd2"/>
</group>}
export default function HouseScene({view}){return <Canvas dpr={[1,1.5]} camera={{position:[15,13,17],fov:42,near:.1,far:300}}><color attach="background" args={["#d8ddd7"]}/><ambientLight intensity={1.4}/><directionalLight position={[10,18,9]} intensity={2.2} castShadow/><House/><ContactShadows position={[0,-.1,0]} opacity={.28} scale={24} blur={2.5} far={10}/><Camera view={view}/><OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={4} maxDistance={45} maxPolarAngle={Math.PI*.49}/></Canvas>}
