"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { assetPath } from "@/lib/asset-path";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export default function Poster3DStage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = 1020;
    const height = 810;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(-4.0, 5.4, 13.5);
    camera.lookAt(0.55, 0.05, 0.85);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 2, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Lighting (soft overhead key + warm fill + rim light)
    const ambient = new THREE.AmbientLight(0xfff9f2, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(-4.5, 9.5, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 8;
    keyLight.shadow.camera.bottom = -8;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.radius = 6;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe7d9, 0.55);
    rimLight.position.set(6, 5, -4);
    scene.add(rimLight);

    // Shadow-receiving transparent studio floor
    const floorY = -1.45;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.ShadowMaterial({ opacity: 0.26 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = floorY;
    floor.receiveShadow = true;
    scene.add(floor);

    let disposed = false;

    Promise.all([
      loadImage(assetPath("/images/poster/hero.png")),
      loadImage(assetPath("/images/poster/burger.png")),
      loadImage(assetPath("/images/poster/menu.png")),
      loadImage(assetPath("/images/poster/mobile.png")),
    ]).then(([heroImg, burgerImg, menuImg, mobileImg]) => {
      if (disposed) return;

      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      // -------------------------------------------------------------
      // 1. STITCHED HIGH-RES TEXTURE FOR THE FLOWING WEBSITE SHEET
      // -------------------------------------------------------------
      const ribbonCanvas = document.createElement("canvas");
      ribbonCanvas.width = 1280;
      ribbonCanvas.height = 2400;
      const rCtx = ribbonCanvas.getContext("2d")!;
      rCtx.drawImage(heroImg, 0, 0, 1280, 800);
      rCtx.drawImage(burgerImg, 0, 800, 1280, 800);
      rCtx.drawImage(menuImg, 0, 1600, 1280, 800);

      const ribbonTex = new THREE.CanvasTexture(ribbonCanvas);
      ribbonTex.colorSpace = THREE.SRGBColorSpace;
      ribbonTex.anisotropy = maxAniso;

      // Tablet stitched texture (Hero + Burger)
      const tabletCanvas = document.createElement("canvas");
      tabletCanvas.width = 960;
      tabletCanvas.height = 1320;
      const tCtx = tabletCanvas.getContext("2d")!;
      tCtx.drawImage(heroImg, 0, 0, 960, 660);
      tCtx.drawImage(burgerImg, 0, 660, 960, 660);
      const tabletTex = new THREE.CanvasTexture(tabletCanvas);
      tabletTex.colorSpace = THREE.SRGBColorSpace;
      tabletTex.anisotropy = maxAniso;

      // Mobile texture
      const mobileTex = new THREE.CanvasTexture(mobileImg);
      mobileTex.colorSpace = THREE.SRGBColorSpace;
      mobileTex.anisotropy = maxAniso;

      // -------------------------------------------------------------
      // 2. 3D MACBOOK PRO + TRUE S-CURVED FLEXIBLE PAPER RIBBON
      // -------------------------------------------------------------
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(0.15, floorY, -0.3);
      laptopGroup.rotation.y = 0.24;
      scene.add(laptopGroup);

      // Brushed Aluminum Lower Chassis
      const alumMat = new THREE.MeshStandardMaterial({
        color: 0xbec3cc,
        metalness: 0.65,
        roughness: 0.32,
      });
      const darkChassisMat = new THREE.MeshStandardMaterial({
        color: 0x1b1c20,
        metalness: 0.25,
        roughness: 0.45,
      });

      const baseMesh = new THREE.Mesh(
        new THREE.BoxGeometry(4.55, 0.12, 3.05),
        alumMat
      );
      baseMesh.position.set(0, 0.06, 1.52);
      baseMesh.castShadow = false;
      baseMesh.receiveShadow = false;
      laptopGroup.add(baseMesh);

      // Recessed Keyboard Deck (clearly visible on left side of laptop!)
      const kbRecess = new THREE.Mesh(
        new THREE.BoxGeometry(3.95, 0.02, 1.38),
        darkChassisMat
      );
      kbRecess.position.set(0, 0.125, 1.08);
      kbRecess.receiveShadow = true;
      laptopGroup.add(kbRecess);

      // Individual subtle keycaps for realism
      const keyMat = new THREE.MeshStandardMaterial({
        color: 0x26282e,
        roughness: 0.55,
      });
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 13; col++) {
          const key = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.025, 0.2),
            keyMat
          );
          key.position.set(-1.74 + col * 0.29, 0.14, 0.54 + row * 0.26);
          laptopGroup.add(key);
        }
      }

      // Trackpad
      const trackpad = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.012, 0.84),
        new THREE.MeshStandardMaterial({
          color: 0xaab0ba,
          metalness: 0.5,
          roughness: 0.35,
        })
      );
      trackpad.position.set(0, 0.125, 2.38);
      trackpad.receiveShadow = true;
      laptopGroup.add(trackpad);

      // Upright Laptop Screen Lid
      const lidMesh = new THREE.Mesh(
        new THREE.BoxGeometry(4.55, 2.96, 0.08),
        darkChassisMat
      );
      lidMesh.position.set(0, 1.56, -0.14);
      lidMesh.rotation.x = -0.09;
      lidMesh.castShadow = false;
      laptopGroup.add(lidMesh);

      // TRUE 80-SEGMENT 3D S-CURVED FLEXIBLE WEBSITE SHEET!
      // Flows from top of screen -> curves smoothly off hinge -> waves gracefully over keyboard & onto the studio table!
      const sheetW = 4.32;
      const segY = 80;
      const sheetGeo = new THREE.PlaneGeometry(sheetW, 1, 2, segY);
      const pos = sheetGeo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const vNorm = 0.5 - pos.getY(i); // 0 at top of screen -> 1 at bottom tip on table
        const x = pos.getX(i);

        let y3d = 0;
        let z3d = 0;

        if (vNorm <= 0.34) {
          // Flat upright INSIDE the laptop screen bezel (Hero HEBAT 100% visible!)
          const u = vNorm / 0.34;
          const topY = 2.92;
          const bendStartY = 0.92;
          y3d = topY - u * (topY - bendStartY);
          z3d = -0.21 + u * 0.19;
        } else if (vNorm <= 0.54) {
          // Smooth circular arc bending gracefully forward off the screen hinge!
          const u = (vNorm - 0.34) / 0.2;
          const angle = u * (Math.PI * 0.46);
          const radius = 0.72;
          y3d = 0.92 - Math.sin(angle) * radius;
          z3d = -0.02 + (1 - Math.cos(angle)) * radius;
        } else {
          // Graceful S-wave paper sheet gliding over the keyboard and cascading out onto the studio floor!
          const u = (vNorm - 0.54) / 0.46;
          const startY = 0.92 - Math.sin(Math.PI * 0.46) * 0.72;
          const startZ = -0.02 + (1 - Math.cos(Math.PI * 0.46)) * 0.72;

          const wave = Math.sin(u * Math.PI * 1.15) * 0.24;
          const drop = u * 0.26;
          y3d = Math.max(0.04, startY + wave - drop);
          z3d = startZ + u * 4.15;
        }

        const edgeFlex =
          vNorm > 0.45
            ? Math.max(0, x / (sheetW * 0.5)) * 0.05 * (vNorm - 0.45)
            : 0;
        pos.setXYZ(i, x, y3d + edgeFlex, z3d);
      }

      sheetGeo.computeVertexNormals();

      const sheetMat = new THREE.MeshStandardMaterial({
        map: ribbonTex,
        roughness: 0.42,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });

      const sheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
      sheetMesh.castShadow = false;
      sheetMesh.receiveShadow = false;
      laptopGroup.add(sheetMesh);

      // -------------------------------------------------------------
      // 3. FLOATING 3D TABLET (Top-Right — Cleanly Positioned Over the Arch)
      // -------------------------------------------------------------
      const tabletGroup = new THREE.Group();
      tabletGroup.position.set(3.85, 0.58, -0.8);
      tabletGroup.rotation.set(0.05, -0.32, 0);
      scene.add(tabletGroup);

      const tabletBody = new THREE.Mesh(
        new THREE.BoxGeometry(2.38, 3.28, 0.09),
        darkChassisMat
      );
      tabletBody.castShadow = true;
      tabletGroup.add(tabletBody);

      const tabletScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 3.08),
        new THREE.MeshStandardMaterial({
          map: tabletTex,
          roughness: 0.28,
          metalness: 0.05,
        })
      );
      tabletScreen.position.z = 0.048;
      tabletGroup.add(tabletScreen);

      // -------------------------------------------------------------
      // 4. UPRIGHT STANDING ROUNDED-CORNER 3D IPHONE (Cleanly Separated Front-Left!)
      // -------------------------------------------------------------
      const phoneGroup = new THREE.Group();
      phoneGroup.position.set(-3.35, -0.26, 2.35);
      phoneGroup.rotation.set(0.06, -0.32, 0);
      scene.add(phoneGroup);

      // Helper for true rounded-rectangle 2D shape
      const createRoundedRect = (w: number, h: number, r: number) => {
        const s = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      };

      // Upright Brushed Metallic Rounded iPhone Chassis (facing +Z!)
      const bodyGeo = new THREE.ExtrudeGeometry(
        createRoundedRect(1.24, 2.52, 0.2),
        {
          depth: 0.08,
          bevelEnabled: true,
          bevelThickness: 0.016,
          bevelSize: 0.016,
          bevelSegments: 4,
        }
      );
      const phoneBody = new THREE.Mesh(
        bodyGeo,
        new THREE.MeshStandardMaterial({
          color: 0x262426,
          metalness: 0.72,
          roughness: 0.26,
        })
      );
      phoneBody.position.z = -0.04;
      phoneBody.castShadow = false;
      phoneGroup.add(phoneBody);

      // Dark front glass bezel
      const rimGeo = new THREE.ExtrudeGeometry(
        createRoundedRect(1.18, 2.46, 0.17),
        { depth: 0.01, bevelEnabled: false }
      );
      const phoneBezel = new THREE.Mesh(
        rimGeo,
        new THREE.MeshStandardMaterial({
          color: 0x121214,
          roughness: 0.2,
          metalness: 0.3,
        })
      );
      phoneBezel.position.z = 0.052;
      phoneGroup.add(phoneBezel);

      // Rounded-Corner Mobile Screen Canvas (with subtle Dynamic Island pill!)
      const screenCanvas = document.createElement("canvas");
      screenCanvas.width = 512;
      screenCanvas.height = 1024;
      const sCtx = screenCanvas.getContext("2d")!;
      sCtx.clearRect(0, 0, 512, 1024);
      const sr = 58;
      sCtx.beginPath();
      sCtx.moveTo(sr, 0);
      sCtx.lineTo(512 - sr, 0);
      sCtx.quadraticCurveTo(512, 0, 512, sr);
      sCtx.lineTo(512, 1024 - sr);
      sCtx.quadraticCurveTo(512, 1024, 512 - sr, 1024);
      sCtx.lineTo(sr, 1024);
      sCtx.quadraticCurveTo(0, 1024, 0, 1024 - sr);
      sCtx.lineTo(0, sr);
      sCtx.quadraticCurveTo(0, 0, sr, 0);
      sCtx.closePath();
      sCtx.clip();
      sCtx.drawImage(mobileImg, 0, 0, 512, 1024);
      // Subtle Dynamic Island pill at top
      sCtx.fillStyle = "#111113";
      sCtx.beginPath();
      sCtx.roundRect(196, 18, 120, 26, 13);
      sCtx.fill();

      const roundedMobileTex = new THREE.CanvasTexture(screenCanvas);
      roundedMobileTex.colorSpace = THREE.SRGBColorSpace;
      roundedMobileTex.anisotropy = maxAniso;

      const phoneScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 2.34),
        new THREE.MeshStandardMaterial({
          map: roundedMobileTex,
          transparent: true,
          roughness: 0.16,
          metalness: 0.06,
        })
      );
      phoneScreen.position.z = 0.066;
      phoneGroup.add(phoneScreen);

      // Soft oval studio shadow resting directly under the standing phone on the floor
      const contactCanvas = document.createElement("canvas");
      contactCanvas.width = 256;
      contactCanvas.height = 256;
      const cCtx = contactCanvas.getContext("2d")!;
      const grad = cCtx.createRadialGradient(128, 128, 18, 128, 128, 118);
      grad.addColorStop(0, "rgba(38, 14, 8, 0.34)");
      grad.addColorStop(0.55, "rgba(38, 14, 8, 0.14)");
      grad.addColorStop(1, "rgba(38, 14, 8, 0)");
      cCtx.fillStyle = grad;
      cCtx.fillRect(0, 0, 256, 256);
      const contactTex = new THREE.CanvasTexture(contactCanvas);

      const phoneShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.65, 0.95),
        new THREE.MeshBasicMaterial({
          map: contactTex,
          transparent: true,
          depthWrite: false,
        })
      );
      phoneShadow.rotation.x = -Math.PI / 2;
      phoneShadow.position.set(-3.32, floorY + 0.01, 2.42);
      scene.add(phoneShadow);

      // Render final studio frame
      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[810px] w-[1020px]"
      aria-label="3D Multi-Device Showcase"
    />
  );
}
