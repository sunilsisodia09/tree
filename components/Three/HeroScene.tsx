
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  ContactShadows,
  Environment,
  RoundedBox,
  Text,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type Position = [number, number, number];

/* =========================================
   ALPHABET BLOCKS - A, B, C, D
========================================= */

function AlphabetBlock({
  position,
  color,
  letter,
}: {
  position: Position;
  color: string;
  letter: string;
}) {
  const block = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!block.current) return;

    block.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.65 + letter.charCodeAt(0)) * 0.12;
  });

  return (
    <Float speed={1.5} floatIntensity={0.35}>
      <group ref={block} position={position}>
        <RoundedBox args={[0.62, 0.62, 0.62]} radius={0.09}>
          <meshStandardMaterial color={color} roughness={0.4} />
        </RoundedBox>

        <Text
          position={[0, 0, 0.32]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.008}
          outlineColor="#333333"
        >
          {letter}
        </Text>
      </group>
    </Float>
  );
}

/* =========================================
   3D APPLE MODEL
========================================= */

function AppleModel() {
  const apple = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!apple.current) return;

    apple.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
  });

  return (
    <Float speed={1.4} floatIntensity={0.4}>
      <group ref={apple} position={[-1.35, 0.05, 0.2]} scale={0.85}>
        {/* Apple body */}
        <mesh scale={[1, 0.92, 0.9]}>
          <sphereGeometry args={[0.48, 32, 32]} />
          <meshStandardMaterial
            color="#e51d2a"
            roughness={0.28}
            metalness={0.02}
          />
        </mesh>

        {/* Apple top */}
        <mesh position={[0, 0.35, 0]} scale={[0.55, 0.3, 0.55]}>
          <sphereGeometry args={[0.4, 24, 24]} />
          <meshStandardMaterial color="#d71920" />
        </mesh>

        {/* Stem */}
        <mesh position={[0, 0.55, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.025, 0.035, 0.2, 12]} />
          <meshStandardMaterial color="#654321" />
        </mesh>

        {/* Leaf */}
        <mesh
          position={[0.15, 0.57, 0]}
          rotation={[0.2, 0.2, -0.5]}
          scale={[1, 0.5, 0.3]}
        >
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#278b3c" />
        </mesh>
      </group>
    </Float>
  );
}

/* =========================================
   3D CRICKET BAT MODEL
========================================= */

function CricketBat() {
  const bat = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!bat.current) return;

    bat.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
  });

  return (
    <Float speed={1.3} floatIntensity={0.35}>
      <group
        ref={bat}
        position={[1.55, -0.05, 0.1]}
        rotation={[0, 0, -0.35]}
      >
        {/* Bat blade */}
        <RoundedBox
          args={[0.48, 1.05, 0.13]}
          radius={0.09}
          position={[0, -0.15, 0]}
        >
          <meshStandardMaterial
            color="#d6a15c"
            roughness={0.5}
          />
        </RoundedBox>

        {/* Bat handle */}
        <RoundedBox
          args={[0.18, 0.55, 0.16]}
          radius={0.05}
          position={[0, 0.65, 0]}
        >
          <meshStandardMaterial color="#654321" />
        </RoundedBox>

        {/* Handle grip */}
        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.095, 0.095, 0.18, 16]} />
          <meshStandardMaterial color="#174b2b" />
        </mesh>

        {/* Bat front detail */}
        <mesh position={[0, -0.15, 0.071]}>
          <boxGeometry args={[0.035, 0.72, 0.008]} />
          <meshStandardMaterial color="#f4d7a0" />
        </mesh>
      </group>
    </Float>
  );
}

/* =========================================
   FLOATING STORY BOOK
========================================= */

function StoryBook({
  position,
  color,
  rotation = 0,
}: {
  position: Position;
  color: string;
  rotation?: number;
}) {
  const book = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!book.current) return;

    book.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
  });

  return (
    <Float speed={1.4} floatIntensity={0.3}>
      <group ref={book} position={position} rotation={[0.15, 0, rotation]}>
        <RoundedBox args={[0.9, 0.13, 0.7]} radius={0.06}>
          <meshStandardMaterial color={color} />
        </RoundedBox>

        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.03, 0.02, 0.7]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0, 0.09, 0]}>
          <boxGeometry args={[0.5, 0.015, 0.025]} />
          <meshStandardMaterial color="#ffe500" />
        </mesh>
      </group>
    </Float>
  );
}

/* =========================================
   SCHOOL GLOBE
========================================= */

function SchoolGlobe() {
  const globe = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!globe.current) return;
    globe.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={1.2} floatIntensity={0.3}>
      <group ref={globe} position={[0.2, 1.45, -0.6]}>
        <mesh>
          <sphereGeometry args={[0.36, 32, 32]} />
          <meshStandardMaterial color="#3987c9" roughness={0.4} />
        </mesh>

        <mesh rotation={[0.5, 0, 0.2]}>
          <torusGeometry args={[0.48, 0.018, 12, 48]} />
          <meshStandardMaterial color="#ffe500" />
        </mesh>

        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[0.06, 0.12, 0.14, 20]} />
          <meshStandardMaterial color="#174b2b" />
        </mesh>
      </group>
    </Float>
  );
}

/* =========================================
   FLOATING STARS
========================================= */

function FloatingStar({
  position,
  color,
}: {
  position: Position;
  color: string;
}) {
  return (
    <Float speed={2} floatIntensity={0.6}>
      <mesh position={position}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  );
}

/* =========================================
   MAIN PRIMARY SCHOOL SCENE
========================================= */

export default function HeroScene() {
  return (
    <div className="hero-3d-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.3]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
      >
        <ambientLight intensity={1.7} />

        <directionalLight position={[4, 5, 5]} intensity={2} />

        <pointLight
          position={[-3, 2, 3]}
          intensity={0.8}
          color="#ffe500"
        />

        {/* A B C D BLOCKS */}

        <AlphabetBlock
          position={[-1.8, 1.05, 0]}
          color="#d71920"
          letter="A"
        />

        <AlphabetBlock
          position={[-0.85, 1.05, 0]}
          color="#3987c9"
          letter="B"
        />

        <AlphabetBlock
          position={[0.15, 1.05, 0]}
          color="#f4b400"
          letter="C"
        />

        <AlphabetBlock
          position={[1.15, 1.05, 0]}
          color="#174b2b"
          letter="D"
        />

        {/* APPLE */}

        <AppleModel />

        {/* CRICKET BAT */}

        <CricketBat />

        {/* BOOKS */}

        <StoryBook
          position={[-1.7, -1.25, -0.5]}
          color="#3987c9"
          rotation={-0.2}
        />

        <StoryBook
          position={[0.3, -1.55, -0.6]}
          color="#174b2b"
          rotation={0.2}
        />

        {/* GLOBE */}

        <SchoolGlobe />

        {/* STARS */}

        <FloatingStar
          position={[-2.1, 0.2, -0.5]}
          color="#ffe500"
        />

        <FloatingStar
          position={[2.1, 1.8, -0.5]}
          color="#d71920"
        />

        <FloatingStar
          position={[0.9, -0.8, -0.5]}
          color="#ffe500"
        />

        <FloatingStar
          position={[-0.3, -0.5, -0.5]}
          color="#174b2b"
        />

        <ContactShadows
          position={[0, -2.1, 0]}
          opacity={0.15}
          scale={7}
          blur={2.5}
        />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
