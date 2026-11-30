<script>
  import { onMount } from 'svelte';
  import { lang, pick, ui } from '$lib/i18n.js';

  let { mode = 'peta', label = '' } = $props();
  let langValue = $derived($lang);
  let clock = $state('00:00:00 UTC');
  let host;
  let webglFailed = $state(false);
  let resetView = () => {};

  onMount(() => {
    let disposed = false;
    let cleanupFn = () => {};

    (async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
        if (disposed || !host) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf4f1ea);
        scene.fog = new THREE.Fog(0xf4f1ea, 14, 30);

        const camera = new THREE.PerspectiveCamera(45, host.clientWidth / host.clientHeight, 0.1, 100);
        const home = new THREE.Vector3(0, 3.4, 10);
        camera.position.copy(home);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(host.clientWidth, host.clientHeight);
        renderer.toneMapping = THREE.NoToneMapping;
        host.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enablePan = false;
        controls.minDistance = 5;
        controls.maxDistance = 18;
        controls.target.set(0, 0.4, 0);

        resetView = () => {
          camera.position.copy(home);
          controls.target.set(0, 0.4, 0);
          controls.update();
        };

        scene.add(new THREE.AmbientLight(0xffffff, 1.35));
        const light = new THREE.DirectionalLight(0xffffff, 1.1);
        light.position.set(4, 8, 6);
        scene.add(light);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);
        const geoms = [];
        const mats = [];
        const arcs = [];
        const particles = [];
        let wave = null;

        const paper = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 1, metalness: 0 });
        const ink = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: 1, metalness: 0 });
        const red = new THREE.MeshStandardMaterial({ color: 0xb11226, roughness: 1, metalness: 0 });
        const darkRed = new THREE.MeshStandardMaterial({ color: 0x6e0c1b, roughness: 1, metalness: 0 });
        mats.push(paper, ink, red, darkRed);

        function mesh(geometry, material, x = 0, y = 0, z = 0) {
          geoms.push(geometry);
          const m = new THREE.Mesh(geometry, material);
          m.position.set(x, y, z);
          rootGroup.add(m);
          return m;
        }

        function addArc(a, b, material = red, lift = 1.2) {
          const mid = a.clone().add(b).multiplyScalar(0.5);
          mid.y += lift;
          const curve = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
          const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
          geoms.push(geo);
          const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xb11226 }));
          rootGroup.add(line);
          const pGeo = new THREE.SphereGeometry(0.055, 10, 10);
          geoms.push(pGeo);
          const pMat = new THREE.MeshBasicMaterial({ color: 0xb11226 });
          mats.push(pMat);
          const p = new THREE.Mesh(pGeo, pMat);
          rootGroup.add(p);
          arcs.push({ curve, p, phase: Math.random(), speed: 0.16 + Math.random() * 0.12 });
        }

        if (mode === 'target') {
          for (let i=0;i<4;i++) mesh(new THREE.TorusGeometry(0.8+i*0.65,0.025,8,64), i%2?red:ink, 0,0.5,0).rotation.x = Math.PI/2;
          mesh(new THREE.BoxGeometry(0.6,0.9,0.3), ink, 0,0.5,0);
          addArc(new THREE.Vector3(-3.5,0.1,-2.5), new THREE.Vector3(0,0.9,0), red, 0.7);
          addArc(new THREE.Vector3(3.5,0.1,-2.5), new THREE.Vector3(0,0.9,0), red, 0.7);
        } else if (mode === 'tools') {
          const boxes = [[-2.2,0], [0,0], [2.2,0]];
          boxes.forEach(([x,z],i)=>{ mesh(new THREE.BoxGeometry(1.1,0.8,0.8), i===1?red:ink, x,0.45,z); if(i<2) addArc(new THREE.Vector3(x+0.55,0.45,0), new THREE.Vector3(boxes[i+1][0]-0.55,0.45,0), red,0.5); });
          mesh(new THREE.CylinderGeometry(0.12,0.25,1.3,8), darkRed, 0,1.5,0);
        } else if (mode === 'tap' || mode === 'animasi') {
          for (let i=0;i<6;i++) {
            const a=(i/6)*Math.PI*2;
            const x=Math.cos(a)*3, z=Math.sin(a)*2.2;
            mesh(new THREE.BoxGeometry(0.45,0.65,0.25), i%2?red:ink, x,0.35,z);
            addArc(new THREE.Vector3(x,0.5,z), new THREE.Vector3(0,1.5,0), red,0.9);
          }
          mesh(new THREE.CylinderGeometry(0.28,0.48,1.5,8), ink, 0,0.65,0);
          mesh(new THREE.SphereGeometry(0.2,16,16), red, 0,1.5,0);
        } else if (mode === 'impact') {
          for (let i=0;i<5;i++) mesh(new THREE.TorusGeometry(0.6+i*0.55,0.03,8,64), i%2?red:ink, 0,0.25,0).rotation.x = Math.PI/2;
          for (let i=0;i<5;i++) mesh(new THREE.BoxGeometry(0.5,0.5,0.5), red, -2+i,0.4,-2);
        } else if (mode === 'shield') {
          mesh(new THREE.CylinderGeometry(1.7,1.7,0.18,6), ink, 0,0.6,0);
          mesh(new THREE.CylinderGeometry(1.3,1.3,0.2,6), red, 0,0.62,0.02);
          mesh(new THREE.TorusGeometry(2.1,0.025,8,64), red, 0,0.1,0).rotation.x = Math.PI/2;
        } else if (mode === 'arsip') {
          for (let i=0;i<6;i++) {
            const x = -3 + (i % 3) * 3;
            const z = -1.6 + Math.floor(i / 3) * 3;
            mesh(new THREE.BoxGeometry(1.7,2.2,0.12), i%2 ? ink : paper, x,0.7,z);
            mesh(new THREE.BoxGeometry(1.2,0.06,0.02), red, x,1.25,z+0.08);
            for (let j=0;j<4;j++) mesh(new THREE.BoxGeometry(0.9,0.035,0.02), ink, x,0.95-j*0.18,z+0.09);
          }
          addArc(new THREE.Vector3(-4.5,0.2,0), new THREE.Vector3(4.5,0.2,0), red, 0.8);
        } else if (mode === 'peta') {
          const islands = [[-3,-1],[ -1,2],[2,-2],[3.6,1.4],[0,-3.3]];
          islands.forEach(([x,z], i) => {
            const h = 0.55 + (i % 3) * 0.28;
            const g = new THREE.CylinderGeometry(0.95, 1.15, h, 6);
            const m = mesh(g, i % 2 ? ink : darkRed, x, h / 2 - 0.35, z);
            m.rotation.y = i * 0.5;
          });
          mesh(new THREE.CylinderGeometry(0.16, 0.32, 2.4, 8), ink, 0, 0.9, 0);
          mesh(new THREE.SphereGeometry(0.18, 16, 16), red, 0, 2.2, 0);
          islands.forEach(([x,z]) => addArc(new THREE.Vector3(x,0.1,z), new THREE.Vector3(0,2.18,0)));
        } else if (mode === 'perangkat') {
          const devices = [
            { n: 'phone', x: -3.1, z: 0 }, { n: 'laptop', x: -1.6, z: 2.1 },
            { n: 'tv', x: 0.5, z: 2.7 }, { n: 'router', x: 2.7, z: 1.2 },
            { n: 'car', x: 3, z: -1.4 }, { n: 'watch', x: 0.4, z: -2.6 },
            { n: 'cam', x: -2.2, z: -1.9 }
          ];
          devices.forEach((d,i) => {
            const g = i % 2 ? new THREE.BoxGeometry(0.7,0.5,0.35) : new THREE.BoxGeometry(0.45,0.75,0.25);
            mesh(g, i % 3 === 0 ? red : ink, d.x, 0.35, d.z);
            addArc(new THREE.Vector3(d.x,0.55,d.z), new THREE.Vector3(0,1.7,0), red, 0.8);
          });
          mesh(new THREE.CylinderGeometry(0.28,0.48,1.6,8), ink, 0,0.5,0);
          mesh(new THREE.SphereGeometry(0.22,16,16), red, 0,1.7,0);
        } else if (mode === 'jejak') {
          const xs = [-3.6,-1.8,0,1.8,3.6];
          xs.forEach((x,i) => {
            mesh(new THREE.BoxGeometry(1.05,0.65,0.65), i===4?red:ink, x,0.35,0);
            if (i < xs.length-1) addArc(new THREE.Vector3(x+0.55,0.35,0), new THREE.Vector3(xs[i+1]-0.55,0.35,0), red, 0.5);
          });
          mesh(new THREE.CylinderGeometry(0.12,0.22,1.2,8), darkRed, 0,1.6,0);
        } else if (mode === 'pengalihan') {
          for (let i=0;i<4;i++) {
            const ring = mesh(new THREE.TorusGeometry(1.1 + i*0.48, 0.035, 8, 64), i%2?red:ink, 0,0.5,0);
            ring.rotation.x = Math.PI/2 + i*0.18;
          }
          for (let i=0;i<8;i++) {
            const a = (i/8)*Math.PI*2;
            addArc(new THREE.Vector3(Math.cos(a)*2.7,0.2,Math.sin(a)*2.7), new THREE.Vector3(0,0.8,0), red, 0.7);
          }
        } else if (mode === 'opini') {
          const g = new THREE.PlaneGeometry(8,4.2,60,24);
          geoms.push(g);
          wave = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:0xb11226, roughness:1, side:THREE.DoubleSide }));
          wave.rotation.x = -Math.PI/2.45;
          wave.position.y = 0.2;
          rootGroup.add(wave);
          for (let i=0;i<6;i++) addArc(new THREE.Vector3(-4+i*1.6,0.1,-2), new THREE.Vector3(-4+i*1.6,0.1,2), ink, 0.45);
        } else if (mode === 'rakyat') {
          mesh(new THREE.CylinderGeometry(1.4,1.55,0.35,32), ink, 0,-0.25,0);
          [-0.55,0,0.55].forEach((x,i) => mesh(new THREE.CapsuleGeometry(0.25, 1.4 - Math.abs(i-1)*0.25, 6, 12), i===1?red:ink, x,0.85,0));
          mesh(new THREE.TorusGeometry(1.9,0.025,8,64), red, 0,-0.08,0).rotation.x = Math.PI/2;
        }

        const tick = () => { clock = new Date().toISOString().slice(11,19) + ' UTC'; };
        tick();
        const timer = setInterval(tick, 1000);

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const start = performance.now();
        let raf;

        function animate(now) {
          const t = (now - start) / 1000;
          controls.update();
          rootGroup.rotation.y = reduce ? 0.15 : Math.sin(t*0.12)*0.18;
          arcs.forEach((a) => {
            a.phase = (a.phase + 0.0035 * a.speed * 60) % 1;
            a.p.position.copy(a.curve.getPoint(a.phase));
          });
          if (wave) {
            const pos = wave.geometry.attributes.position;
            for (let i=0;i<pos.count;i++) {
              const x = pos.getX(i);
              const y = pos.getY(i);
              pos.setZ(i, Math.sin(x*1.4 + t*1.5)*0.18 + Math.sin(y*2.1 - t*0.9)*0.08);
            }
            pos.needsUpdate = true;
          }
          renderer.render(scene,camera);
          raf = requestAnimationFrame(animate);
        }

        if (reduce) {
          renderer.render(scene,camera);
        } else {
          raf = requestAnimationFrame(animate);
        }

        const ro = new ResizeObserver(() => {
          if (!host) return;
          camera.aspect = host.clientWidth / host.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(host.clientWidth, host.clientHeight);
          renderer.render(scene,camera);
        });
        ro.observe(host);

        const onKey = (e) => {
          if (e.key === 'ArrowLeft') rootGroup.rotation.y -= 0.12;
          if (e.key === 'ArrowRight') rootGroup.rotation.y += 0.12;
          renderer.render(scene,camera);
        };
        window.addEventListener('keydown', onKey);

        cleanupFn = () => {
          clearInterval(timer);
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener('keydown', onKey);
          controls.dispose();
          geoms.forEach(g => g.dispose());
          mats.forEach(m => m.dispose());
          renderer.dispose();
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
        };
      } catch (err) {
        webglFailed = true;
      }
    })();

    return () => { disposed = true; cleanupFn(); };
  });
</script>

<div class="scene-shell" aria-label={label}>
  <div class="scene-host" bind:this={host}></div>
  {#if webglFailed}
    <svg class="fallback" viewBox="0 0 800 420" role="img" aria-label={label}>
      <rect width="800" height="420" fill="#f4f1ea" />
      <circle cx="400" cy="210" r="120" fill="none" stroke="#1b1b1b" stroke-width="2" />
      <circle cx="400" cy="210" r="58" fill="#b11226" />
      <path d="M180 210 L342 210 M458 210 L620 210 M400 90 L400 152 M400 268 L400 330" stroke="#1b1b1b" stroke-width="2" />
    </svg>
  {/if}
  <div class="scene-hud scene-hud-top">
    <span>NODE / {mode.toUpperCase()}</span>
    <span>{clock}</span>
  </div>
  <div class="scanline" aria-hidden="true"></div>
  <div class="scene-hud scene-hud-bottom">
    <span>{pick(ui.scanning, langValue)}</span>
    <span>{pick(ui.fictionalDataset, langValue)}</span>
  </div>
  <div class="scene-ui">
    <span class="scene-tag">3D</span>
    <span class="scene-hint">{label}</span>
    <button type="button" onclick={() => resetView()}>Reset</button>
  </div>
</div>

<style>
  .scene-shell { position: relative; min-height: 58svh; overflow: hidden; background: #f4f1ea; }
  .scene-host { position: absolute; inset: 0; }
  .scene-host :global(canvas) { display: block; width: 100%; height: 100%; }
  .fallback { position: absolute; inset: 0; width: 100%; height: 100%; }
  .scene-ui { position: absolute; inset: auto 12px 12px 12px; display: flex; gap: 8px; align-items: center; pointer-events: none; }
  .scene-ui > * { pointer-events: auto; }
  .scene-tag { background: #1b1b1b; color: #f4f1ea; padding: 6px 10px; font-size: 13px; }
  .scene-hint { background: #f4f1ea; color: #1b1b1b; padding: 6px 10px; font-size: 13px; }
  button { background: #b11226; color: #fff; border: 0; padding: 8px 12px; font: inherit; font-size: 13px; cursor: pointer; }
  button:focus-visible { outline: 2px solid #1b1b1b; outline-offset: 2px; }
  .scene-hud { position: absolute; left: 12px; right: 12px; display: flex; justify-content: space-between; pointer-events: none; font-size: 11px; letter-spacing: .08em; color: #1b1b1b; }
  .scene-hud-top { top: 12px; }
  .scene-hud-bottom { bottom: 54px; color: #6e0c1b; }
  .scanline { position: absolute; left: 0; right: 0; top: 18%; height: 1px; background: rgba(177,18,38,.35); pointer-events: none; animation: scan 7s linear infinite; }
  @keyframes scan { 0% { top: 12%; } 50% { top: 82%; } 100% { top: 12%; } }
  @media (prefers-reduced-motion: reduce) { .scanline { animation: none; } }
</style>
