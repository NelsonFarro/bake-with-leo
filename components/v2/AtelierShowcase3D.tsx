"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotionValue } from "framer-motion";

export type ShowcaseFinishKey = "vanilla" | "truffle" | "rose" | "caramel";
export type ShowcaseVariant = "cake" | "cupcakes" | "game" | "truffle" | "floral";

const FINISH_TINTS: Record<
  ShowcaseFinishKey,
  { buttercream: number; buttercreamWarm: number; ganache: number; rose: number }
> = {
  vanilla: {
    buttercream: 0xf7f0e0,
    buttercreamWarm: 0xebd9c2,
    ganache: 0x24120a,
    rose: 0xd48070,
  },
  truffle: {
    buttercream: 0x3f2315,
    buttercreamWarm: 0x522e1d,
    ganache: 0x160a05,
    rose: 0xc9a84c,
  },
  rose: {
    buttercream: 0xf4dcd4,
    buttercreamWarm: 0xe8bfb3,
    ganache: 0xb86b5c,
    rose: 0xc4585c,
  },
  caramel: {
    buttercream: 0xedd6b4,
    buttercreamWarm: 0xd9b382,
    ganache: 0x8c5127,
    rose: 0xd4907a,
  },
};

interface AtelierShowcase3DProps {
  finish?: ShowcaseFinishKey;
  tiers?: 1 | 2 | 3;
  variant?: ShowcaseVariant;
  explodeProgress?: MotionValue<number>;
  className?: string;
}

export default function AtelierShowcase3D({
  finish = "vanilla",
  tiers = 3,
  variant = "cake",
  explodeProgress,
  className = "",
}: AtelierShowcase3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const finishRef = useRef<ShowcaseFinishKey>(finish);
  const tiersRef = useRef<1 | 2 | 3>(tiers);
  const variantRef = useRef<ShowcaseVariant>(variant);
  const explodeRef = useRef<number>(explodeProgress ? explodeProgress.get() : 0);

  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  useEffect(() => {
    tiersRef.current = tiers;
  }, [tiers]);

  useEffect(() => {
    variantRef.current = variant;
  }, [variant]);

  useEffect(() => {
    if (!explodeProgress) return;
    return explodeProgress.on("change", (v) => {
      explodeRef.current = v;
    });
  }, [explodeProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.55, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;

    const ambient = new THREE.AmbientLight(0xfff5e4, 0.62);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe9c8, 1.65);
    keyLight.position.set(5, 7, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe8c97a, 1.15);
    rimLight.position.set(-5, 3.5, -4);
    scene.add(rimLight);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    let heroGroup: THREE.Object3D | null = null;
    let cupcakesGroup: THREE.Object3D | null = null;
    let gameGroup: THREE.Object3D | null = null;
    let truffleGroup: THREE.Object3D | null = null;
    let floralGroup: THREE.Object3D | null = null;
    let tierBottom: THREE.Object3D | null = null;
    let tierMiddle: THREE.Object3D | null = null;
    let tierTop: THREE.Object3D | null = null;
    let ganacheDrip: THREE.Object3D | null = null;
    let rose1: THREE.Object3D | null = null;
    let rose2: THREE.Object3D | null = null;
    let roseCrown: THREE.Object3D | null = null;
    const crownExtras: { obj: THREE.Object3D; baseY: number }[] = [];

    const matRefs: {
      buttercream: THREE.MeshStandardMaterial[];
      buttercreamWarm: THREE.MeshStandardMaterial[];
      ganache: THREE.MeshStandardMaterial[];
      rose: THREE.MeshStandardMaterial[];
    } = {
      buttercream: [],
      buttercreamWarm: [],
      ganache: [],
      rose: [],
    };

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const loader = new GLTFLoader();
    loader.load(`${basePath}/models/artisan-atelier.glb`, (gltf) => {
      const model = gltf.scene;
      model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat?.name === "SwissButtercream") matRefs.buttercream.push(mat);
          if (mat?.name === "CaramelButtercream") matRefs.buttercreamWarm.push(mat);
          if (mat?.name === "BelgianGanache") matRefs.ganache.push(mat);
          if (mat?.name === "SugarRose") matRefs.rose.push(mat);
        }
      });

      heroGroup = model.getObjectByName("HeroCakeGroup") ?? null;
      if (heroGroup) {
        tierBottom = heroGroup.getObjectByName("Hero_TierBottom") ?? null;
        tierMiddle = heroGroup.getObjectByName("Hero_TierMiddle") ?? null;
        tierTop = heroGroup.getObjectByName("Hero_TierTop") ?? null;
        ganacheDrip = heroGroup.getObjectByName("Hero_GanacheDrip") ?? null;
        rose1 = heroGroup.getObjectByName("Hero_Rose1") ?? null;
        rose2 = heroGroup.getObjectByName("Hero_Rose2") ?? null;
        roseCrown = heroGroup.getObjectByName("Hero_RoseCrown") ?? null;

        // Collect all crown berries & macarons (initial y > 1.75) so they rest on the top visible tier
        heroGroup.children.forEach((ch) => {
          if (ch !== roseCrown && ch.position.y > 1.75) {
            crownExtras.push({ obj: ch, baseY: ch.position.y });
          }
        });

        stageGroup.add(heroGroup);
      }
    });

    loader.load(`${basePath}/models/gallery-models.glb`, (gltf) => {
      const gModel = gltf.scene;
      gModel.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });

      cupcakesGroup = gModel.getObjectByName("Cat_Cupcakes") ?? null;
      gameGroup = gModel.getObjectByName("Cat_GameTheme") ?? null;
      truffleGroup = gModel.getObjectByName("Cat_Truffle") ?? null;
      floralGroup = gModel.getObjectByName("Cat_Floral") ?? null;

      [cupcakesGroup, gameGroup, truffleGroup, floralGroup].forEach((grp) => {
        if (grp) {
          grp.visible = false;
          stageGroup.add(grp);
        }
      });
    });

    // Subtle floating gold dust
    const pCount = 70;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd9b55d,
      size: 0.036,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let userYaw = 0;
    let userPitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;

    const dom = renderer.domElement;
    dom.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      if (e.target !== dom) return;
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetYaw += dx * 0.008;
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -0.35, 0.45);
    };
    const onPointerUp = () => {
      isDragging = false;
      dom.style.cursor = "grab";
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const pal = FINISH_TINTS[finishRef.current];
      const c1 = new THREE.Color(pal.buttercream);
      const c2 = new THREE.Color(pal.buttercreamWarm);
      const c3 = new THREE.Color(pal.ganache);
      const c4 = new THREE.Color(pal.rose);
      matRefs.buttercream.forEach((m) => m.color.lerp(c1, 0.08));
      matRefs.buttercreamWarm.forEach((m) => m.color.lerp(c2, 0.08));
      matRefs.ganache.forEach((m) => m.color.lerp(c3, 0.08));
      matRefs.rose.forEach((m) => m.color.lerp(c4, 0.08));

      // Tier count visibility & scroll-driven explode
      const tCount = tiersRef.current;
      const exp = Math.sin(THREE.MathUtils.clamp(explodeRef.current, 0, 1) * Math.PI) * 0.55;

      if (tierBottom) {
        tierBottom.position.y = THREE.MathUtils.lerp(tierBottom.position.y, -0.14 - exp * 0.15, 0.1);
      }
      if (tierMiddle) {
        const showMid = tCount >= 2;
        tierMiddle.visible = showMid;
        tierMiddle.position.y = THREE.MathUtils.lerp(tierMiddle.position.y, 0.71 + exp * 0.35, 0.1);
      }
      if (ganacheDrip) {
        ganacheDrip.visible = tCount >= 2;
        ganacheDrip.position.y = THREE.MathUtils.lerp(ganacheDrip.position.y, exp * 0.35, 0.1);
      }
      if (rose1) {
        rose1.visible = tCount >= 2;
        rose1.position.y = THREE.MathUtils.lerp(rose1.position.y, 0.35 + exp * 0.35, 0.1);
      }
      if (tierTop) {
        const showTop = tCount >= 3;
        tierTop.visible = showTop;
        tierTop.position.y = THREE.MathUtils.lerp(tierTop.position.y, 1.49 + exp * 0.75, 0.1);
      }
      if (rose2) {
        rose2.visible = tCount >= 3;
        rose2.position.y = THREE.MathUtils.lerp(rose2.position.y, 1.14 + exp * 0.75, 0.1);
      }
      if (roseCrown) {
        const crownDrop = tCount === 1 ? -1.58 : tCount === 2 ? -0.78 : 0;
        roseCrown.visible = true;
        roseCrown.position.y = THREE.MathUtils.lerp(
          roseCrown.position.y,
          1.9 + crownDrop + exp * 0.95,
          0.1
        );
      }

      const crownDrop = tCount === 1 ? -1.58 : tCount === 2 ? -0.78 : 0;
      crownExtras.forEach(({ obj, baseY }) => {
        obj.position.y = THREE.MathUtils.lerp(
          obj.position.y,
          baseY + crownDrop + exp * 0.95,
          0.1
        );
      });

      const activeVar = variantRef.current;
      if (heroGroup) heroGroup.visible = activeVar === "cake";
      if (cupcakesGroup) cupcakesGroup.visible = activeVar === "cupcakes";
      if (gameGroup) gameGroup.visible = activeVar === "game";
      if (truffleGroup) truffleGroup.visible = activeVar === "truffle";
      if (floralGroup) floralGroup.visible = activeVar === "floral";

      const targetLookY =
        activeVar === "floral"
          ? 0.42
          : activeVar !== "cake"
          ? -0.15
          : tCount === 1
          ? -0.15
          : tCount === 2
          ? 0.15
          : 0.42;
      camera.lookAt(0, targetLookY, 0);

      userYaw = THREE.MathUtils.lerp(userYaw, targetYaw, 0.08);
      userPitch = THREE.MathUtils.lerp(userPitch, targetPitch, 0.08);
      stageGroup.rotation.y = elapsed * 0.2 + userYaw + explodeRef.current * 2.2;
      stageGroup.rotation.x = userPitch;

      particles.rotation.y = elapsed * 0.04;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Cake Preview"
      className={`w-full h-full touch-pan-y select-none ${className}`}
    />
  );
}
