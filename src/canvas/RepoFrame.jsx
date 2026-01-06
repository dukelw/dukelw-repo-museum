import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";

export default function RepoFrame({ repo, position }) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(Date.now() * 0.001) * 0.1;
    } else if (meshRef.current) {
      meshRef.current.rotation.y = 0;
    }
  });

  return (
    <group position={position}>
      {/* Frame background */}
      <mesh
        ref={meshRef}
        castShadow
        onClick={() => window.open(repo.url, "_blank")}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <boxGeometry args={[2.6, 1.8, 0.12]} />
        <meshStandardMaterial
          color={hovered ? "#8b5cf6" : "#27272a"}
          roughness={0.2}
          metalness={0.7}
          emissive={hovered ? "#6366f1" : "#000000"}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Inner frame */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[2.4, 1.6, 0.05]} />
        <meshStandardMaterial color="#18181b" roughness={0.8} />
      </mesh>

      {/* Title */}
      <Text
        position={[0, 0.65, 0.1]}
        fontSize={0.15}
        color="#fbbf24"
        anchorX="center"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        fontWeight="bold"
      >
        {repo.name}
      </Text>

      {/* Stars */}
      <Text
        position={[0, 0.35, 0.1]}
        fontSize={0.1}
        color="#fbbf24"
        anchorX="center"
      >
        ⭐ {repo.stars}
      </Text>

      {/* Language */}
      <Text
        position={[0, 0.15, 0.1]}
        fontSize={0.09}
        color="#94a3b8"
        anchorX="center"
      >
        {repo.language}
      </Text>

      {/* Description */}
      <Text
        position={[0, -0.1, 0.1]}
        fontSize={0.08}
        color="#cbd5e1"
        anchorX="center"
        maxWidth={2.2}
        textAlign="center"
        lineHeight={1.3}
      >
        {repo.desc}
      </Text>

      {/* Click hint */}
      {hovered && (
        <Text
          position={[0, -0.6, 0.1]}
          fontSize={0.08}
          color="#10b981"
          anchorX="center"
        >
          Click to open →
        </Text>
      )}

      {/* Tooltip HTML */}
      {hovered && (
        <Html position={[0, 1.2, 0]} distanceFactor={8} center>
          <div
            style={{
              background: "rgba(0,0,0,0.9)",
              color: "white",
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #8b5cf6",
              fontSize: "12px",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(139,92,246,0.4)",
            }}
          >
            🔗 Open in GitHub
          </div>
        </Html>
      )}
    </group>
  );
}
