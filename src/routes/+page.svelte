<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import { topics, topicOrder } from '$lib/data/flows.js';
  import Nav from '$lib/components/Nav.svelte';
  import Scene3D from '$lib/components/Scene3D.svelte';
</script>

<svelte:head><title>NEGARA API // SIMULASI FIKTIF</title></svelte:head>

<div class="warning-bar"><span>&#9888; {pick(ui.warning, $lang)}</span><span>{pick(ui.noOperational, $lang)}</span></div>
<Nav current="" />

<main class="home">
  <section class="tile hero">
    <p class="fiction">[ SYSTEM ALERT // {pick(ui.classification, $lang)}: {pick(ui.simulated, $lang)} ]</p>
    <h1>NEGARA<br />API</h1>
    <p class="lead">{pick(ui.chooseTopic, $lang)}. {pick(ui.conceptual, $lang)}.</p>
    <pre>root@negara-api:~$ ls /simulasi
{[...topicOrder].map(k=>topics[k].num+'  '+k).join('\n')}</pre>
  </section>
  <section class="tile scene"><Scene3D mode="peta" label={pick(ui.scene, $lang)} /></section>
  {#each topicOrder as key}
    <a class="tile module" href={`${base}/${key}/${topics[key].steps[0].slug}/`}>
      <div class="module-head"><span>MODUL {topics[key].num}</span><span>&#9654;</span></div>
      <h2>{pick(topics[key].title, $lang)}</h2>
      <p>{pick(topics[key].subtitle, $lang)}</p>
      <strong>{pick(ui.start, $lang)}</strong>
    </a>
  {/each}
</main>

<style>
  .warning-bar { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; background: #ff2d3f; color: #07090b; font-size: 11px; font-weight: 700; letter-spacing: .1em; }
  .home { display: grid; grid-template-columns: repeat(12,minmax(0,1fr)); gap: 8px; padding: 8px; }
  .hero { grid-column: 1 / span 7; background: #0d1114; border-left: 4px solid #ff2d3f; min-height: 52svh; }
  .scene { grid-column: 8 / span 5; padding: 0; min-height: 52svh; }
  .fiction { color: #ffb000; font-size: 11px; letter-spacing: .1em; }
  h1 { margin: 24px 0; font-size: clamp(72px, 12vw, 170px); font-weight: 300; line-height: .78; letter-spacing: -.06em; color: #e8eef2; }
  .lead { font-size: 18px; max-width: 44ch; color: #b7c0c8; }
  pre { margin-top: 24px; padding: 12px; background: #07090b; border: 1px solid #39ff88; color: #39ff88; font-size: 11px; overflow-x: auto; }
  .module { grid-column: span 4; min-height: 210px; background: #0d1114; border: 1px solid #2a3036; text-decoration: none; color: #e8eef2; display: flex; flex-direction: column; }
  .module:hover { border-color: #ff2d3f; }
  .module-head { display: flex; justify-content: space-between; color: #ff2d3f; font-size: 11px; letter-spacing: .1em; }
  .module h2 { margin: 18px 0 8px; font-size: 30px; color: #e8eef2; }
  .module p { color: #7b858e; font-size: 13px; }
  .module strong { margin-top: auto; font-size: 11px; color: #39ff88; }
  @media (max-width: 900px) { .hero,.scene,.module { grid-column: 1 / -1; } }
</style>
