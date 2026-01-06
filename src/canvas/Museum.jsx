import { PointerLockControls, Text, Html } from "@react-three/drei";
import { repos } from "../data/repos";
import RepoFrame from "./RepoFrame";
import Wall from "./Wall";

export default function Museum() {
  return (
    <>
      {/* Enhanced lighting */}
      <ambientLight intensity={0.3} />

      {/* Main spotlights */}
      <spotLight
        position={[-5, 5, -8]}
        angle={0.4}
        penumbra={0.6}
        intensity={1.5}
        castShadow
        color="#ffffff"
      />
      <spotLight
        position={[5, 5, -8]}
        angle={0.4}
        penumbra={0.6}
        intensity={1.5}
        castShadow
        color="#ffffff"
      />
      <spotLight
        position={[-5, 5, 8]}
        angle={0.4}
        penumbra={0.6}
        intensity={1}
        castShadow
        color="#8b5cf6"
      />
      <spotLight
        position={[5, 5, 8]}
        angle={0.4}
        penumbra={0.6}
        intensity={1}
        castShadow
        color="#6366f1"
      />

      {/* Floor */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Floor grid pattern */}
      <gridHelper
        args={[24, 24, "#333333", "#1a1a1a"]}
        position={[0, 0.01, 0]}
      />

      {/* Ceiling */}
      <mesh position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.8} />
      </mesh>

      {/* Four walls */}
      <Wall position={[0, 3, -12]} rotation={[0, 0, 0]} color="#1a1a2e" />
      <Wall position={[0, 3, 12]} rotation={[0, Math.PI, 0]} color="#1a1a2e" />
      <Wall
        position={[-12, 3, 0]}
        rotation={[0, Math.PI / 2, 0]}
        color="#16213e"
      />
      <Wall
        position={[12, 3, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        color="#16213e"
      />

      {/* Repos on front wall (3 repos) */}
      <RepoFrame repo={repos[0]} position={[-5, 3, -11.8]} />
      <RepoFrame repo={repos[1]} position={[0, 3, -11.8]} />
      <RepoFrame repo={repos[2]} position={[5, 3, -11.8]} />

      {/* Repos on back wall (3 repos) */}
      <RepoFrame
        repo={repos[3]}
        position={[-5, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
      />
      <RepoFrame
        repo={repos[4]}
        position={[0, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
      />
      <RepoFrame
        repo={repos[5]}
        position={[5, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
      />

      {/* Decorative pedestals */}
      <mesh position={[-8, 0.5, -8]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[8, 0.5, -8]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-8, 0.5, 8]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[8, 0.5, 8]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 1, 16]} />
        <meshStandardMaterial color="#2d3748" metalness={0.6} roughness={0.2} />
      </mesh>

      {/* Welcome text */}
      <Text
        position={[0, 4.5, -11.5]}
        fontSize={0.3}
        color="#fbbf24"
        anchorX="center"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        fontWeight="bold"
      >
        🏛️ GitHub Repository Museum
      </Text>

      <Text
        position={[0, 4, -11.5]}
        fontSize={0.12}
        color="#94a3b8"
        anchorX="center"
      >
        Click to lock pointer • WASD to move • Mouse to look around
      </Text>

      {/* FPS controls */}
      <PointerLockControls selector="#instructions" />
    </>
  );
}
