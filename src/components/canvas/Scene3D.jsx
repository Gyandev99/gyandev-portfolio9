"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Grid,
  OrbitControls,
  Sparkles,
  RoundedBox,
  Edges,
  Text,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { siteConfig } from "@/config/site.config";
import { projectsData } from "@/data/projects";

function MouseParallaxRig({ activeStation, onPointerAngle, isMobile }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const targetCam = useRef(new THREE.Vector3(...activeStation.camPos));
  const targetLook = useRef(new THREE.Vector3(...activeStation.target));

  useFrame((state, delta) => {
    const step = Math.min(delta * 4, 1);

    const isProjects = activeStation.id === "projects";
    const parallaxScaleX = isMobile ? 0.15 : isProjects ? 0.22 : 0.9;
    const parallaxScaleY = isMobile ? 0.1 : isProjects ? 0.14 : 0.5;

    const mx = state.pointer.x * parallaxScaleX;
    const my = state.pointer.y * parallaxScaleY;

    if (onPointerAngle) {
      onPointerAngle(Math.round(state.pointer.x * 45));
    }

    // Mobile-only framing: lifts floor + 3D headlines higher up right under the Details pill banner
    let baseCam = activeStation.camPos;
    let baseTarget = activeStation.target;

    if (isMobile) {
      if (activeStation.id === "home") {
        baseCam = [6.85, 1.32, 8.6];
        baseTarget = [1.85, 0.75, 0];
      } else if (activeStation.id === "skills") {
        baseCam = [-13.6, 1.85, 6.8];
        baseTarget = [-13.6, 0.85, -3];
      } else if (activeStation.id === "projects") {
        baseCam = [0, 1.45, -11.2];
        baseTarget = [0, 1.1, -21];
      } else if (activeStation.id === "contact") {
        baseCam = [15.4, 1.75, 5.8];
        baseTarget = [15.4, 0.50, -4];
      }
    }

    targetCam.current.set(
      baseCam[0] + mx,
      baseCam[1] + my,
      baseCam[2]
    );
    targetLook.current.set(
      baseTarget[0] + mx * 0.2,
      baseTarget[1] + my * 0.15,
      baseTarget[2]
    );

    camera.position.lerp(targetCam.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, step);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={false}
      minDistance={4}
      maxDistance={18}
      maxPolarAngle={Math.PI / 2 - 0.06}
    />
  );
}

function WireframeCube({ position, scale = 0.45, speed = 1.4, theme }) {
  const cubeRef = useRef();

  useFrame((_, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.32 * speed;
      cubeRef.current.rotation.y += delta * 0.42 * speed;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.35} floatIntensity={0.55}>
      <mesh ref={cubeRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.14}
          roughness={0.08}
          metalness={0.2}
          clearcoat={1}
        />
        <Edges color={theme.primary} />
      </mesh>
    </Float>
  );
}

function LaunchpadStage({ theme, activeStationId, onSelectProject, onSelectStation, isMobile }) {
  const envGroupRef = useRef();
  const pyramidRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const beaconRef = useRef();
  const [hoveredProjId, setHoveredProjId] = useState(null);

  useFrame((state, delta) => {
    const rotStrength = isMobile ? 0.02 : activeStationId === "projects" ? 0.03 : 0.2;

    if (envGroupRef.current) {
      envGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        envGroupRef.current.rotation.y,
        state.pointer.x * rotStrength,
        delta * 3.5
      );
      envGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        envGroupRef.current.rotation.x,
        -state.pointer.y * (rotStrength * 0.5),
        delta * 3.5
      );
    }

    if (pyramidRef.current) pyramidRef.current.rotation.y += delta * 0.28;
    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.25;
    if (innerRingRef.current) innerRingRef.current.rotation.z -= delta * 0.45;
    if (beaconRef.current) {
      beaconRef.current.rotation.y += delta * 0.5;
      beaconRef.current.position.y = 0.95 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
    }
  });

  // Staggered 3D floating positions above floor (floor is at y = -0.44)
  const mobileProjectLayouts = [
    { pos: [-0.45, 2.55, -20.6], rot: [0.04, 0.24, -0.02] },   // Top-Left tilted inward
    { pos: [0.48, 1.45, -21.2], rot: [0.02, -0.26, 0.02] },   // Mid-Right tilted inward
    { pos: [-0.35, 0.35, -20.4], rot: [-0.03, 0.2, -0.015] }, // Bottom-Left well above floor (-0.44)
  ];

  return (
    <group ref={envGroupRef}>
      <Sparkles count={isMobile ? 75 : 120} scale={28} size={2.2} speed={0.4} color={theme.primary} />

      {/* =========================================================
          ZONE 01: HOME HERO STAGE [1.85, -0.1, 0]
         ========================================================= */}
      <group position={[1.85, -0.1, 0]}>
        <Suspense fallback={null}>
          {/* Bold 3D Extruded GYANDEV Title (Multi-Layer Z-Depth + Theme Rim) */}
          <group position={[0, isMobile ? 2.45 : 2.6, -0.35]} scale={isMobile ? 0.85 : 1}>
            {/* Layer 1: Deep Dark 3D Back Extrusion */}
            <Text
              position={[0.035, -0.035, -0.08]}
              fontSize={0.54}
              fontWeight={900}
              letterSpacing={0.14}
              color="#09090b"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.025}
              outlineColor="#000000"
            >
              {siteConfig.profile.brandName.toUpperCase()}
            </Text>

            {/* Layer 2: Theme-Colored 3D Metallic Side Bevel */}
            <Text
              position={[0.018, -0.018, -0.04]}
              fontSize={0.54}
              fontWeight={900}
              letterSpacing={0.14}
              color={theme.primary}
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.02}
              outlineColor={theme.secondary}
            >
              {siteConfig.profile.brandName.toUpperCase()}
            </Text>

            {/* Layer 3: Crisp Bold White Front Face */}
            <Text
              position={[0, 0, 0]}
              fontSize={0.54}
              fontWeight={900}
              letterSpacing={0.14}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.016}
              outlineColor="#0f172a"
            >
              {siteConfig.profile.brandName.toUpperCase()}
            </Text>
          </group>
        </Suspense>

        <mesh position={[0, 1.85, -1.2]} rotation={[Math.PI / 2.25, 0.08, 0]} scale={[3.2, 1.2, 1]}>
          <torusGeometry args={[1, 0.015, 16, 100]} />
          <meshBasicMaterial color={theme.primary} toneMapped={false} />
        </mesh>

        <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.16}>
          <mesh ref={pyramidRef} position={[0, 0.58, 0]} castShadow>
            <coneGeometry args={[1.15, 1.65, 4]} />
            <meshPhysicalMaterial
              color="#e2e8f0"
              roughness={0.22}
              metalness={0.18}
              clearcoat={0.85}
              clearcoatRoughness={0.15}
              flatShading={true}
            />
          </mesh>
        </Float>

        <pointLight position={[0, 0.1, 0]} intensity={4.5} distance={5} color={theme.primary} />

        <mesh position={[0, -0.32, 0]} receiveShadow>
          <cylinderGeometry args={[2.35, 2.65, 0.2, 64]} />
          <meshStandardMaterial color="#0d0e12" metalness={0.92} roughness={0.22} />
        </mesh>

        <mesh ref={outerRingRef} position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.05, 2.13, 64]} />
          <meshBasicMaterial color={theme.primary} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>

        <mesh ref={innerRingRef} position={[0, -0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.52, 64]} />
          <meshBasicMaterial color={theme.secondary} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>

        <WireframeCube position={[-2.6, 1.15, -0.8]} scale={0.52} speed={1.2} theme={theme} />
        <WireframeCube position={[2.8, 1.35, -0.6]} scale={0.48} speed={1.5} theme={theme} />
        <WireframeCube position={[2.2, 0.35, 1.1]} scale={0.36} speed={1.3} theme={theme} />
        <WireframeCube position={[-1.9, 0.25, 1.2]} scale={0.34} speed={1.6} theme={theme} />
      </group>

      {/* =========================================================
          ZONE 02: SKILLS & MILESTONES TOWERS [-13.6, 0, -3]
         ========================================================= */}
      <group
        position={[-13.6, 0, -3]}
        scale={isMobile ? 0.85 : 1}
        onClick={() => onSelectStation("skills")}
      >
        <Suspense fallback={null}>
          <Text
            position={[0, 2.9, 0]}
            fontSize={0.26}
            letterSpacing={0.14}
            color={theme.primary}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.012}
            outlineColor="#000000"
          >
            SKILLS &amp; MILESTONES
          </Text>
        </Suspense>

        {[
          { h: 1.05, tag: "STRICT-LOCK" },
          { h: 1.4, tag: "VISION-AI" },
          { h: 1.75, tag: "FULL-STACK" },
          { h: 2.1, tag: "3D WEBGL" },
        ].map((item, i) => {
          const xOffset = (i - 1.5) * 1.12;
          return (
            <group key={i} position={[xOffset, item.h / 2 - 0.45, 0]}>
              <RoundedBox args={[0.76, item.h, 0.76]} radius={0.07}>
                <meshPhysicalMaterial
                  color="#e2e8f0"
                  roughness={0.22}
                  metalness={0.2}
                  clearcoat={0.85}
                  clearcoatRoughness={0.15}
                />
                <Edges color={theme.primary} />
              </RoundedBox>

              <mesh position={[0, item.h / 2 + 0.18, 0]}>
                <octahedronGeometry args={[0.14, 0]} />
                <meshBasicMaterial color={theme.primary} toneMapped={false} />
              </mesh>

              <Suspense fallback={null}>
                <Text
                  position={[0, item.h / 2 + 0.44, 0]}
                  fontSize={0.11}
                  letterSpacing={0.08}
                  color={theme.primary}
                  anchorX="center"
                  anchorY="middle"
                  outlineWidth={0.008}
                  outlineColor="#000000"
                >
                  {item.tag}
                </Text>
              </Suspense>
            </group>
          );
        })}
      </group>

      {/* =========================================================
          ZONE 03: INTERACTIVE 3D PROJECT VAULT [Z = -21]
         ========================================================= */}
      <group>
        <Suspense fallback={null}>
          <Text
            position={[0, isMobile ? 3.55 : 2.68, -21]}
            fontSize={0.28}
            letterSpacing={0.16}
            color={theme.primary}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.012}
            outlineColor="#000000"
          >
            PROJECT VAULT
          </Text>
        </Suspense>

        {projectsData.map((proj, index) => {
          const isHovered = hoveredProjId === proj.id;
          const mobileSlot = mobileProjectLayouts[index % mobileProjectLayouts.length];

          // Mobile: staggered left/right 3D cards floating well above the floor (y >= 0.35)
          // Desktop: exact proj.position3D & proj.rotation3D unchanged
          const cardPosition = isMobile ? mobileSlot.pos : proj.position3D;
          const cardRotation = isMobile ? mobileSlot.rot : proj.rotation3D || [0, 0, 0];
          const cardScale = isMobile
            ? isHovered
              ? 0.96
              : 0.88
            : isHovered
            ? 1.06
            : 1;

          return (
            <Float
              key={proj.id}
              speed={1.6 + index * 0.25}
              rotationIntensity={isMobile ? 0.05 : isHovered ? 0.04 : 0.14}
              floatIntensity={isMobile ? 0.1 : isHovered ? 0.08 : 0.28}
              floatingRange={[-0.06, 0.06]}
            >
              <group
                position={cardPosition}
                rotation={cardRotation}
                scale={cardScale}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredProjId(proj.id);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredProjId(null);
                  document.body.style.cursor = "grab";
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject(proj);
                }}
              >
                <RoundedBox args={isMobile ? [2.15, 1.08, 0.16] : [2.15, 1.4, 0.14]} radius={0.08}>
                  <meshStandardMaterial
                    color={isHovered ? "#4b5563" : "#374151"}
                    metalness={0.55}
                    roughness={0.35}
                    emissive={isHovered ? theme.primary : "#1f2937"}
                    emissiveIntensity={isHovered ? 0.28 : 0.18}
                  />
                  <Edges color={isHovered ? theme.primary : theme.secondary} />
                </RoundedBox>

                {/* Native 3D Text inside Grey Card */}
                <Suspense fallback={null}>
                  <Text
                    position={[0, isMobile ? 0.18 : 0.22, 0.1]}
                    maxWidth={1.9}
                    textAlign="center"
                    fontSize={0.135}
                    letterSpacing={0.06}
                    color={theme.primary}
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.008}
                    outlineColor="#000000"
                  >
                    {proj.title.toUpperCase()}
                  </Text>

                  <Text
                    position={[0, isMobile ? -0.1 : -0.15, 0.1]}
                    maxWidth={1.9}
                    textAlign="center"
                    fontSize={0.095}
                    letterSpacing={0.05}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                  >
                    {proj.category.toUpperCase()}
                  </Text>

                  <Text
                    position={[0, isMobile ? -0.34 : -0.44, 0.1]}
                    fontSize={0.082}
                    letterSpacing={0.08}
                    color={theme.primary}
                    anchorX="center"
                    anchorY="middle"
                  >
                    {isHovered ? "[ OPEN DETAILS ]" : isMobile ? "TAP TO INSPECT" : "CLICK TO INSPECT"}
                  </Text>
                </Suspense>
              </group>
            </Float>
          );
        })}
      </group>

      {/* =========================================================
          ZONE 04: HIRE / CONTACT LAUNCHPAD BEACON [15.4, -0.1, -4]
         ========================================================= */}
      <group position={[15.4, -0.1, -4]} scale={isMobile ? 0.85 : 1}>
        <Suspense fallback={null}>
          <Text
            position={[0, 2.45, 0]}
            fontSize={0.28}
            letterSpacing={0.16}
            color={theme.primary}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.012}
            outlineColor="#000000"
          >
            LET&apos;S BUILD TOGETHER
          </Text>
        </Suspense>

        <mesh ref={beaconRef} position={[0, 0.95, 0]}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshPhysicalMaterial
            color={theme.pyramidColor}
            roughness={0.18}
            metalness={0.3}
            clearcoat={0.9}
            flatShading={true}
          />
          <Edges color={theme.primary} />
        </mesh>

        <mesh position={[0, -0.32, 0]}>
          <cylinderGeometry args={[1.9, 2.2, 0.2, 48]} />
          <meshStandardMaterial color="#0d0e12" metalness={0.92} roughness={0.22} />
          <Edges color={theme.primary} />
        </mesh>

        <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.6, 1.68, 64]} />
          <meshBasicMaterial color={theme.primary} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      </group>

      {/* Reflective Dark Mirror Floor + Grid */}
      <mesh position={[0, -0.44, -6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <MeshReflectorMaterial
          blur={[250, 80]}
          resolution={isMobile ? 256 : 512}
          mixBlur={0.85}
          mixStrength={45}
          roughness={0.35}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#090a0e"
          metalness={0.75}
          mirror={0.65}
        />
      </mesh>

      <Grid
        position={[0, -0.43, -6]}
        args={[70, 70]}
        cellSize={1.4}
        cellThickness={0.7}
        cellColor={theme.gridColor}
        sectionSize={5.6}
        sectionThickness={1.2}
        sectionColor={theme.primary}
        fadeDistance={28}
      />
    </group>
  );
}

export default function Scene3D({
  currentTheme,
  activeStation,
  onSelectStation,
  onSelectProject,
  onPointerAngle,
}) {
  const theme = siteConfig.themes[currentTheme] || siteConfig.themes.blackGoldPro;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen touch-none cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{ position: isMobile ? [1.85, 1.05, 8.6] : [-1.4, 1.45, 7.6], fov: 48 }}
      >
        <color attach="background" args={[theme.bg]} />
        <fog attach="fog" args={[theme.bg, 14, 38]} />

        <Suspense fallback={null}>
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#ffffff"
              position={[4, 6, 4]}
              scale={[8, 4, 1]}
              target={[1.85, 0.5, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color={theme.primary}
              position={[-4, 3, 2]}
              scale={[6, 4, 1]}
              target={[1.85, 0.5, 0]}
            />
          </Environment>
        </Suspense>

        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 8, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[-4, 3, -4]} intensity={1.1} color={theme.primary} />

        <LaunchpadStage
          theme={theme}
          activeStationId={activeStation.id}
          onSelectProject={onSelectProject}
          onSelectStation={onSelectStation}
          isMobile={isMobile}
        />
        <MouseParallaxRig
          activeStation={activeStation}
          onPointerAngle={onPointerAngle}
          isMobile={isMobile}
        />

        <EffectComposer multisampling={isMobile ? 0 : 4}>
          <Bloom
            intensity={1.15}
            luminanceThreshold={0.95}
            luminanceSmoothing={0.25}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.18} darkness={0.65} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}