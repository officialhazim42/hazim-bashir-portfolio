import gsap from 'gsap';
import { FastForward, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { assetUrl } from '../lib/assetUrl';
import {
  createIntroAudioController,
  INTRO_DURATION_SEC,
  type IntroAudioController,
} from '../lib/introAudio';

interface CinematicIntroProps {
  onComplete: () => void;
  userInitiated?: boolean;
}

const FIRST_NAME_CHARS = 'HAZIM'.split('');
const LAST_NAME_CHARS = 'BASHIR FAQEER'.split('');

export function CinematicIntro({ onComplete, userInitiated = false }: CinematicIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // DOM refs for GSAP synchronized typography & 2.5D portrait scenes
  const portraitStageRef = useRef<HTMLDivElement>(null);
  const portraitSheenRef = useRef<HTMLDivElement>(null);
  const hazimRef = useRef<HTMLDivElement>(null);
  const hazimCharsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const bashirCharsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const rolesRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const finalBrandRef = useRef<HTMLDivElement>(null);
  const lightStreakRef = useRef<HTMLDivElement>(null);

  const audioRef = useRef<IntroAudioController | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const [muted, setMuted] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    timelineRef.current?.kill();
    audioRef.current?.cleanup();

    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete,
      });
    } else {
      onComplete();
    }
  }, [onComplete]);

  const handleToggleMute = async () => {
    const controller = audioRef.current;
    if (!controller) return;

    if (needsAudioUnlock) {
      controller.setMuted(false);
      setMuted(false);
      const ok = await controller.playFrom(timelineRef.current?.time() ?? 0);
      if (ok) setNeedsAudioUnlock(false);
      return;
    }

    const nextMuted = !muted;
    setMuted(nextMuted);
    controller.setMuted(nextMuted);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';

    // 1. Initialize Audio Controller
    const audioCtrl = createIntroAudioController();
    audioRef.current = audioCtrl;

    // Attempt autoplay; if browser blocks unmuted autoplay, show unlock pill & unlock on first interaction
    void audioCtrl.playFrom(0).then((started) => {
      if (!started && !userInitiated) {
        setNeedsAudioUnlock(true);
      }
    });

    const unlockOnGesture = () => {
      if (!audioRef.current || completedRef.current) return;
      void audioRef.current.playFrom(timelineRef.current?.time() ?? 0).then((ok) => {
        if (ok) {
          setNeedsAudioUnlock(false);
          window.removeEventListener('pointerdown', unlockOnGesture);
          window.removeEventListener('keydown', unlockOnGesture);
        }
      });
    };
    window.addEventListener('pointerdown', unlockOnGesture, { passive: true });
    window.addEventListener('keydown', unlockOnGesture, { passive: true });

    // 2. Initialize Three.js WebGL 3D Stage (with lightweight fallback if WebGL is unavailable)
    const host = canvasHostRef.current;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    // Animated 3D state driven by GSAP + Web Audio bass energy
    const sceneState = {
      particleOpacity: 0,
      particleSpeed: 0.2,
      burstFactor: 0,
      ringOpacity: 0,
      ringScale: 0.4,
      portraitOpacity: 0,
      portraitZ: -4.5,
      portraitY: 0,
      portraitRotY: -0.28,
      camZ: 7.5,
      camX: 0,
      camY: 0,
      lightIntensity: 0.2,
      archOpacity: 0,
    };

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRenderTarget: THREE.WebGLRenderTarget | null = null;

    try {
      if (host) {
        const isMobile = window.innerWidth < 768;
        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#030408');
        scene.fog = new THREE.FogExp2('#030408', 0.058);

        const camera = new THREE.PerspectiveCamera(
          isMobile ? 56 : 50,
          window.innerWidth / window.innerHeight,
          0.1,
          100
        );
        camera.position.set(0, 0, sceneState.camZ + (isMobile ? 1.4 : 0));

        renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
        host.appendChild(renderer.domElement);

        // Procedural Studio Environment Map for realistic metallic reflections
        pmremGenerator = new THREE.PMREMGenerator(renderer);
        envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envRenderTarget.texture;
        scene.environmentIntensity = 0.65;

        // Volumetric-style Lighting (Electric Blue + Subtle Violet)
        const ambient = new THREE.AmbientLight('#1e293b', 0.75);
        scene.add(ambient);

        const blueLight = new THREE.PointLight('#38bdf8', 5, 25);
        blueLight.position.set(3.5, 2.5, 4);
        scene.add(blueLight);

        const violetLight = new THREE.PointLight('#818cf8', 4, 25);
        violetLight.position.set(-3.5, -2.0, 3.5);
        scene.add(violetLight);

        const rimLight = new THREE.DirectionalLight('#bae6fd', 2.0);
        rimLight.position.set(0, 4.5, -5);
        scene.add(rimLight);

        // Subtle Architectural Horizon Grid & Background Metallic Accents
        const gridHelper = new THREE.GridHelper(32, 32, '#1e3a5f', '#0c1526');
        gridHelper.position.y = -3.1;
        const gridMat = gridHelper.material as THREE.Material;
        gridMat.transparent = true;
        gridMat.opacity = 0;
        scene.add(gridHelper);

        const bgAccents: THREE.Mesh[] = [];
        const accentGeo = new THREE.OctahedronGeometry(0.32, 0);
        const accentMat = new THREE.MeshStandardMaterial({
          color: '#cbd5e1',
          metalness: 0.95,
          roughness: 0.14,
          transparent: true,
          opacity: 0,
        });
        const accentPositions: Array<[number, number, number]> = [
          [-4.2, 1.8, -5.5],
          [4.4, -1.4, -6.2],
          [-3.1, -1.9, -7.0],
        ];
        accentPositions.forEach(([x, y, z]) => {
          const m = new THREE.Mesh(accentGeo, accentMat);
          m.position.set(x, y, z);
          scene.add(m);
          bgAccents.push(m);
        });

        // Particle Field
        const particleCount = isMobile ? 500 : 1400;
        const pPositions = new Float32Array(particleCount * 3);
        const pColors = new Float32Array(particleCount * 3);
        const cBlue = new THREE.Color('#38bdf8');
        const cViolet = new THREE.Color('#a855f7');
        const cWhite = new THREE.Color('#e2e8f0');

        for (let i = 0; i < particleCount; i++) {
          const r = 2.2 + Math.random() * 14;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
          pPositions[i * 3 + 2] = (Math.random() - 0.5) * 22;

          const pick = Math.random();
          const col = pick < 0.55 ? cBlue : pick < 0.85 ? cViolet : cWhite;
          pColors[i * 3] = col.r;
          pColors[i * 3 + 1] = col.g;
          pColors[i * 3 + 2] = col.b;
        }

        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

        const pMat = new THREE.PointsMaterial({
          size: isMobile ? 0.055 : 0.045,
          vertexColors: true,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);

        // Energy Rings & Futuristic Geometry (Scene 02)
        const ringGroup = new THREE.Group();
        const outerRingGeo = new THREE.TorusGeometry(2.35, 0.032, 16, 100);
        const outerRingMat = new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#0284c7',
          emissiveIntensity: 1.4,
          metalness: 0.92,
          roughness: 0.15,
          transparent: true,
          opacity: 0,
        });
        const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
        ringGroup.add(outerRing);

        const innerRingGeo = new THREE.TorusGeometry(1.75, 0.018, 12, 80);
        const innerRingMat = new THREE.MeshStandardMaterial({
          color: '#a855f7',
          emissive: '#6366f1',
          emissiveIntensity: 1.2,
          metalness: 0.85,
          roughness: 0.2,
          transparent: true,
          opacity: 0,
        });
        const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
        innerRing.rotation.x = Math.PI / 4;
        ringGroup.add(innerRing);

        const icoGeo = new THREE.IcosahedronGeometry(3.3, 0);
        const icoMat = new THREE.MeshBasicMaterial({
          color: '#38bdf8',
          wireframe: true,
          transparent: true,
          opacity: 0,
        });
        const icoWire = new THREE.Mesh(icoGeo, icoMat);
        ringGroup.add(icoWire);

        scene.add(ringGroup);

        // 2.5D Profile Portrait Assembly (Scene 03 & Scene 07: actual /images/hazim-profile.jpg)
        const portraitGroup = new THREE.Group();

        // Soft backing shadow & rim glow halo
        const haloGeo = new THREE.PlaneGeometry(2.9, 3.3);
        const haloMat = new THREE.MeshBasicMaterial({
          color: '#38bdf8',
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        haloMesh.position.z = -0.14;
        portraitGroup.add(haloMesh);

        // Brushed metallic silver outer bezel
        const frameGeo = new THREE.BoxGeometry(2.34, 2.74, 0.09);
        const frameMat = new THREE.MeshStandardMaterial({
          color: '#cbd5e1',
          metalness: 0.95,
          roughness: 0.16,
          emissive: '#0284c7',
          emissiveIntensity: 0.12,
          transparent: true,
          opacity: 0,
        });
        const frameMesh = new THREE.Mesh(frameGeo, frameMat);
        portraitGroup.add(frameMesh);

        // Recessed dark inner mat
        const matGeo = new THREE.BoxGeometry(2.22, 2.62, 0.095);
        const matMat = new THREE.MeshStandardMaterial({
          color: '#090d16',
          metalness: 0.5,
          roughness: 0.45,
          transparent: true,
          opacity: 0,
        });
        const matMesh = new THREE.Mesh(matGeo, matMat);
        portraitGroup.add(matMesh);

        const texLoader = new THREE.TextureLoader();
        const photoTex = texLoader.load(assetUrl('images/hazim-profile.jpg'));
        photoTex.colorSpace = THREE.SRGBColorSpace;
        const photoGeo = new THREE.PlaneGeometry(2.12, 2.52);
        const photoMat = new THREE.MeshStandardMaterial({
          map: photoTex,
          roughness: 0.28,
          metalness: 0.08,
          transparent: true,
          opacity: 0,
        });
        const photoMesh = new THREE.Mesh(photoGeo, photoMat);
        photoMesh.position.z = 0.056;
        portraitGroup.add(photoMesh);
        scene.add(portraitGroup);

        const handleResize = () => {
          if (!renderer) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        const clock = new THREE.Clock();
        const renderLoop = () => {
          if (completedRef.current || !renderer) return;
          rafId = requestAnimationFrame(renderLoop);

          const dt = clock.getDelta();
          const elapsed = clock.elapsedTime;
          const bass = audioCtrl.getBassEnergy();

          // Smooth pointer 2.5D parallax
          pointer.x += (pointer.targetX - pointer.x) * 0.06;
          pointer.y += (pointer.targetY - pointer.y) * 0.06;

          // Beat-synchronized lighting & ring pulse
          blueLight.intensity = (3.6 + bass * 6.0) * sceneState.lightIntensity;
          violetLight.intensity = (2.8 + bass * 4.5) * sceneState.lightIntensity;

          // Architectural horizon & floating metallic accents
          gridMat.opacity = sceneState.archOpacity * 0.22;
          accentMat.opacity = sceneState.archOpacity * 0.55;
          bgAccents.forEach((m, idx) => {
            m.rotation.y += dt * (0.22 + idx * 0.06);
            m.rotation.x += dt * 0.14;
            m.position.y += Math.sin(elapsed * 0.8 + idx) * dt * 0.12;
          });

          pMat.opacity = sceneState.particleOpacity;
          const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
          for (let i = 0; i < particleCount; i++) {
            let z = posAttr.getZ(i) + dt * (sceneState.particleSpeed + bass * 3.5);
            if (z > 11) z = -11;
            posAttr.setZ(i, z);
          }
          posAttr.needsUpdate = true;
          particles.rotation.z += dt * 0.04;

          // Energy rings
          const pulseScale = sceneState.ringScale * (1 + bass * 0.1 + sceneState.burstFactor * 0.14);
          ringGroup.scale.setScalar(pulseScale);
          outerRing.rotation.z += dt * 0.48;
          outerRing.rotation.x = Math.sin(elapsed * 0.6) * 0.25;
          innerRing.rotation.y -= dt * 0.68;
          icoWire.rotation.y += dt * 0.16;
          icoWire.rotation.x += dt * 0.1;
          outerRingMat.opacity = sceneState.ringOpacity;
          innerRingMat.opacity = sceneState.ringOpacity * 0.85;
          icoMat.opacity = sceneState.ringOpacity * 0.14;

          // 2.5D Portrait with gentle parallax & rim halo
          portraitGroup.position.z = sceneState.portraitZ;
          portraitGroup.position.y = sceneState.portraitY;
          portraitGroup.rotation.y =
            sceneState.portraitRotY + Math.sin(elapsed * 1.0) * 0.035 + pointer.x * 0.08;
          portraitGroup.rotation.x = pointer.y * -0.05;
          frameMat.opacity = sceneState.portraitOpacity;
          matMat.opacity = sceneState.portraitOpacity;
          photoMat.opacity = sceneState.portraitOpacity;
          haloMat.opacity = sceneState.portraitOpacity * (0.09 + bass * 0.06);

          // Cinematic Camera Orbit & Responsive Framing
          const mobileOffset = window.innerWidth < 768 ? 1.45 : 0;
          camera.position.z = sceneState.camZ + mobileOffset - bass * 0.15;
          camera.position.x = sceneState.camX + Math.sin(elapsed * 0.35) * 0.18 + pointer.x * 0.22;
          camera.position.y = sceneState.camY + Math.cos(elapsed * 0.28) * 0.08 + pointer.y * 0.14;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };
        renderLoop();
      }
    } catch {
      // Lightweight fallback: CSS 3D & GSAP layers still run cleanly without WebGL
    }

    // 3. Master 16.9s GSAP Timeline Synchronized with Soundtrack
    const tl = gsap.timeline({
      onUpdate: () => {
        const t = tl.time();
        setElapsedSec(t);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.min(t / INTRO_DURATION_SEC, 1)})`;
        }
      },
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    // SCENE 01 (0–2s): Dark Awakening
    tl.to(sceneState, { particleOpacity: 0.75, archOpacity: 0.65, lightIntensity: 0.85, camZ: 6.8, duration: 2.0, ease: 'power2.out' }, 0);

    // SCENE 02 (2–4s): 3D Energy Rings & Futuristic Geometry
    tl.to(sceneState, { ringOpacity: 1, ringScale: 1, archOpacity: 1, particleSpeed: 1.2, camZ: 6.1, duration: 2.0, ease: 'power3.out' }, 2.0);

    // SCENE 03 (4–7s): Profile Portrait Reveal + Build toward 7s Drop
    tl.to(sceneState, { portraitOpacity: 0.45, portraitZ: 0.6, portraitY: 0, portraitRotY: 0, particleSpeed: 3.4, camZ: 5.4, duration: 2.4, ease: 'power3.out' }, 4.0)
      .to(sceneState, { portraitOpacity: 0, portraitZ: 2.8, ringScale: 1.32, duration: 0.55, ease: 'power2.in' }, 6.45);

    if (portraitStageRef.current) {
      tl.fromTo(
        portraitStageRef.current,
        { opacity: 0, scale: 0.86, y: 24, rotateY: -12, filter: 'blur(12px)' },
        { opacity: 1, scale: 1, y: 0, rotateY: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out' },
        4.05
      ).to(
        portraitStageRef.current,
        { opacity: 0, scale: 1.08, filter: 'blur(10px)', duration: 0.55, ease: 'power2.in' },
        6.45
      );
    }
    if (portraitSheenRef.current) {
      tl.fromTo(
        portraitSheenRef.current,
        { xPercent: -130, opacity: 0 },
        { xPercent: 140, opacity: 0.55, duration: 1.3, ease: 'power2.inOut' },
        4.5
      );
    }

    // SCENE 04 (7–10s): DROP! Large Metallic 3D "HAZIM" (Letter-by-Letter)
    tl.to(sceneState, { burstFactor: 1, particleSpeed: 5.5, camZ: 4.8, lightIntensity: 1.6, duration: 0.4, ease: 'expo.out' }, 7.0)
      .to(sceneState, { burstFactor: 0, particleSpeed: 1.6, duration: 2.4, ease: 'power2.out' }, 7.4);

    const validHazimChars = hazimCharsRef.current.filter((el): el is HTMLSpanElement => Boolean(el));
    if (hazimRef.current && validHazimChars.length > 0) {
      tl.set(hazimRef.current, { opacity: 1 }, 7.0)
        .fromTo(
          validHazimChars,
          { opacity: 0, y: 30, rotateX: -65, scale: 1.25, filter: 'blur(10px)' },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.75,
            stagger: 0.06,
            ease: 'expo.out',
          },
          7.0
        )
        .to(
          hazimRef.current,
          { y: -22, scale: 0.88, duration: 0.7, ease: 'power3.inOut' },
          9.8
        );
    }
    if (lightStreakRef.current) {
      tl.fromTo(
        lightStreakRef.current,
        { opacity: 0, xPercent: -120 },
        { opacity: 0.9, xPercent: 120, duration: 1.1, ease: 'power2.inOut' },
        7.05
      );
    }

    // SCENE 05 (10–13s): "BASHIR FAQEER" Letter-by-Letter 3D Reveal
    const validChars = bashirCharsRef.current.filter((el): el is HTMLSpanElement => Boolean(el));
    if (validChars.length > 0) {
      tl.fromTo(
        validChars,
        { opacity: 0, y: 26, rotateX: -75, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.4)',
        },
        10.0
      );
    }

    // SCENE 06 (13–15s): Professional Identity & Tagline
    if (rolesRef.current) {
      tl.fromTo(
        rolesRef.current,
        { opacity: 0, y: 18, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' },
        13.0
      );
    }
    if (taglineRef.current) {
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, letterSpacing: '0.45em', filter: 'blur(6px)' },
        { opacity: 1, letterSpacing: '0.26em', filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' },
        13.85
      );
    }

    // SCENE 07 (15–16.9s): Final Cinematic Brand Reveal (Portrait + Identity) & Fade into Homepage
    tl.to(
      sceneState,
      { portraitOpacity: 0.32, portraitZ: -0.6, portraitY: 0.2, camZ: 3.2, ringOpacity: 0.45, duration: 0.9, ease: 'power2.out' },
      15.0
    ).to(
      sceneState,
      { portraitOpacity: 0, camZ: 1.8, ringOpacity: 0, particleOpacity: 0, archOpacity: 0, duration: 0.95, ease: 'power3.in' },
      15.9
    );
    if (finalBrandRef.current) {
      tl.to(
        finalBrandRef.current,
        { scale: 1.06, opacity: 0, filter: 'blur(10px)', duration: 0.85, ease: 'power2.in' },
        16.05
      );
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      cancelAnimationFrame(rafId);
      tl.kill();
      audioCtrl.cleanup();
      envRenderTarget?.dispose();
      pmremGenerator?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [finishIntro, onComplete, userInitiated]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic 3D Portfolio Introduction"
      className="fixed inset-0 z-[100] overflow-hidden bg-[#030408] text-white select-none"
    >
      {/* Three.js WebGL Canvas Container */}
      <div ref={canvasHostRef} className="pointer-events-none absolute inset-0" />

      {/* Subtle Cinematic Vignette & Volumetric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(3,4,8,0.88)_100%)]"
      />

      {/* Top Controls */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted || needsAudioUnlock ? 'Unmute intro audio' : 'Mute intro audio'}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 font-mono-tech text-xs text-white backdrop-blur-md transition-colors hover:border-sky-400/60 hover:bg-white/15"
          >
            {muted || needsAudioUnlock ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-sky-400" />
                <span>{needsAudioUnlock ? 'Enable Sound' : 'Unmute'}</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-sky-400" />
                <span>Sound On</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono-tech text-xs font-medium text-white backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-white/20"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5 text-sky-400" />
        </button>
      </div>

      {/* Multi-Layer 2.5D Dimensional Portrait Stage (Scene 03: 4–7s) */}
      <div
        className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center px-4"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={portraitStageRef}
          className="relative opacity-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Back Layer: Volumetric Rim Halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-sky-500/35 via-indigo-500/20 to-purple-500/30 blur-2xl"
            style={{ transform: 'translateZ(-40px)' }}
          />
          {/* Mid Layer: Brushed Metallic Silver & Obsidian Portrait Frame */}
          <div className="relative h-64 w-52 overflow-hidden rounded-[26px] border border-white/25 bg-[#090d16] p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:h-80 sm:w-64">
            <img
              src={assetUrl('images/hazim-profile.jpg')}
              alt="Hazim Bashir Faqeer"
              className="h-full w-full rounded-[20px] object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-t from-black/55 via-transparent to-white/10"
            />
            {/* Front Layer: Glass Specular Reflection Sweep */}
            <div
              ref={portraitSheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0"
              style={{ transform: 'translateZ(24px)' }}
            />
          </div>
        </div>
      </div>

      {/* Center 3D Perspective Typography Stage */}
      <div
        ref={finalBrandRef}
        className="pointer-events-none relative z-10 flex h-[calc(100vh-110px)] flex-col items-center justify-center px-4 text-center"
        style={{ perspective: '1200px' }}
      >
        {/* Specular Light Streak */}
        <div
          ref={lightStreakRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-32 w-2/3 max-w-xl bg-gradient-to-r from-transparent via-sky-400/25 to-transparent opacity-0 blur-2xl"
        />

        {/* Scene 04: HAZIM Brushed Metallic Silver 3D Typography (Letter-by-Letter) */}
        <div
          ref={hazimRef}
          className="font-display flex justify-center text-4xl font-extrabold tracking-[0.14em] opacity-0 sm:text-7xl md:text-8xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {FIRST_NAME_CHARS.map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              ref={(el) => {
                hazimCharsRef.current[idx] = el;
              }}
              className="inline-block opacity-0"
              style={{
                background:
                  'linear-gradient(180deg, #ffffff 0%, #e2e8f0 38%, #94a3b8 68%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter:
                  'drop-shadow(0 2px 0 rgba(15, 23, 42, 0.9)) drop-shadow(0 12px 30px rgba(56, 189, 248, 0.28))',
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* Scene 05: BASHIR FAQEER */}
        <div
          className="font-display mt-2 flex flex-wrap justify-center text-xl font-bold tracking-[0.18em] text-slate-200 sm:mt-3 sm:text-4xl sm:tracking-[0.22em] md:text-5xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {LAST_NAME_CHARS.map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              ref={(el) => {
                bashirCharsRef.current[idx] = el;
              }}
              className="inline-block opacity-0"
              style={{
                minWidth: ch === ' ' ? '0.4em' : undefined,
                textShadow:
                  '0 1px 0 rgba(148,163,184,0.35), 0 4px 18px rgba(56, 189, 248, 0.22), 0 10px 28px rgba(0, 0, 0, 0.65)',
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>

        {/* Scene 06: Professional Identity & Tagline */}
        <div
          ref={rolesRef}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono-tech text-[11px] font-medium tracking-[0.2em] text-sky-300 uppercase opacity-0 sm:text-xs"
        >
          <span>SOFTWARE DEVELOPER</span>
          <span className="text-white/35">|</span>
          <span>ANDROID DEVELOPER</span>
          <span className="text-white/35">|</span>
          <span>DIGITAL PRODUCT CREATOR</span>
        </div>

        <div
          ref={taglineRef}
          className="mt-4 font-mono-tech text-xs font-semibold tracking-[0.26em] text-white/90 uppercase opacity-0 sm:text-sm"
        >
          IMAGINE. BUILD. INNOVATE.
        </div>
      </div>

      {/* Bottom Timeline Progress */}
      <div className="fixed right-6 bottom-6 left-6 z-20 mx-auto max-w-md">
        <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[10px] tracking-widest text-slate-400">
          <span>HAZIM BASHIR FAQEER</span>
          <span>
            {elapsedSec.toFixed(1)}s / {INTRO_DURATION_SEC.toFixed(1)}s
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400"
          />
        </div>
      </div>
    </div>
  );
}
