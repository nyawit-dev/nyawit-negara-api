<script>
  import { onMount } from 'svelte';
  import { lang, pick, ui } from '$lib/i18n.js';
  import { base } from '$app/paths';

  let { mode = 'peta', label = '' } = $props();
  let langValue = $derived($lang);
  let clock = $state('00:00:00 UTC');
  let webglFailed = $state(false);
  let modelFailed = $state(false);
  let host;
  let resetView = () => {};

  // Referensi aset 3D yang diambil dari pustaka publik
  const modelFor = {
    peta: '/models/ToyCar.glb',
    tools: '/models/DamagedHelmet.glb',
    tap: '/models/ToyCar.glb',
    impact: '/models/DamagedHelmet.glb',
    shield: '/models/ToyCar.glb',
    arsip: '/models/ToyCar.glb',
    perangkat: '/models/ToyCar.glb',
    jejak: '/models/ToyCar.glb',
    animasi: '/models/ToyCar.glb'
  };

  onMount(() => {
    let disposed = false;
    let cleanupFn = () => {};

    (async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
        const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
        const basePath = base;
        const modelUrl = modelFor[mode] ? `${basePath}${modelFor[mode]}` : '';

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x090c10);
        scene.fog = new THREE.Fog(0x090c10, 12, 28);

        const camera = new THREE.PerspectiveCamera(46, host.clientWidth / host.clientHeight, 0.1, 100);
        const home = new THREE.Vector3(0, 2.5, 7.2);
        camera.position.copy(home);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(host.clientWidth, host.clientHeight);
        renderer.toneMapping = THREE.NoToneMapping;
        host.appendChild(renderer.domElement);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enablePan = false;
        controls.minDistance = 3.5;
        controls.maxDistance = 18;
        controls.target.set(0, 0.9, 0);
        resetView = () => { camera.position.copy(home); controls.target.set(0,0.9,0); controls.update(); };

        scene.add(new THREE.AmbientLight(0xffffff, 1.25));
        const key = new THREE.DirectionalLight(0xffffff, 1.35);
        key.position.set(5,8,6);
        scene.add(key);
        const rim = new THREE.PointLight(0xff2d3f, 3.2, 18);
        rim.position.set(-4,3,-3);
        scene.add(rim);

        const root = new THREE.Group();
        root.scale.setScalar(1.32);
        scene.add(root);
        const geoms = [];
        const mats = [];
        const beams = [];
        const pulses = [];
        const rotators = [];

        const solid = (color, emissive = 0x000000, intensity = 0) => {
          const m = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: intensity, roughness: 0.62, metalness: 0.18 });
          mats.push(m); return m;
        };
        const redMat = solid(0xff2d3f, 0xff2d3f, 0.72);
        const darkMat = solid(0x243039, 0x000000, 0);
        const greyMat = solid(0x5a646e, 0x000000, 0);
        const greenMat = solid(0x39ff88, 0x39ff88, 0.62);
        const amberMat = solid(0xffb000, 0xffb000, 0.6);

        const addRing = (radius, color=C.red, x=0, y=0, z=0, vertical=false) => {
          const g = new THREE.TorusGeometry(radius, 0.018, 8, 96);
          geoms.push(g);
          const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 });
          mats.push(m);
          const ring = new THREE.Mesh(g, m);
          ring.position.set(x,y,z);
          if (!vertical) ring.rotation.x = Math.PI / 2;
          root.add(ring);
          rotators.push({ obj: ring, speed: 0.12 + radius * 0.04, axis: vertical ? 'x' : 'y' });
          return ring;
        };

        function addBeam(a, b, color=C.red, lift=1.1, packets=2) {
          const mid = a.clone().add(b).multiplyScalar(0.5);
          mid.y += lift;
          const curve = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
          const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(60));
          geoms.push(g);
          const lm = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.65 });
          mats.push(lm);
          root.add(new THREE.Line(g, lm));
          const list = [];
          for (let i=0;i<packets;i++) {
            const pg = new THREE.BoxGeometry(0.14,0.14,0.24);
            geoms.push(pg);
            const pm = new THREE.MeshBasicMaterial({ color });
            mats.push(pm);
            const p = new THREE.Mesh(pg, pm);
            root.add(p);
            list.push({ mesh: p, phase: i / packets });
          }
          beams.push({ curve, list, speed: 0.12 + Math.random()*0.08 });
        }

        function addTower(x=0, z=0, scale=1) {
          addMesh(new THREE.CylinderGeometry(0.22*scale,0.46*scale,1.8*scale,8), darkMat, x,0.9*scale,z);
          addMesh(new THREE.CylinderGeometry(0.12*scale,0.24*scale,0.7*scale,8), redMat, x,2.05*scale,z);
          const l = addMesh(new THREE.SphereGeometry(0.15*scale,16,16), greenMat, x,2.5*scale,z, false);
          const c = new THREE.PointLight(0xff2d3f, 2.8, 18);
          c.position.set(x,2.9*scale,z);
          scene.add(c);
          pulses.push(l);
          return l;
        }

        function addDevice(x, z, kind, color=redMat) {
          if (kind === 'phone') {
            addMesh(new THREE.BoxGeometry(0.42,0.78,0.16), color, x,0.45,z);
            addMesh(new THREE.BoxGeometry(0.32,0.56,0.02), greyMat, x,0.46,z+0.09, false);
          } else if (kind === 'laptop') {
            addMesh(new THREE.BoxGeometry(0.9,0.5,0.08), color, x,0.65,z);
            addMesh(new THREE.BoxGeometry(1.05,0.06,0.55), greyMat, x,0.35,z);
          } else if (kind === 'router') {
            addMesh(new THREE.BoxGeometry(0.9,0.28,0.5), color, x,0.25,z);
            addMesh(new THREE.CylinderGeometry(0.025,0.025,0.7,6), greyMat, x-0.3,0.65,z, false).rotation.z = 0.18;
            addMesh(new THREE.CylinderGeometry(0.025,0.025,0.7,6), greyMat, x+0.3,0.65,z, false).rotation.z = -0.18;
          } else if (kind === 'camera') {
            addMesh(new THREE.BoxGeometry(0.5,0.38,0.3), color, x,0.4,z);
            addMesh(new THREE.CylinderGeometry(0.14,0.18,0.32,12), greyMat, x,0.42,z+0.24, false).rotation.x = Math.PI/2;
          } else if (kind === 'car') {
            addMesh(new THREE.BoxGeometry(1.1,0.35,0.5), color, x,0.28,z);
            addMesh(new THREE.BoxGeometry(0.55,0.3,0.44), greyMat, x-0.1,0.58,z, false);
          } else if (kind === 'watch') {
            addMesh(new THREE.TorusGeometry(0.28,0.07,10,24), color, x,0.5,z);
            addMesh(new THREE.BoxGeometry(0.28,0.18,0.12), greyMat, x,0.5,z, false);
          } else {
            addMesh(new THREE.BoxGeometry(1.15,0.64,0.1), color, x,0.6,z);
            addMesh(new THREE.BoxGeometry(0.14,0.36,0.14), greyMat, x,0.2,z, false);
          }
        }

        // floor grid
        const grid = new THREE.GridHelper(18, 18, 0x2a3036, 0x15191d);
        grid.position.y = -0.02;
        root.add(grid);
        grid.material.transparent = true;
        grid.material.opacity = 0.5;

        // model reference
        if (modelUrl) {
          try {
            const loader = new GLTFLoader();
            const gltf = await loader.loadAsync(modelUrl);
            const model = gltf.scene;
            model.scale.setScalar(0.78);
            model.position.set(0, -0.28, 0);
            root.add(model);
          } catch (e) {
            modelFailed = true;
          }
        }

        // procedural dust
        const dustGeo = new THREE.BufferGeometry();
        const dustPos = [];
        for (let i=0;i<260;i++) dustPos.push((Math.random()-0.5)*18, Math.random()*5, (Math.random()-0.5)*14);
        dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(dustPos,3));
        geoms.push(dustGeo);
        const dustMat = new THREE.PointsMaterial({ color: 0x7b858e, size: 0.032, transparent: true, opacity: 0.5 });
        mats.push(dustMat);
        const dust = new THREE.Points(dustGeo, dustMat);
        root.add(dust);

        if (mode === 'target') {
          addTower(0,0,0.9);
          addMesh(new THREE.BoxGeometry(0.6,0.9,0.35), redMat, 0,0.55,0);
          [0.9,1.5,2.1,2.8].forEach((r,i)=>addRing(r, i%2?0xffb000:0xff2d3f, 0,0.06,0));
          addRing(1.1, 0xff2d3f, 0,0.7,0, true);
          addBeam(new THREE.Vector3(-4,0.1,-2.8), new THREE.Vector3(0,0.9,0), 0xff2d3f, 0.7, 2);
          addBeam(new THREE.Vector3(4,0.1,-2.8), new THREE.Vector3(0,0.9,0), 0xffb000, 0.7, 2);
          addBeam(new THREE.Vector3(0,0.1,3.6), new THREE.Vector3(0,0.9,0), 0x39ff88, 0.5, 1);
        } else if (mode === 'tools') {
          const items = [
            { x:-2.4, g:()=>addMesh(new THREE.BoxGeometry(0.8,0.6,0.6), redMat,-2.4,0.45,0) },
            { x:0, g:()=>{ addMesh(new THREE.CylinderGeometry(0.42,0.42,0.5,8), amberMat,0,0.45,0); addRing(0.62,0xffb000,0,0.75,0); } },
            { x:2.4, g:()=>addMesh(new THREE.TorusGeometry(0.4,0.1,10,28), greenMat,2.4,0.5,0) }
          ];
          items.forEach((it,i)=>{
            addMesh(new THREE.BoxGeometry(1.3,0.12,1.3), darkMat, it.x,0.08,0);
            it.g();
            if(i<2) addBeam(new THREE.Vector3(it.x+0.55,0.45,0), new THREE.Vector3(items[i+1].x-0.55,0.45,0), 0xff2d3f, 0.55, 1);
          });
          addTower(0,-2.6,0.7);
        } else if (mode === 'tap' || mode === 'animasi' || mode === 'perangkat' || mode === 'jejak') {
          const kinds = ['phone','laptop','tv','router','car','watch','camera'];
          kinds.forEach((kind,i)=>{
            const a = (i/kinds.length)*Math.PI*2;
            const x = Math.cos(a)*3.2, z = Math.sin(a)*2.4;
            addDevice(x,z,kind,i%3===0?redMat:greyMat);
            addBeam(new THREE.Vector3(x,0.55,z), new THREE.Vector3(0,1.6,0), i%2?0xff2d3f:0xffb000, 0.85, 2);
          });
          addTower(0,0,1.05);
          addRing(1.5,0xff2d3f,0,0.05,0);
        } else if (mode === 'impact') {
          [0.7,1.3,2.0,2.8,3.6].forEach((r,i)=>addRing(r,i%2?0xffb000:0xff2d3f,0,0.06,0));
          for (let i=0;i<7;i++) {
            const x = -3 + i;
            addMesh(new THREE.BoxGeometry(0.42,0.42,0.42), i%2?redMat:greyMat, x, 0.3+(i%3)*0.35, -2.2);
          }
          addBeam(new THREE.Vector3(-3.5,0.1,2), new THREE.Vector3(0,0.4,0), 0xff2d3f, 0.4, 1);
          addBeam(new THREE.Vector3(3.5,0.1,2), new THREE.Vector3(0,0.4,0), 0xffb000, 0.4, 1);
        } else if (mode === 'shield') {
          addMesh(new THREE.CylinderGeometry(1.55,1.55,0.2,6), darkMat,0,0.65,0);
          addMesh(new THREE.CylinderGeometry(1.18,1.18,0.24,6), greenMat,0,0.68,0.02,false);
          addRing(2.05,0x39ff88,0,0.12,0);
          addRing(2.5,0xff2d3f,0,0.12,0);
          addRing(1.7,0xffb000,0,0.68,0,true);
          for(let i=0;i<8;i++){
            const a=(i/8)*Math.PI*2;
            addMesh(new THREE.SphereGeometry(0.07,10,10), i%2?redMat:greenMat, Math.cos(a)*2.3,0.7,Math.sin(a)*2.3,false);
          }
        } else if (mode === 'arsip') {
          for(let i=0;i<8;i++){
            const x=-3+(i%4)*2, z=-1.4+Math.floor(i/4)*2.8;
            addMesh(new THREE.BoxGeometry(1.35,1.7,0.1), i%2?darkMat:greyMat, x,0.55,z);
            addMesh(new THREE.BoxGeometry(0.9,0.05,0.02), redMat, x,1.05,z+0.07,false);
            for(let j=0;j<4;j++) addMesh(new THREE.BoxGeometry(0.7,0.025,0.02), greenMat, x,0.85-j*0.16,z+0.07,false);
          }
          addBeam(new THREE.Vector3(-4.5,0.2,0), new THREE.Vector3(4.5,0.2,0), 0xff2d3f, 0.7, 3);
        } else {
          const islands = [[-3,-1],[-1,2],[2,-2],[3.6,1.4],[0,-3.3]];
          islands.forEach(([x,z],i)=>addMesh(new THREE.CylinderGeometry(0.9,1.15,0.55+(i%3)*0.25,6), i%2?darkMat:redMat, x,0.25,z));
          addTower(0,0,1);
          islands.forEach(([x,z])=>addBeam(new THREE.Vector3(x,0.2,z), new THREE.Vector3(0,2.1,0), 0xff2d3f, 1.0, 2));
        }

        const tick = () => { clock = new Date().toISOString().slice(11,19) + ' UTC'; };
        tick();
        const timer = setInterval(tick,1000);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const start = performance.now();
        let raf;

        function animate(now) {
          const t = (now-start)/1000;
          controls.update();
          root.rotation.y = reduce ? 0.18 : Math.sin(t*0.12)*0.14;
          dust.rotation.y += reduce ? 0 : 0.00025;
          rotators.forEach(r => { if(!reduce) r.obj.rotation[r.axis] += r.speed*0.01; });
          beams.forEach(b => b.list.forEach((p,i)=>{
            p.phase = (p.phase + (reduce ? 0 : 0.0035 + b.speed*0.01)) % 1;
            p.mesh.position.copy(b.curve.getPoint(p.phase));
            p.mesh.rotation.x += 0.02;
          }));
          pulses.forEach((p,i)=>{ const s = reduce ? 1 : 1 + Math.sin(t*3+i)*0.16; p.scale.setScalar(s); });
          renderer.render(scene,camera);
          raf = requestAnimationFrame(animate);
        }
        raf = requestAnimationFrame(animate);

        const ro = new ResizeObserver(()=>{
          if(!host) return;
          camera.aspect = host.clientWidth/host.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(host.clientWidth,host.clientHeight);
          renderer.render(scene,camera);
        });
        ro.observe(host);

        const onKey = (e)=>{
          if(e.key==='ArrowLeft') root.rotation.y -= 0.12;
          if(e.key==='ArrowRight') root.rotation.y += 0.12;
          renderer.render(scene,camera);
        };
        window.addEventListener('keydown',onKey);

        cleanupFn = () => {
          clearInterval(timer);
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener('keydown',onKey);
          controls.dispose();
          geoms.forEach(g=>g.dispose());
          mats.forEach(m=>m.dispose());
          renderer.dispose();
          if(renderer.domElement.parentNode===host) host.removeChild(renderer.domElement);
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
      <rect width="800" height="420" fill="#07090b" />
      <circle cx="400" cy="210" r="120" fill="none" stroke="#ff2d3f" stroke-width="2" />
      <circle cx="400" cy="210" r="58" fill="none" stroke="#39ff88" stroke-width="2" />
      <path d="M180 210 L342 210 M458 210 L620 210 M400 90 L400 152 M400 268 L400 330" stroke="#ff2d3f" stroke-width="2" />
    </svg>
  {/if}
  {#if modelFailed}
    <div class="model-placeholder" role="status">MODEL REDANA</div>
  {/if}
  <div class="crt" aria-hidden="true"></div>
  <div class="hud hud-top">
    <span class="blink">&#9888; {mode.toUpperCase()}</span>
    <span>{clock}</span>
  </div>
  <div class="hud hud-bottom">
    <span>{pick(ui.signal, langValue)}: {pick(ui.online, langValue)}</span>
    <span>{pick(ui.fictionalDataset, langValue)}</span>
  </div>
  <div class="controls">
    <span>{label}</span>
    <button type="button" onclick={() => resetView()}>RESET VIEW</button>
  </div>
</div>
<style>
  .scene-shell { position: relative; min-height: 56svh; overflow: hidden; background: #07090b; border: 1px solid #ff2d3f; }
  .scene-host { position: absolute; inset: 0; }
  .scene-host :global(canvas) { display: block; width: 100%; height: 100%; }
  .fallback { position: absolute; inset: 0; width: 100%; height: 100%; }
  .model-placeholder, .model-failed { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #ff2d3f; font-size: 12px; letter-spacing: 0.1em; font-weight: 700; background: #07090b; text-transform: uppercase; }
  .crt { position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to bottom, rgba(255,45,63,.03) 0 1px, transparent 1px 5px); }
  .hud { position: absolute; left: 12px; right: 12px; display: flex; justify-content: space-between; gap: 12px; pointer-events: none; font-size: 10px; letter-spacing: .12em; color: #39ff88; text-transform: uppercase; }
  .hud-top { top: 10px; }
  .hud-bottom { bottom: 10px; color: #ffb000; }
  .blink { animation: blink 1.1s steps(2,end) infinite; }
  @keyframes blink { 50% { opacity: .25; } }
  .controls { position: absolute; left: 12px; right: 12px; bottom: 36px; display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 11px; color: #e8eef2; pointer-events: none; }
  .controls span { background: rgba(7,9,11,.86); padding: 6px 8px; border-left: 2px solid #ff2d3f; }
  button { pointer-events: auto; background: #ff2d3f; color: #07090b; border: 0; padding: 8px 12px; font: inherit; font-weight: 700; font-size: 10px; letter-spacing: .08em; cursor: pointer; }
  button:focus-visible { outline: 2px solid #ffb000; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .blink { animation: none; } }
</style>
