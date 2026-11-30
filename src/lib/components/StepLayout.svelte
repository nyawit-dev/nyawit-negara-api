<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import Nav from '$lib/components/Nav.svelte';
  import Scene3D from '$lib/components/Scene3D.svelte';
  import DossierPanel from '$lib/components/DossierPanel.svelte';

  let { step, sceneMode } = $props();
  const sceneLabel = () => `${pick(ui.scene, $lang)}: ${pick(step.title, $lang)}`;
</script>

<svelte:head>
  <title>{pick(step.title, $lang)} | Negara Api</title>
  <meta name="description" content={pick(step.subtitle, $lang)} />
</svelte:head>

<Nav current={step.slug} />

<main class="board">
  <section class="tile name-tile">
    <p class="fiction">{pick(ui.fiction, $lang)}</p>
    <h1>{pick(step.title, $lang)}</h1>
    <p class="subtitle">{pick(step.subtitle, $lang)}</p>
  </section>

  <section class="tile number-tile">
    <strong>{step.num}</strong>
    <span>{String(step.points.length).padStart(2, '0')}</span>
  </section>

  <section class="tile scene-tile">
    <Scene3D mode={sceneMode ?? step.sceneMode} label={sceneLabel()} />
  </section>

  <section class="tile narrative-tile">
    <h2>{pick(step.title, $lang)}</h2>
    <p class="lead">{pick(step.narrative, $lang)}</p>
    <h3>{pick(ui.why, $lang)}</h3>
    <ul>
      {#each step.points as point}
        <li>{pick(point, $lang)}</li>
      {/each}
    </ul>
  </section>

  <DossierPanel stepKey={step.key ?? 'peta'} />

  {#each step.tiles as tile}
    <section class="tile fact-tile">
      <p>{pick(tile.k, $lang)}</p>
      <strong>{tile.v}</strong>
    </section>
  {/each}

  <section class="tile action-tile">
    <p>{pick(ui.what, $lang)}</p>
    <a href={`${base}${step.next}`}>{pick(ui.next, $lang)}</a>
  </section>

  <section class="tile marquee-tile" aria-hidden="true">
    <div class="marquee"><span>{pick(step.title, $lang)} · NEGARA API · {pick(step.subtitle, $lang)} · </span><span>{pick(step.title, $lang)} · NEGARA API · {pick(step.subtitle, $lang)} · </span></div>
  </section>
</main>

<style>
  .board { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; padding: 8px; }
  .tile { background: #e9e5dc; border-radius: 6px; padding: 20px; min-height: 120px; overflow: hidden; }
  .name-tile { grid-column: 1 / span 8; min-height: 220px; }
  .number-tile { grid-column: 9 / span 4; background: #b11226; color: #fff; display: flex; flex-direction: column; justify-content: space-between; }
  .number-tile strong { font-family: 'Stack Sans Headline', sans-serif; font-size: clamp(72px, 12vw, 150px); font-weight: 300; line-height: 0.85; letter-spacing: -0.04em; }
  .scene-tile { grid-column: 1 / span 7; padding: 0; min-height: 58svh; }
  .narrative-tile { grid-column: 8 / span 5; background: #1b1b1b; color: #f4f1ea; }
  .fact-tile { grid-column: span 4; background: #f4f1ea; border: 1px solid #1b1b1b; }
  .fact-tile p { margin: 0 0 20px; color: #6e6e6e; font-size: 13px; }
  .fact-tile strong { font-family: 'Stack Sans Headline', sans-serif; font-size: clamp(40px, 6vw, 72px); font-weight: 300; letter-spacing: -0.03em; }
  .action-tile { grid-column: 1 / span 8; background: #b11226; color: #fff; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .action-tile p { margin: 0; font-size: 20px; }
  .action-tile a { display: inline-flex; align-items: center; min-height: 48px; padding: 0 24px; background: #f4f1ea; color: #1b1b1b; text-decoration: none; }
  .marquee-tile { grid-column: 9 / span 4; background: #1b1b1b; color: #f4f1ea; padding: 0; display: flex; align-items: center; }
  .marquee { display: flex; white-space: nowrap; animation: slide 18s linear infinite; font-size: 14px; }
  .marquee span { padding-right: 12px; }
  @keyframes slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .fiction { margin: 0 0 24px; font-size: 13px; letter-spacing: 0.04em; color: #b11226; font-weight: 500; }
  h1 { margin: 0; font-family: 'Stack Sans Headline', sans-serif; font-size: clamp(56px, 10vw, 150px); font-weight: 300; line-height: 0.9; letter-spacing: -0.04em; }
  .subtitle { margin: 20px 0 0; font-size: 20px; max-width: 48ch; color: #1b1b1b; }
  h2 { margin: 0 0 16px; font-size: 26px; font-weight: 400; }
  h3 { margin: 28px 0 10px; font-size: 16px; color: #f4f1ea; }
  .lead { margin: 0; font-size: clamp(18px, 1.6vw, 24px); line-height: 1.4; }
  ul { margin: 0; padding-left: 20px; }
  li { margin-bottom: 8px; }
  @media (max-width: 900px) {
    .name-tile, .number-tile, .scene-tile, .narrative-tile, .action-tile, .marquee-tile { grid-column: 1 / -1; }
    .fact-tile { grid-column: span 6; }
  }
  @media (max-width: 560px) {
    .fact-tile { grid-column: 1 / -1; }
    .tile { padding: 16px; }
    .subtitle, .lead, .action-tile p { font-size: 16px; }
  }
  @media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
</style>
