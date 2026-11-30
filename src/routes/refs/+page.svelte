<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  let langValue = $derived($lang);
  const refs = [
    { name:'poly1', src:'/static/assets/poly1.webp', alt:'Poly Pizza – camera model', title:'Poly Pizza – Camera Model', source:'https://poly.pizza/', license:'CC BY 4.0' },
    { name:'poly2', src:'/static/assets/poly2.webp', alt:'Poly Pizza – robot terminal', title:'Poly Pizza – Robot Terminal Model', source:'https://poly.pizza/', license:'CC BY 4.0' },
    { name:'poly3', src:'/static/assets/poly3.webp', alt:'Poly Pizza – terminal UI', title:'Poly Pizza – Terminal UI', source:'https://poly.pizza/', license:'CC BY 4.0' },
    { name:'sketch1', src:'/static/assets/sketch1.webp', alt:'Sketchfab CCTV camera', title:'Sketchfab CCTV Camera', source:'https://sketchfab.com/3d-models/22ca80ef73034cb69597ef247816bbb3', license:'CC BY-NC 4.0 (publisher)' },
    { name:'sketch2', src:'/static/assets/sketch2.webp', alt:'Sketchfab laptop model', title:'Sketchfab Low‑Poly Laptop', source:'https://sketchfab.com/3d-models/e69d5eb37ffb4f188e4d3c84a5d79cdc', license:'CC BY-NC 4.0 (publisher)' },
    { name:'commons1', src:'/static/assets/commons1.webp', alt:'Wikimedia PDC server room', title:'Wikimedia PDC Server Room', source:'https://commons.wikimedia.org/wiki/File:PDC_server_room.jpg', license:'Public domain' },
    { name:'commons2', src:'/static/assets/commons2.webp', alt:'Wikimedia video surveillance installation', title:'Wikimedia Video Surveillance Installation', source:'https://commons.wikimedia.org/wiki/File:Video_Surveillance_Installation.jpg', license:'Public domain' },
    { name:'designmd', src:'/static/assets/designmd.webp', alt:'DesignMD glitch UI', title:'DesignMD – Glitch UI Dystopian Terminal', source:'https://designmd.app/library/glitch-ui-dystopian-terminal', license:'Content creator (check licence)' }
  ];
</script>

<svelte:head>
  <title>{pick(ui.refs, $lang)} | {pick(ui.fiction, $lang)} | Negara Api</title>
  <meta name="description" content={pick(ui.refsDesc, $lang)} />
</svelte:head>

<div class="refs-page">
  <header class="refs-header">
    <span class="badge">REFERENSI</span>
    <h1>{pick(ui.refs, $lang)}</h1>
    <p>{pick(ui.refsDesc, $lang)}</p>
  </header>

  <section class="refs-grid">
    {#each refs as ref}
      <figure class="ref-card">
        <img src="{base}{ref.src}" alt="{ref.alt}" loading="lazy" />
        <figcaption>
          <span class="ref-title">{ref.title}</span>
          <span class="ref-src">{ref.source}</span>
          <span class="ref-license">Licence: {ref.license}</span>
        </figcaption>
      </figure>
    {/each}
  </section>

  <footer class="refs-footer">
    <p>{pick(ui.conceptual, $lang)}</p>
  </footer>
</div>

<style>
  .refs-page { max-width: 1200px; margin: 0 auto; padding: 24px; font-family: var(--mono); }
  .refs-header { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
  .badge { background: #ff2d3f; color: #07090b; padding: 4px 10px; border-radius: 4px; font-size: 12px; letter-spacing: .1em; }
  h1 { margin: 0 0 8px; font-size: 28px; color: #e8eef2; }
  .refs-page p { color: #7b858e; max-width: 700px; }
  .refs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; margin-top: 24px; }
  .ref-card { background: #0d1114; border: 1px solid #2a3036; border-radius: 8px; overflow: hidden; }
  .ref-card img { width: 100%; height: 180px; object-fit: cover; display: block; }
  .ref-card figcaption { padding: 12px; }
  .ref-title { display: block; font-weight: 700; color: #ff2d3f; font-size: 14px; }
  .ref-src, .ref-license { display: block; color: #7b858e; font-size: 12px; margin-top: 4px; word-break: break-all; }
  .refs-footer { margin-top: 32px; color: #7b858e; font-size: 13px; }
  @media (max-width: 700px) { .refs-grid { grid-template-columns: 1fr; } }
</style>
