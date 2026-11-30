<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import { topics, topicOrder } from '$lib/data/flows.js';
  import Nav from '$lib/components/Nav.svelte';
  import Scene3D from '$lib/components/Scene3D.svelte';
</script>

<svelte:head><title>Negara Api | Simulasi Fiktif</title></svelte:head>

<Nav current="" />

<main class="home">
  <section class="tile hero">
    <p class="fiction">{pick(ui.fiction, $lang)}</p>
    <h1>NEGARA API</h1>
    <p class="lead">{pick(ui.chooseTopic, $lang)}. {pick(ui.conceptual, $lang)}.</p>
  </section>
  <section class="tile scene"><Scene3D mode="peta" label={pick(ui.scene, $lang)} /></section>
  {#each topicOrder as key}
    <a class="tile topic" href={`${base}/${key}/${topics[key].steps[0].slug}/`}>
      <span>{topics[key].num}</span>
      <h2>{pick(topics[key].title, $lang)}</h2>
      <p>{pick(topics[key].subtitle, $lang)}</p>
      <strong>{pick(ui.start, $lang)}</strong>
    </a>
  {/each}
</main>

<style>
  .home { display: grid; grid-template-columns: repeat(12,minmax(0,1fr)); gap: 8px; padding: 8px; }
  .hero { grid-column: 1 / span 7; background: #1b1b1b; color: #f4f1ea; min-height: 42svh; }
  .scene { grid-column: 8 / span 5; padding: 0; min-height: 42svh; }
  .fiction { color: #ff8b9a; font-size: 13px; letter-spacing: .08em; }
  h1 { margin: 24px 0; font-size: clamp(72px, 12vw, 180px); font-weight: 300; line-height: .82; letter-spacing: -.05em; }
  .lead { font-size: 22px; max-width: 40ch; }
  .topic { grid-column: span 4; min-height: 210px; background: #e9e5dc; border: 1px solid #1b1b1b; text-decoration: none; color: #1b1b1b; display: flex; flex-direction: column; }
  .topic:hover { background: #f4f1ea; }
  .topic span { color: #b11226; font-size: 13px; }
  .topic h2 { margin: 18px 0 8px; font-size: 32px; font-weight: 400; }
  .topic p { margin: 0 0 18px; }
  .topic strong { margin-top: auto; font-size: 13px; color: #b11226; }
  @media (max-width: 900px) { .hero,.scene,.topic { grid-column: 1 / -1; } }
</style>
