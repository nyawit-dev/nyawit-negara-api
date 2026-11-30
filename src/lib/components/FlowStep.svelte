<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import Nav from '$lib/components/Nav.svelte';
  import Scene3D from '$lib/components/Scene3D.svelte';

  let { topic, step } = $props();
  const index = topic.steps.findIndex((s) => s.slug === step.slug);
  const prev = index > 0 ? topic.steps[index - 1] : null;
  const next = index < topic.steps.length - 1 ? topic.steps[index + 1] : null;
  const keyByNum = { '01': 'penyadapan', '02': 'pengalihan', '03': 'opini', '04': 'buzzer', '05': 'shadowban' };
  const key = keyByNum[topic.num];
  const href = (s) => `${base}/${key}/${s}/`;
</script>

<svelte:head>
  <title>{pick(step.title, $lang)} | {pick(topic.title, $lang)} | Negara Api</title>
  <meta name="description" content={pick(step.narrative, $lang)} />
</svelte:head>

<Nav current={topic.num} />

<main class="flow">
  <section class="tile head">
    <div class="meta">
      <span>{pick(ui.topic, $lang)} {topic.num} / {pick(topic.title, $lang)}</span>
      <span>{pick(ui.part, $lang)} {step.num} / {String(topic.steps.length).padStart(2, '0')}</span>
    </div>
    <h1>{pick(step.title, $lang)}</h1>
    <p>{pick(topic.subtitle, $lang)}</p>
  </section>

  <section class="tile narrative">
    <p class="fiction">{pick(ui.fiction, $lang)}</p>
    <h2>{pick(ui.why, $lang)}</h2>
    <p class="lead">{pick(step.narrative, $lang)}</p>
    <p class="concept">{pick(ui.conceptual, $lang)}</p>
  </section>

  <section class="tile scene">
    <Scene3D mode={step.sceneMode} label={`${pick(ui.scene, $lang)}: ${pick(step.title, $lang)}`} />
  </section>

  <section class="tile tools">
    <h2>{pick(ui.tools, $lang)}</h2>
    {#each step.tools as tool}
      <div class="tool">
        <strong>{pick(tool.name, $lang)}</strong>
        <p><span>{pick(ui.how, $lang)}:</span> {pick(tool.how, $lang)}</p>
      </div>
    {/each}
  </section>

  <section class="tile impact">
    <h2>{pick(ui.impact, $lang)}</h2>
    <ul>{#each step.impact as item}<li>{pick(item, $lang)}</li>{/each}</ul>
  </section>

  <section class="tile respond">
    <h2>{pick(ui.respond, $lang)}</h2>
    <ul>{#each step.mitigation as item}<li>{pick(item, $lang)}</li>{/each}</ul>
  </section>

  <nav class="pager" aria-label="Simulasi">
    {#if prev}
      <a href={href(prev.slug)}>{pick(ui.previous, $lang)}</a>
    {:else}
      <span></span>
    {/if}
    {#if next}
      <a href={href(next.slug)}>{pick(ui.nextStep, $lang)}</a>
    {:else}
      <a href={`${base}/`}>{pick(ui.back, $lang)}</a>
    {/if}
  </nav>
</main>

<style>
  .flow { display: grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 8px; padding: 8px; }
  .tile { background: #e9e5dc; border-radius: 6px; padding: 20px; min-height: 120px; }
  .head { grid-column: 1 / -1; background: #1b1b1b; color: #f4f1ea; }
  .meta { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; letter-spacing: .08em; color: #d9d3c7; }
  h1 { margin: 18px 0 8px; font-size: clamp(52px, 9vw, 132px); font-weight: 300; line-height: .9; letter-spacing: -.04em; }
  .head p { margin: 0; color: #d9d3c7; }
  .narrative { grid-column: 1 / span 7; }
  .scene { grid-column: 8 / span 5; padding: 0; min-height: 52svh; }
  .fiction { margin: 0 0 16px; color: #b11226; font-size: 13px; letter-spacing: .06em; }
  h2 { margin: 0 0 16px; font-size: 25px; font-weight: 400; }
  .lead { font-size: clamp(18px, 1.5vw, 23px); line-height: 1.45; }
  .concept { margin-top: 20px; font-size: 12px; color: #6e0c1b; letter-spacing: .06em; }
  .tools { grid-column: 1 / span 7; }
  .tool { padding: 14px 0; border-bottom: 1px solid rgba(27,27,27,.25); }
  .tool:last-child { border-bottom: 0; }
  .tool strong { font-size: 18px; }
  .tool p { margin: 6px 0 0; }
  .tool p span { color: #b11226; }
  .impact { grid-column: 8 / span 5; background: #b11226; color: #fff; }
  .respond { grid-column: 8 / span 5; background: #1b1b1b; color: #f4f1ea; }
  ul { margin: 0; padding-left: 20px; }
  li { margin-bottom: 8px; }
  .pager { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 8px; }
  .pager a { display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; background: #f4f1ea; color: #1b1b1b; text-decoration: none; }
  @media (max-width: 900px) { .narrative,.scene,.tools,.impact,.respond { grid-column: 1 / -1; } }
</style>
