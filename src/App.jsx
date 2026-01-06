import React, { useState, useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls, Text, Html } from "@react-three/drei";
import * as THREE from "three";

// Enhanced GitHub repos data with images
const repos = [
  {
    name: "AI Chat App",
    desc: "Real-time AI chatbot với React & Node.js. Hỗ trợ streaming responses, context awareness, và multi-user conversations.",
    url: "https://github.com/user/ai-chat-app",
    stars: 234,
    language: "TypeScript",
    image: "https://via.placeholder.com/400x300/8b5cf6/ffffff?text=AI+Chat+App",
    tech: ["React", "Node.js", "WebSocket", "OpenAI"],
  },
  {
    name: "Portfolio Site",
    desc: "Personal portfolio với Three.js animations. Interactive 3D elements, smooth transitions, responsive design.",
    url: "https://github.com/user/portfolio",
    stars: 89,
    language: "JavaScript",
    image: "https://via.placeholder.com/400x300/6366f1/ffffff?text=Portfolio",
    tech: ["Three.js", "React", "GSAP", "Tailwind"],
  },
  {
    name: "E-Commerce API",
    desc: "RESTful API cho platform thương mại điện tử. Scalable architecture, secure payments, inventory management.",
    url: "https://github.com/user/ecommerce-api",
    stars: 456,
    language: "Python",
    image: "https://via.placeholder.com/400x300/10b981/ffffff?text=E-Commerce",
    tech: ["FastAPI", "PostgreSQL", "Redis", "Stripe"],
  },
  {
    name: "Task Manager",
    desc: "Kanban board app với drag & drop. Real-time collaboration, custom workflows, team management.",
    url: "https://github.com/user/task-manager",
    stars: 123,
    language: "React",
    image:
      "https://via.placeholder.com/400x300/f59e0b/ffffff?text=Task+Manager",
    tech: ["React", "DnD Kit", "Firebase", "Zustand"],
  },
  {
    name: "ML Model Zoo",
    desc: "Collection các pre-trained machine learning models. Easy integration, optimized inference, model versioning.",
    url: "https://github.com/user/ml-zoo",
    stars: 678,
    language: "Python",
    image: "https://via.placeholder.com/400x300/ec4899/ffffff?text=ML+Zoo",
    tech: ["PyTorch", "TensorFlow", "ONNX", "Docker"],
  },
  {
    name: "Game Engine",
    desc: "2D game engine viết bằng Rust. High performance, ECS architecture, cross-platform support.",
    url: "https://github.com/user/game-engine",
    stars: 345,
    language: "Rust",
    image: "https://via.placeholder.com/400x300/ef4444/ffffff?text=Game+Engine",
    tech: ["Rust", "WebGPU", "ECS", "WASM"],
  },
];

function RepoFrame({ repo, position, rotation = [0, 0, 0], onSelect }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    const targetScale = hovered ? 1.02 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.08
    );
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh
        ref={meshRef}
        castShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(repo);
        }}
      >
        <boxGeometry args={[3, 2.2, 0.15]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.5}
          roughness={0.35}
        />
      </mesh>

      {/* image */}
      <mesh position={[0, 0.3, 0.2]} renderOrder={5}>
        <planeGeometry args={[2.5, 1.3]} />
        <meshStandardMaterial color="#334155" depthWrite={false} />
      </mesh>

      {/* hover light */}
      {hovered && (
        <mesh position={[0, 0, 0.18]} renderOrder={10}>
          <planeGeometry args={[3.1, 2.3]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.15}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* text */}
      <Text
        position={[0, -0.6, 0.25]}
        fontSize={0.14}
        color="#fbbf24"
        renderOrder={6}
        material-depthWrite={false}
      >
        {repo.name}
      </Text>

      <Text
        position={[0, -0.8, 0.25]}
        fontSize={0.1}
        color="#94a3b8"
        renderOrder={6}
        material-depthWrite={false}
      >
        ⭐ {repo.stars} • {repo.language}
      </Text>
    </group>
  );
}

function PlayerMovement() {
  const { camera } = useThree();
  const velocity = useRef({ x: 0, z: 0 });
  const keys = useRef({ w: false, a: false, s: false, d: false });

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (key === "w") keys.current.w = true;
      if (key === "a") keys.current.a = true;
      if (key === "s") keys.current.s = true;
      if (key === "d") keys.current.d = true;
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (key === "w") keys.current.w = false;
      if (key === "a") keys.current.a = false;
      if (key === "s") keys.current.s = false;
      if (key === "d") keys.current.d = false;
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    const speed = 5;
    const direction = new THREE.Vector3();

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0));

    if (keys.current.w) direction.add(forward);
    if (keys.current.s) direction.sub(forward);
    if (keys.current.d) direction.add(right);
    if (keys.current.a) direction.sub(right);

    if (direction.length() > 0) {
      direction.normalize();
      velocity.current.x = direction.x * speed * delta;
      velocity.current.z = direction.z * speed * delta;
    } else {
      velocity.current.x = 0;
      velocity.current.z = 0;
    }

    const newX = camera.position.x + velocity.current.x;
    const newZ = camera.position.z + velocity.current.z;

    const bounds = { minX: -11, maxX: 11, minZ: -11, maxZ: 11 };

    if (newX > bounds.minX && newX < bounds.maxX) {
      camera.position.x = newX;
    }
    if (newZ > bounds.minZ && newZ < bounds.maxZ) {
      camera.position.z = newZ;
    }
  });

  return null;
}

function Museum({ onSelectRepo }) {
  return (
    <>
      {/* Enhanced lighting */}
      <ambientLight intensity={1.3} />
      <directionalLight position={[10, 10, 5]} intensity={1.8} castShadow />
      <directionalLight position={[-10, 10, -5]} intensity={1.5} />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#fbbf24" />

      {/* Floor with pattern */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
      </mesh>

      {/* Grid lines on floor */}
      <gridHelper
        args={[24, 12, "#94a3b8", "#e2e8f0"]}
        position={[0, 0.01, 0]}
      />

      {/* Ceiling */}
      <mesh position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 3, -12]} rotation={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 6]} />
        <meshStandardMaterial color="#e0e7ff" />
      </mesh>
      <mesh position={[0, 3, 12]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[24, 6]} />
        <meshStandardMaterial color="#e0e7ff" />
      </mesh>
      <mesh position={[-12, 3, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[24, 6]} />
        <meshStandardMaterial color="#ddd6fe" />
      </mesh>
      <mesh position={[12, 3, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[24, 6]} />
        <meshStandardMaterial color="#ddd6fe" />
      </mesh>

      {/* Repo frames */}
      <RepoFrame
        repo={repos[0]}
        position={[-6, 3, -11.8]}
        onSelect={onSelectRepo}
      />
      <RepoFrame
        repo={repos[1]}
        position={[0, 3, -11.8]}
        onSelect={onSelectRepo}
      />
      <RepoFrame
        repo={repos[2]}
        position={[6, 3, -11.8]}
        onSelect={onSelectRepo}
      />

      <RepoFrame
        repo={repos[3]}
        position={[-6, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
        onSelect={onSelectRepo}
      />
      <RepoFrame
        repo={repos[4]}
        position={[0, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
        onSelect={onSelectRepo}
      />
      <RepoFrame
        repo={repos[5]}
        position={[6, 3, 11.8]}
        rotation={[0, Math.PI, 0]}
        onSelect={onSelectRepo}
      />

      {/* Display pedestals with colored tops */}
      {[-8, -3, 3, 8].map((x, i) => (
        <group key={i} position={[x, 0, -8]}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.6, 0.7, 1.2, 16]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 1.25, 0]}>
            <cylinderGeometry args={[0.65, 0.65, 0.1, 16]} />
            <meshStandardMaterial
              color={["#8b5cf6", "#6366f1", "#10b981", "#f59e0b"][i]}
              metalness={0.7}
              roughness={0.2}
              emissive={["#8b5cf6", "#6366f1", "#10b981", "#f59e0b"][i]}
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Decorative spheres on pedestals */}
      {[-8, -3, 3, 8].map((x, i) => (
        <mesh key={`sphere-${i}`} position={[x, 1.7, -8]} castShadow>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color={["#c4b5fd", "#a5b4fc", "#6ee7b7", "#fcd34d"][i]}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Plants in corners */}
      {[
        [-9, 9],
        [9, 9],
        [-9, -9],
        [9, -9],
      ].map(([x, z], i) => (
        <group key={`plant-${i}`} position={[x, 0, z]}>
          {/* Pot */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.4, 0.3, 0.6, 8]} />
            <meshStandardMaterial color="#78716c" />
          </mesh>
          {/* Plant */}
          <mesh position={[0, 0.8, 0]}>
            <coneGeometry args={[0.4, 0.8, 8]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
        </group>
      ))}

      {/* Ceiling lights */}
      {[
        [-6, -6],
        [0, -6],
        [6, -6],
        [-6, 6],
        [0, 6],
        [6, 6],
      ].map(([x, z], i) => (
        <group key={`light-${i}`} position={[x, 5.8, z]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#fbbf24"
              emissiveIntensity={1}
            />
          </mesh>
          <pointLight
            position={[0, -0.5, 0]}
            intensity={0.8}
            distance={5}
            color="#fff7ed"
          />
        </group>
      ))}

      {/* Stylish wooden benches */}
      <group position={[0, 0, 0]}>
        {/* Bench 1 */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[5, 0.15, 1.5]} />
          <meshStandardMaterial color="#78350f" roughness={0.6} />
        </mesh>
        <mesh position={[-2, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.5]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
        <mesh position={[2, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.5]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
      </group>

      <group position={[0, 0, 3]}>
        {/* Bench 2 */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[5, 0.15, 1.5]} />
          <meshStandardMaterial color="#78350f" roughness={0.6} />
        </mesh>
        <mesh position={[-2, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.5]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
        <mesh position={[2, 0.15, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 1.5]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
      </group>

      {/* Decorative side tables */}
      {[
        [-4, 1],
        [4, 1],
        [-4, 4],
        [4, 4],
      ].map(([x, z], i) => (
        <group key={`table-${i}`} position={[x, 0, z]}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 1, 32]} />
            <meshStandardMaterial color="#e7e5e4" metalness={0.2} />
          </mesh>
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.08, 32]} />
            <meshStandardMaterial color="#f5f5f4" metalness={0.3} />
          </mesh>
          {/* Small decorative sphere */}
          <mesh position={[0, 1.15, 0]}>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial
              color={["#8b5cf6", "#6366f1", "#10b981", "#f59e0b"][i]}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </group>
      ))}

      {/* Title */}
      <Text
        position={[0, 5, -11.6]}
        fontSize={0.35}
        color="#1e293b"
        anchorX="center"
        fontWeight="bold"
      >
        🏛️ GitHub Museum
      </Text>

      <Text
        position={[0, 4.5, -11.6]}
        fontSize={0.12}
        color="#64748b"
        anchorX="center"
      >
        Explore • Discover • Create
      </Text>

      {/* FPS controls */}
      <PointerLockControls
        makeDefault
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI - Math.PI / 4}
      />
      <PlayerMovement />
    </>
  );
}

function RepoModal({ repo, onClose }) {
  if (!repo) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <img
          src={repo.image}
          alt={repo.name}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "16px 16px 0 0",
          }}
        />

        {/* Content */}
        <div style={{ padding: "30px" }}>
          <h2
            style={{ margin: "0 0 10px 0", fontSize: "28px", color: "#1e293b" }}
          >
            {repo.name}
          </h2>

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            <span style={{ color: "#64748b" }}>⭐ {repo.stars} stars</span>
            <span style={{ color: "#64748b" }}>• {repo.language}</span>
          </div>

          <p
            style={{
              color: "#475569",
              lineHeight: "1.6",
              marginBottom: "20px",
            }}
          >
            {repo.desc}
          </p>

          <div style={{ marginBottom: "25px" }}>
            <h3
              style={{
                fontSize: "16px",
                color: "#1e293b",
                marginBottom: "10px",
              }}
            >
              Tech Stack
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {repo.tech.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    padding: "6px 12px",
                    background: "#e0e7ff",
                    color: "#4f46e5",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: "500",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => window.open(repo.url, "_blank")}
              style={{
                flex: 1,
                padding: "12px",
                background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              View on GitHub →
            </button>
            <button
              onClick={onClose}
              style={{
                padding: "12px 20px",
                background: "#e2e8f0",
                color: "#475569",
                border: "none",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "system-ui",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <div>
          <h2 style={{ color: "#ef4444", marginBottom: "10px" }}>
            ⚠️ WebGL Error
          </h2>
          <p style={{ color: "#94a3b8" }}>Trình duyệt không hỗ trợ WebGL.</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#8b5cf6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#f5f5f5" }}>
      {/* Start screen */}
      {!started && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "white",
              fontFamily: "system-ui",
              maxWidth: "500px",
              padding: "40px",
            }}
          >
            <div style={{ fontSize: "60px", marginBottom: "20px" }}>🏛️</div>
            <h1
              style={{
                fontSize: "32px",
                margin: "0 0 10px 0",
                color: "#fbbf24",
                fontWeight: "bold",
              }}
            >
              GitHub Museum
            </h1>
            <p
              style={{
                fontSize: "16px",
                color: "#94a3b8",
                marginBottom: "30px",
                lineHeight: "1.6",
              }}
            >
              Khám phá bộ sưu tập GitHub repositories trong không gian 3D
            </p>

            <div
              style={{
                background: "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.3)",
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "30px",
                textAlign: "left",
              }}
            >
              <div style={{ marginBottom: "12px" }}>
                <strong style={{ color: "#8b5cf6" }}>W A S D</strong>
                <span style={{ color: "#94a3b8", marginLeft: "10px" }}>
                  Di chuyển
                </span>
              </div>
              <div style={{ marginBottom: "12px" }}>
                <strong style={{ color: "#8b5cf6" }}>Mouse</strong>
                <span style={{ color: "#94a3b8", marginLeft: "10px" }}>
                  Nhìn xung quanh
                </span>
              </div>
              <div>
                <strong style={{ color: "#8b5cf6" }}>Click Frame</strong>
                <span style={{ color: "#94a3b8", marginLeft: "10px" }}>
                  Xem chi tiết
                </span>
              </div>
            </div>

            <button
              onClick={() => setStarted(true)}
              style={{
                padding: "15px 40px",
                fontSize: "16px",
                fontWeight: "bold",
                background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 20px rgba(139,92,246,0.4)",
              }}
            >
              Bắt đầu khám phá →
            </button>
          </div>
        </div>
      )}

      {/* 3D Canvas */}
      {started && (
        <>
          <Suspense
            fallback={
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  color: "#64748b",
                  fontSize: "18px",
                }}
              >
                Loading Museum...
              </div>
            }
          >
            <Canvas
              camera={{ position: [0, 1.6, 8], fov: 75 }}
              shadows
              onCreated={({ gl }) => {
                gl.setClearColor("#f0f4f8");
              }}
              onError={() => setError(true)}
            >
              <Museum onSelectRepo={setSelectedRepo} />
            </Canvas>
          </Suspense>

          {/* Info panel */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              background: "rgba(255,255,255,0.95)",
              color: "#1e293b",
              padding: "12px 16px",
              borderRadius: "8px",
              fontSize: "12px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ color: "#8b5cf6", fontWeight: "600" }}>
              🎮 Museum Explorer
            </div>
            <div style={{ color: "#64748b", marginTop: "4px" }}>
              {repos.length} repositories • Click frames to view
            </div>
          </div>

          {/* Help hint */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(255,255,255,0.95)",
              color: "#64748b",
              padding: "8px 16px",
              borderRadius: "6px",
              fontSize: "11px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            ESC to unlock pointer
          </div>

          {/* Repo detail modal */}
          <RepoModal
            repo={selectedRepo}
            onClose={() => setSelectedRepo(null)}
          />
        </>
      )}
    </div>
  );
}
