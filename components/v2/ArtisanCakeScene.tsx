"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotionValue } from "framer-motion";

export type CakePaletteKey = "vanilla" | "truffle" | "rose";
export type IngredientKey = "butter" | "eggs" | "flour" | "chocolate";
export type DecoToolKey = "rose" | "macaron" | "berry" | "gold";
export type BakeStage = "idle" | "inside" | "baking" | "done" | "out";

export interface HoverTooltipInfo {
  title: string;
  action: string;
  x: number;
  y: number;
}

export interface SceneInteractionState {
  activeChapter: number;
  addedIngredients: IngredientKey[];
  isWhisking: boolean;
  bakeStage: BakeStage;
  bakeTemp: number;
  decoTool: DecoToolKey;
  decoClearSignal: number;
  eatenSlices: number[];
  resetEatSignal: number;
}

interface ArtisanCakeSceneProps {
  scrollProgress: MotionValue<number>;
  palette: CakePaletteKey;
  interaction: SceneInteractionState;
  onAddIngredient: (ing: IngredientKey) => void;
  onWhisk: () => void;
  onOvenInteract: () => void;
  onDecoPlaced: (count: number) => void;
  onSliceEaten: (sliceIdx: number) => void;
  onHoverTooltip?: (info: HoverTooltipInfo | null) => void;
  className?: string;
}

const PALETTE_TINTS: Record<
  CakePaletteKey,
  { buttercream: number; buttercreamWarm: number; ganache: number; rose: number }
> = {
  vanilla: {
    buttercream: 0xf7f0e0,
    buttercreamWarm: 0xebd9c2,
    ganache: 0x24120a,
    rose: 0xd48070,
  },
  truffle: {
    buttercream: 0x422618,
    buttercreamWarm: 0x563220,
    ganache: 0x170b06,
    rose: 0xc9a84c,
  },
  rose: {
    buttercream: 0xf4dcd4,
    buttercreamWarm: 0xe8bfb3,
    ganache: 0xb86b5c,
    rose: 0xc4585c,
  },
};

const INGREDIENT_TOOLTIPS: Record<IngredientKey, { title: string; action: string }> = {
  butter: {
    title: "Cultured Butter",
    action: "Click to drop & fold Normandy butter into the bowl",
  },
  eggs: {
    title: "Farm Eggs",
    action: "Click to crack & stream fresh eggs into the batter",
  },
  flour: {
    title: "Organic Flour",
    action: "Click to tilt & pour stone-milled flour into the bowl",
  },
  chocolate: {
    title: "70% Belgian Cocoa",
    action: "Click to chop & drop dark chocolate chunks into the bowl",
  },
};

interface FallingPiece {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface ActiveAnim {
  key: IngredientKey;
  progress: number;
  spawnedParticles: boolean;
}

export default function ArtisanCakeScene({
  scrollProgress,
  palette,
  interaction,
  onAddIngredient,
  onWhisk,
  onOvenInteract,
  onDecoPlaced,
  onSliceEaten,
  onHoverTooltip,
  className = "",
}: ArtisanCakeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(scrollProgress.get());
  const paletteRef = useRef<CakePaletteKey>(palette);
  const interactionRef = useRef<SceneInteractionState>(interaction);

  const callbacksRef = useRef({
    onAddIngredient,
    onWhisk,
    onOvenInteract,
    onDecoPlaced,
    onSliceEaten,
    onHoverTooltip,
  });

  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  useEffect(() => {
    interactionRef.current = interaction;
  }, [interaction]);

  useEffect(() => {
    callbacksRef.current = {
      onAddIngredient,
      onWhisk,
      onOvenInteract,
      onDecoPlaced,
      onSliceEaten,
      onHoverTooltip,
    };
  }, [onAddIngredient, onWhisk, onOvenInteract, onDecoPlaced, onSliceEaten, onHoverTooltip]);

  useEffect(() => {
    const unsub = scrollProgress.on("change", (v) => {
      scrollRef.current = v;
    });
    return () => unsub();
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 7.2);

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
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe8c97a, 1.15);
    rimLight.position.set(-5, 3.5, -4);
    scene.add(rimLight);

    const ovenGlow = new THREE.PointLight(0xff7b29, 0.2, 10);
    ovenGlow.position.set(0, 0.2, 0.8);
    scene.add(ovenGlow);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    let heroGroup: THREE.Object3D | null = null;
    let mixGroup: THREE.Object3D | null = null;
    let bakeGroup: THREE.Object3D | null = null;
    let decoGroup: THREE.Object3D | null = null;
    let eatGroup: THREE.Object3D | null = null;

    let mixingBowl: THREE.Object3D | null = null;
    let mixingWhisk: THREE.Object3D | null = null;
    let bowlBatter: THREE.Object3D | null = null;
    let batterMat: THREE.MeshStandardMaterial | null = null;

    const ingObjects: Record<IngredientKey, THREE.Object3D | null> = {
      butter: null,
      eggs: null,
      flour: null,
      chocolate: null,
    };

    let ovenDoorPivot: THREE.Object3D | null = null;
    let bakePanGroup: THREE.Object3D | null = null;
    let bakingSponge: THREE.Object3D | null = null;

    const placedDecosGroup = new THREE.Group();
    const decoTemplates: Record<DecoToolKey, THREE.Object3D | null> = {
      rose: null,
      macaron: null,
      berry: null,
      gold: null,
    };
    const decoPickTargets: THREE.Object3D[] = [];
    const cakeSlices: (THREE.Object3D | null)[] = Array(6).fill(null);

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

    // Physics falling pieces container (flour clouds, chocolate chunks, yolk drops)
    const fxGroup = new THREE.Group();
    const fallingPieces: FallingPiece[] = [];
    const activeAnims: ActiveAnim[] = [];
    let prevAdded: IngredientKey[] = [];

    const spawnBurst = (
      type: IngredientKey,
      origin: THREE.Vector3
    ) => {
      if (type === "flour") {
        const geo = new THREE.SphereGeometry(0.045, 8, 8);
        const mat = new THREE.MeshStandardMaterial({ color: 0xfbf9f3, roughness: 0.95 });
        for (let i = 0; i < 26; i++) {
          const m = new THREE.Mesh(geo, mat);
          m.position.copy(origin).add(
            new THREE.Vector3((Math.random() - 0.5) * 0.25, Math.random() * 0.1, (Math.random() - 0.5) * 0.25)
          );
          fxGroup.add(m);
          fallingPieces.push({
            mesh: m,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.4, -0.4 - Math.random() * 0.8, (Math.random() - 0.5) * 0.4),
            rotVel: new THREE.Vector3(2, 2, 2),
            life: 0,
            maxLife: 1.1 + Math.random() * 0.4,
          });
        }
      } else if (type === "chocolate") {
        const geo = new THREE.BoxGeometry(0.11, 0.08, 0.11);
        const mat = new THREE.MeshStandardMaterial({ color: 0x261209, roughness: 0.28 });
        for (let i = 0; i < 10; i++) {
          const m = new THREE.Mesh(geo, mat);
          m.position.copy(origin).add(
            new THREE.Vector3((Math.random() - 0.5) * 0.3, Math.random() * 0.2, (Math.random() - 0.5) * 0.3)
          );
          fxGroup.add(m);
          fallingPieces.push({
            mesh: m,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.9, 0.3 - Math.random() * 0.6, (Math.random() - 0.5) * 0.9),
            rotVel: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
            life: 0,
            maxLife: 1.0,
          });
        }
      } else if (type === "eggs") {
        const geo = new THREE.SphereGeometry(0.065, 10, 10);
        const mat = new THREE.MeshStandardMaterial({ color: 0xf4b41a, roughness: 0.2 });
        for (let i = 0; i < 8; i++) {
          const m = new THREE.Mesh(geo, mat);
          m.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 0.12, -i * 0.05, (Math.random() - 0.5) * 0.12));
          fxGroup.add(m);
          fallingPieces.push({
            mesh: m,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.2, -0.9 - Math.random() * 0.5, (Math.random() - 0.5) * 0.2),
            rotVel: new THREE.Vector3(0, 0, 0),
            life: 0,
            maxLife: 0.85,
          });
        }
      } else if (type === "butter") {
        const geo = new THREE.BoxGeometry(0.14, 0.1, 0.12);
        const mat = new THREE.MeshStandardMaterial({ color: 0xf2c84b, roughness: 0.35 });
        for (let i = 0; i < 4; i++) {
          const m = new THREE.Mesh(geo, mat);
          m.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 0.2, 0, (Math.random() - 0.5) * 0.2));
          fxGroup.add(m);
          fallingPieces.push({
            mesh: m,
            vel: new THREE.Vector3((Math.random() - 0.5) * 0.4, -0.5, (Math.random() - 0.5) * 0.4),
            rotVel: new THREE.Vector3(3, 4, 2),
            life: 0,
            maxLife: 0.9,
          });
        }
      }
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
          if (mat?.name === "ModernQuartz") {
            mat.color.setHex(0x3b2416); // Rich dark walnut butcher-block
            mat.roughness = 0.52;
          }
          if (mat?.name === "CulturedButter") mat.color.setHex(0xf2c84b);
          if (mat?.name === "FarmEgg") mat.color.setHex(0xd99f72);

          // Distinct terracotta ceramic color for Flour Dish so it contrasts with white flour!
          if (mesh.name === "Ing_Flour_Dish") {
            const dishMat = mat.clone();
            dishMat.color.setHex(0xa85842);
            dishMat.roughness = 0.42;
            mesh.material = dishMat;
          }

          // Clone batter material so we can tint it as cocoa/butter are mixed in
          if (mesh.name === "BowlBatter") {
            batterMat = mat.clone();
            batterMat.color.setHex(0xf4ead8);
            mesh.material = batterMat;
          }
        }
      });

      heroGroup = model.getObjectByName("HeroCakeGroup") ?? null;
      mixGroup = model.getObjectByName("MixingSceneGroup") ?? null;
      bakeGroup = model.getObjectByName("BakingSceneGroup") ?? null;
      decoGroup = model.getObjectByName("DecorateSceneGroup") ?? null;
      eatGroup = model.getObjectByName("EatCakeGroup") ?? null;

      if (mixGroup) {
        mixGroup.add(fxGroup);
        mixingBowl = mixGroup.getObjectByName("MixingBowl") ?? null;
        mixingWhisk = mixGroup.getObjectByName("MixingWhisk") ?? null;
        bowlBatter = mixGroup.getObjectByName("BowlBatter") ?? null;
        ingObjects.butter = mixGroup.getObjectByName("Ing_Butter") ?? null;
        ingObjects.eggs = mixGroup.getObjectByName("Ing_Eggs") ?? null;
        ingObjects.flour = mixGroup.getObjectByName("Ing_Flour") ?? null;
        ingObjects.chocolate = mixGroup.getObjectByName("Ing_Chocolate") ?? null;

        // Move bowl & batter slightly back so front semicircle has full room
        if (mixingBowl) mixingBowl.position.z = -0.35;
        if (bowlBatter) bowlBatter.position.z = -0.35;
      }

      if (bakeGroup) {
        ovenDoorPivot = bakeGroup.getObjectByName("OvenDoorPivot") ?? null;
        bakePanGroup = bakeGroup.getObjectByName("BakingPanGroup") ?? null;
        bakingSponge = bakeGroup.getObjectByName("BakingSponge") ?? null;
      }

      if (decoGroup) {
        decoGroup.add(placedDecosGroup);
        const tBottom = decoGroup.getObjectByName("Deco_TierBottom");
        const tTop = decoGroup.getObjectByName("Deco_TierTop");
        if (tBottom) decoPickTargets.push(tBottom);
        if (tTop) decoPickTargets.push(tTop);
      }

      decoTemplates.rose = model.getObjectByName("Template_Rose") ?? null;
      decoTemplates.macaron = model.getObjectByName("Template_Macaron") ?? null;
      decoTemplates.berry = model.getObjectByName("Template_Berry") ?? null;
      decoTemplates.gold = model.getObjectByName("Template_Gold") ?? null;

      if (eatGroup) {
        for (let i = 0; i < 6; i++) {
          cakeSlices[i] = eatGroup.getObjectByName(`CakeSlice_${i}`) ?? null;
        }
      }

      [mixGroup, bakeGroup, decoGroup, eatGroup].forEach((g) => {
        if (g) {
          g.visible = false;
          g.scale.setScalar(0.001);
        }
      });

      stageGroup.add(model);
    });

    const particleCount = 120;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd9b55d,
      size: 0.036,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const chapterYaw = [0, 0, -0.25, 0, 0];
    const chapterPitch = [0, 0.06, 0.05, 0, 0];
    const targetChapterYaw = [0, 0, -0.25, 0, 0];
    const targetChapterPitch = [0, 0.06, 0.05, 0, 0];

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    let isPointerDown = false;
    let prevX = 0;
    let prevY = 0;
    let movedDist = 0;
    let lastClearSignal = interactionRef.current.decoClearSignal;

    const handleTapRay = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);

      const ch = interactionRef.current.activeChapter;

      if (ch === 1 && mixGroup) {
        const ingMap: [IngredientKey, THREE.Object3D | null][] = [
          ["butter", ingObjects.butter],
          ["eggs", ingObjects.eggs],
          ["flour", ingObjects.flour],
          ["chocolate", ingObjects.chocolate],
        ];
        for (const [key, obj] of ingMap) {
          if (
            obj &&
            !interactionRef.current.addedIngredients.includes(key) &&
            raycaster.intersectObject(obj, true).length > 0
          ) {
            callbacksRef.current.onAddIngredient(key);
            return;
          }
        }
        if (
          (mixingBowl && raycaster.intersectObject(mixingBowl, true).length > 0) ||
          (mixingWhisk && raycaster.intersectObject(mixingWhisk, true).length > 0)
        ) {
          callbacksRef.current.onWhisk();
          return;
        }
      }

      if (ch === 2 && bakeGroup) {
        if (raycaster.intersectObject(bakeGroup, true).length > 0) {
          callbacksRef.current.onOvenInteract();
          return;
        }
      }

      if (ch === 3 && decoGroup && decoPickTargets.length > 0) {
        const hits = raycaster.intersectObjects(decoPickTargets, true);
        if (hits.length > 0) {
          const hit = hits[0];
          const tool = interactionRef.current.decoTool;
          const tpl = decoTemplates[tool];
          if (tpl) {
            const clone = tpl.clone(true);
            const localPt = decoGroup.worldToLocal(hit.point.clone());
            clone.position.copy(localPt);
            if (hit.face) {
              const worldNormal = hit.face.normal
                .clone()
                .transformDirection(hit.object.matrixWorld);
              const localNormal = worldNormal
                .clone()
                .applyQuaternion(
                  decoGroup.getWorldQuaternion(new THREE.Quaternion()).invert()
                )
                .normalize();
              clone.quaternion.setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                localNormal
              );
            }
            clone.scale.setScalar(tool === "gold" ? 1.2 : 0.95);
            placedDecosGroup.add(clone);
            callbacksRef.current.onDecoPlaced(placedDecosGroup.children.length);
          }
        }
      }

      if (ch === 4 && eatGroup) {
        for (let i = 0; i < 6; i++) {
          const sl = cakeSlices[i];
          if (
            sl &&
            !interactionRef.current.eatenSlices.includes(i) &&
            raycaster.intersectObject(sl, true).length > 0
          ) {
            callbacksRef.current.onSliceEaten(i);
            return;
          }
        }
      }
    };

    const updateHoverTooltip = (clientX: number, clientY: number) => {
      if (!callbacksRef.current.onHoverTooltip) return;
      if (interactionRef.current.activeChapter !== 1 || !mixGroup) {
        callbacksRef.current.onHoverTooltip(null);
        return;
      }

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);

      const ingMap: [IngredientKey, THREE.Object3D | null][] = [
        ["butter", ingObjects.butter],
        ["eggs", ingObjects.eggs],
        ["flour", ingObjects.flour],
        ["chocolate", ingObjects.chocolate],
      ];
      for (const [key, obj] of ingMap) {
        if (
          obj &&
          !interactionRef.current.addedIngredients.includes(key) &&
          raycaster.intersectObject(obj, true).length > 0
        ) {
          const tip = INGREDIENT_TOOLTIPS[key];
          callbacksRef.current.onHoverTooltip({
            title: tip.title,
            action: tip.action,
            x: clientX,
            y: clientY,
          });
          renderer.domElement.style.cursor = "pointer";
          return;
        }
      }

      if (
        (mixingBowl && raycaster.intersectObject(mixingBowl, true).length > 0) ||
        (mixingWhisk && raycaster.intersectObject(mixingWhisk, true).length > 0)
      ) {
        callbacksRef.current.onHoverTooltip({
          title: "Copper Mixing Bowl & Whisk",
          action: "Click to whip & emulsify the batter",
          x: clientX,
          y: clientY,
        });
        renderer.domElement.style.cursor = "pointer";
        return;
      }

      callbacksRef.current.onHoverTooltip(null);
      renderer.domElement.style.cursor = "grab";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.target !== renderer.domElement) return;
      isPointerDown = true;
      prevX = e.clientX;
      prevY = e.clientY;
      movedDist = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown) {
        updateHoverTooltip(e.clientX, e.clientY);
        return;
      }
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      movedDist += Math.hypot(dx, dy);
      prevX = e.clientX;
      prevY = e.clientY;

      if (movedDist > 5) {
        const ch = interactionRef.current.activeChapter;
        if (ch === 1 || ch === 2) {
          const baseYaw = ch === 2 ? -0.25 : 0;
          targetChapterYaw[ch] = THREE.MathUtils.clamp(
            targetChapterYaw[ch] + dx * 0.006,
            baseYaw - 0.45,
            baseYaw + 0.45
          );
          targetChapterPitch[ch] = THREE.MathUtils.clamp(
            targetChapterPitch[ch] + dy * 0.003,
            -0.12,
            0.22
          );
        } else {
          targetChapterYaw[ch] += dx * 0.008;
          targetChapterPitch[ch] = THREE.MathUtils.clamp(
            targetChapterPitch[ch] + dy * 0.004,
            -0.35,
            0.45
          );
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      if (movedDist < 6) {
        handleTapRay(e.clientX, e.clientY);
      }
    };

    renderer.domElement.style.cursor = "grab";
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
    const lookTarget = new THREE.Vector3(0, 0.3, 0);

    // Front semicircle coordinates in front of the bowl (z = -0.35) so NOTHING hides behind bowl!
    const semicircleTargets: Record<IngredientKey, THREE.Vector3> = {
      butter: new THREE.Vector3(-1.55, -0.84, 0.05),
      flour: new THREE.Vector3(-0.92, -0.86, 0.85),
      chocolate: new THREE.Vector3(0.88, -0.88, 0.85),
      eggs: new THREE.Vector3(1.48, -0.82, 0.10),
    };

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const s = THREE.MathUtils.clamp(scrollRef.current, 0, 1);
      const state = interactionRef.current;
      const isDesktop = window.innerWidth >= 1024;
      const ch = state.activeChapter;

      if (state.decoClearSignal !== lastClearSignal) {
        lastClearSignal = state.decoClearSignal;
        placedDecosGroup.clear();
      }

      // Detect newly added ingredients to trigger pour/chop/drop physics animations
      state.addedIngredients.forEach((k) => {
        if (!prevAdded.includes(k)) {
          activeAnims.push({ key: k, progress: 0, spawnedParticles: false });
        }
      });
      prevAdded = [...state.addedIngredients];

      // Live palette tinting
      const pal = PALETTE_TINTS[paletteRef.current];
      const c1 = new THREE.Color(pal.buttercream);
      const c2 = new THREE.Color(pal.buttercreamWarm);
      const c3 = new THREE.Color(pal.ganache);
      const c4 = new THREE.Color(pal.rose);
      matRefs.buttercream.forEach((m) => m.color.lerp(c1, 0.06));
      matRefs.buttercreamWarm.forEach((m) => m.color.lerp(c2, 0.06));
      matRefs.ganache.forEach((m) => m.color.lerp(c3, 0.06));
      matRefs.rose.forEach((m) => m.color.lerp(c4, 0.06));

      const groups = [heroGroup, mixGroup, bakeGroup, decoGroup, eatGroup];
      groups.forEach((g, idx) => {
        if (!g) return;
        // Show HeroCakeGroup in both Hero (ch=0) and Booking (ch=5)
        const active = ch === idx || (ch === 5 && idx === 0);
        const targetScale = active ? 1.0 : 0.001;
        const nextScale = THREE.MathUtils.lerp(g.scale.x, targetScale, 0.16);
        g.scale.setScalar(nextScale);
        g.visible = nextScale > 0.02;

        chapterYaw[idx] = THREE.MathUtils.lerp(
          chapterYaw[idx],
          targetChapterYaw[idx],
          0.1
        );
        chapterPitch[idx] = THREE.MathUtils.lerp(
          chapterPitch[idx],
          targetChapterPitch[idx],
          0.1
        );

        const idleSpin =
          idx === 0 || idx === 3 || idx === 4 ? elapsed * 0.14 : 0;
        g.rotation.y = idleSpin + chapterYaw[idx];
        g.rotation.x = chapterPitch[idx];
      });

      // Chapter 1: Semicircle layout + physics pour/chop + realistic whisking
      if (mixGroup && mixGroup.visible) {
        const added = state.addedIngredients;
        const bowlRimTarget = new THREE.Vector3(0, 0.25, -0.35);

        // Advance active pour/chop animations
        for (let i = activeAnims.length - 1; i >= 0; i--) {
          const anim = activeAnims[i];
          anim.progress += dt * 1.15;
          const obj = ingObjects[anim.key];
          if (obj) {
            const p = Math.min(anim.progress, 1);
            const start = semicircleTargets[anim.key];
            if (p < 0.45) {
              // Arc up to bowl rim
              const t = p / 0.45;
              obj.position.lerpVectors(start, bowlRimTarget, t);
              obj.position.y += Math.sin(t * Math.PI) * 0.55;
              obj.rotation.z = t * 0.4;
            } else if (p < 0.85) {
              // Tilt & pour / chop over bowl!
              const t = (p - 0.45) / 0.4;
              obj.position.copy(bowlRimTarget);
              obj.rotation.z = 0.4 + t * 1.1;
              if (!anim.spawnedParticles) {
                anim.spawnedParticles = true;
                spawnBurst(anim.key, new THREE.Vector3(0, 0.12, -0.35));
              }
            } else {
              // Shrink out after pouring
              const t = (p - 0.85) / 0.15;
              obj.scale.setScalar(1.25 * (1 - t));
            }
          }
          if (anim.progress >= 1) {
            activeAnims.splice(i, 1);
          }
        }

        // Static / resting ingredients in semicircle
        (Object.keys(ingObjects) as IngredientKey[]).forEach((k) => {
          const obj = ingObjects[k];
          if (!obj) return;
          const isAnimating = activeAnims.some((a) => a.key === k);
          if (isAnimating) return;

          const isIn = added.includes(k);
          if (isIn) {
            obj.scale.setScalar(0.001);
          } else {
            obj.position.lerp(semicircleTargets[k], 0.14);
            obj.rotation.z = THREE.MathUtils.lerp(obj.rotation.z, 0, 0.14);
            obj.scale.setScalar(THREE.MathUtils.lerp(obj.scale.x, 1.25, 0.14));
          }
        });

        // Update physics falling particles (gravity)
        for (let i = fallingPieces.length - 1; i >= 0; i--) {
          const fp = fallingPieces[i];
          fp.life += dt;
          fp.vel.y -= 4.8 * dt; // Gravity
          fp.mesh.position.addScaledVector(fp.vel, dt);
          fp.mesh.rotation.x += fp.rotVel.x * dt;
          fp.mesh.rotation.y += fp.rotVel.y * dt;
          if (fp.life >= fp.maxLife || fp.mesh.position.y < -0.82) {
            fxGroup.remove(fp.mesh);
            fallingPieces.splice(i, 1);
          }
        }

        // Batter rise & color tinting as ingredients mix in
        if (bowlBatter) {
          const fillRatio = 0.65 + added.length * 0.32;
          bowlBatter.scale.y = THREE.MathUtils.lerp(
            bowlBatter.scale.y,
            fillRatio,
            0.08
          );
        }
        if (batterMat) {
          const targetCol = added.includes("chocolate")
            ? new THREE.Color(0x523120)
            : added.includes("butter") || added.includes("eggs")
            ? new THREE.Color(0xf3dfb2)
            : new THREE.Color(0xf4ead8);
          batterMat.color.lerp(targetCol, 0.05);
        }

        // Proper realistic whisking inside the bowl (dips down, tilts, circular whip)
        if (mixingWhisk) {
          if (state.isWhisking) {
            const whipAngle = elapsed * 13.0;
            mixingWhisk.position.x = Math.cos(whipAngle) * 0.24;
            mixingWhisk.position.z = -0.35 + Math.sin(whipAngle) * 0.24;
            mixingWhisk.position.y = THREE.MathUtils.lerp(
              mixingWhisk.position.y,
              -0.55,
              0.18
            );
            mixingWhisk.rotation.z = Math.sin(whipAngle) * 0.26;
            mixingWhisk.rotation.x = Math.cos(whipAngle) * 0.26;
            mixingWhisk.rotation.y += 0.45;
          } else {
            mixingWhisk.position.x = THREE.MathUtils.lerp(mixingWhisk.position.x, 0, 0.1);
            mixingWhisk.position.z = THREE.MathUtils.lerp(mixingWhisk.position.z, -0.35, 0.1);
            mixingWhisk.position.y = THREE.MathUtils.lerp(mixingWhisk.position.y, -0.18, 0.1);
            mixingWhisk.rotation.z = THREE.MathUtils.lerp(mixingWhisk.rotation.z, 0.12, 0.1);
            mixingWhisk.rotation.x = THREE.MathUtils.lerp(mixingWhisk.rotation.x, 0, 0.1);
            mixingWhisk.rotation.y = elapsed * 0.25;
          }
        }
      }

      // Chapter 2: Baking oven animations
      if (bakeGroup && bakeGroup.visible) {
        const st = state.bakeStage;
        const doorOpen = st === "idle" || st === "done" || st === "out";
        if (ovenDoorPivot) {
          const goalRotX = doorOpen ? 1.18 : 0.0;
          ovenDoorPivot.rotation.x = THREE.MathUtils.lerp(
            ovenDoorPivot.rotation.x,
            goalRotX,
            0.1
          );
        }
        if (bakePanGroup) {
          const goalZ = st === "idle" || st === "out" ? 1.85 : 0.0;
          bakePanGroup.position.z = THREE.MathUtils.lerp(
            bakePanGroup.position.z,
            goalZ,
            0.09
          );
        }
        if (bakingSponge) {
          const risen = st === "baking" || st === "done" || st === "out";
          const goalY = risen ? 1.55 : 0.85;
          bakingSponge.scale.y = THREE.MathUtils.lerp(
            bakingSponge.scale.y,
            goalY,
            0.04
          );
        }
        ovenGlow.intensity = st === "baking" ? 3.2 : st === "done" ? 1.8 : 0.4;
      } else {
        ovenGlow.intensity = THREE.MathUtils.lerp(ovenGlow.intensity, 0.25, 0.1);
      }

      // Chapter 4: Eat slices animation
      if (eatGroup && eatGroup.visible) {
        cakeSlices.forEach((sl, idx) => {
          if (!sl) return;
          const eaten = state.eatenSlices.includes(idx);
          const goalY = eaten ? 2.4 : 0;
          const goalSc = eaten ? 0.001 : 1.0;
          sl.position.y = THREE.MathUtils.lerp(sl.position.y, goalY, 0.12);
          sl.scale.setScalar(THREE.MathUtils.lerp(sl.scale.x, goalSc, 0.12));
        });
      }

      let sideShift = 0;
      if (isDesktop) {
        if (ch === 0 || ch === 2 || ch === 4) sideShift = -1.35; // 3D shifted right, card on left
        if (ch === 1 || ch === 3) sideShift = 1.48; // 3D shifted left, card on right
        if (ch === 5) sideShift = 0; // Centered behind booking form
      }

      let camY = 1.65;
      let camZ = isDesktop ? 7.6 : 8.8;

      if (ch === 1) {
        camY = 2.95;
        camZ = isDesktop ? 6.6 : 7.8;
      } else if (ch === 2) {
        camY = 1.15;
        camZ = isDesktop ? 7.1 : 8.2;
      } else if (ch === 3) {
        camY = 1.55;
        camZ = isDesktop ? 5.7 : 6.6;
      } else if (ch === 4) {
        camY = 1.95;
        camZ = isDesktop ? 5.8 : 6.9;
      } else if (ch === 5) {
        camY = 1.5;
        camZ = isDesktop ? 7.4 : 8.6;
      }

      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        sideShift * 0.55,
        0.07
      );
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.07);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.07);

      lookTarget.x = THREE.MathUtils.lerp(lookTarget.x, sideShift * 0.78, 0.07);
      const mobileYOffset = isDesktop ? 0 : 0.75;
      lookTarget.y = THREE.MathUtils.lerp(
        lookTarget.y,
        (ch === 1 ? -0.45 : ch === 0 || ch === 5 ? (isDesktop ? 0.52 : 0.28) : 0.25) + mobileYOffset,
        0.07
      );
      camera.lookAt(lookTarget);

      particles.rotation.y = elapsed * 0.03 + s * 0.6;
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
      aria-label="Interactive 3D Artisanal Kitchen & Cake"
      className={`w-full h-full touch-pan-y select-none ${className}`}
    />
  );
}
