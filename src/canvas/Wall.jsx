export default function Wall({ position, rotation, color = "#1a1a1a" }) {
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={[24, 6]} />
      <meshStandardMaterial color={color} roughness={0.9} metalness={0.1} />
    </mesh>
  );
}
