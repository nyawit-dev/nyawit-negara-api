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
  const logs = $derived([
    `root@negara-api:~$ ${pick(ui.trace, $lang)} --topic=${topic.num} --step=${step.num}`,
    `> LOAD ${step.slug.toUpperCase()}`,
    `> ${pick(ui.classification, $lang)}: ${pick(ui.simulated, $lang)}`,
    `> ${pick(ui.noOperational, $lang)}`,
    `> STATUS: ${pick(ui.online, $lang)}`
  ]);
</script>

<svelte:head>
  <title>{pick(step.title, $lang)} | {pick(topic.title, $lang)} | Negara Api</title>
  <meta name="description" content={pick(step.narrative, $lang)} />
</svelte:head>

<div class="warning-bar">
  <span>&#9888; {pick(ui.warning, $lang)}</span>
  <span>{pick(ui.noOperational, $lang)}</span>
</div>

<Nav current={topic.num} />

<main class="flow">
  <section class="tile head">
    <div class="meta">
      <span>{pick(ui.topic, $lang)} {topic.num} / {pick(topic.title, $lang)}</span>
      <span>{pick(ui.part, $lang)} {step.num} / {String(topic.steps.length).padStart(2, '0')}</span>
    </div>
    <h1>{pick(step.title, $lang)}</h1>
    <p>{pick(topic.subtitle, $lang)}</p>
    <div class="threat"><span>{pick(ui.threat, $lang)}</span><b>SIMULATED / {String(60 + Number(step.num) * 7)}%</b></div>
  </section>

  <section class="tile terminal">
    <p class="term-head">{pick(ui.terminal, $lang)}</p>
    {#each logs as line}
      <p>&gt; {line.replace('root@negara-api:~$ ', '')}</p>
    {/each}
    <p class="cursor">_</p>
  </section>

  <section class="tile narrative">
    <h2>{pick(ui.why, $lang)}</h2>
    <p class="lead">{pick(step.narrative, $lang)}</p>
    <p class="concept">// {pick(ui.conceptual, $lang)}</p>
  </section>

  <section class="tile scene">
    <Scene3D mode={step.sceneMode} label={`${pick(ui.scene, $lang)}: ${pick(step.title, $lang)}`} />
  </section>

  <section class="tile tools">
    <h2>{pick(ui.tools, $lang)}</h2>
    {#each step.tools as tool, i}
      <div class="tool">
        <strong>[{String(i+1).padStart(2,'0')}] {pick(tool.name, $lang)}</strong>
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
    {#if prev}<a href={href(prev.slug)}>&lt; {pick(ui.previous, $lang)}</a>{:else}<span></span>{/if}
    {#if next}<a href={href(next.slug)}>{pick(ui.nextStep, $lang)} &gt;</a>{:else}<a href={`${base}/`}>{pick(ui.back, $lang)}</a>{/if}
  </nav>
</main>

<style>
  .warning-bar { display: flex; justify-content: space-between; gap: 10px; padding: 8px 12px; background: #ff2d3f; color: #07090b; font-size: 11px; font-weight: 700; letter-spacing: .1em; }
  .flow { display: grid; grid-template-columns: repeat(12, minmax(0,1fr)); gap: 8px; padding: 8px; }
  .tile { background: #0d1114; border: 1px solid #2a3036; border-radius: 0; padding: 20px; min-height: 120px; }
  .head { grid-column: 1 / -1; border-left: 4px solid #ff2d3f; }
  .meta { display: flex; justify-content: space-between; gap: 12px; font-size: 11px; letter-spacing: .1em; color: #7b858e; }
  h1 { margin: 20px 0 8px; font-size: clamp(52px, 9vw, 132px); font-weight: 300; line-height: .9; letter-spacing: -.04em; color: #e8eef2; }
  .head p { margin: 0; color: #7b858e; }
  .threat { margin-top: 20px; display: flex; gap: 14px; font-size: 11px; letter-spacing: .1em; }
  .threat span { color: #ff2d3f; }
  .threat b { color: #ffb000; }
  .terminal { grid-column: 1 / span 5; background: #07090b; border-color: #39ff88; }
  .term-head { margin: 0 0 12px; color: #39ff88; letter-spacing: .1em; font-size: 11px; }
  .terminal p { margin: 4px 0; font-size: 12px; color: #8fe9b6; overflow-wrap: anywhere; }
  .cursor { color: #ff2d3f !important; animation: blink 1s steps(2,end) infinite; }
  @keyframes blink { 50% { opacity: 0; } }
  .narrative { grid-column: 6 / span 7; }
  h2 { margin: 0 0 16px; font-size: 24px; font-weight: 400; color: #ff2d3f; }
  .lead { font-size: clamp(17px, 1.4vw, 22px); line-height: 1.5; color: #e8eef2; }
  .concept { margin-top: 20px; font-size: 11px; color: #ffb000; letter-spacing: .1em; }
  .scene { grid-column: 1 / span 8; padding: 0; min-height: 56svh; }
  .tools { grid-column: 9 / span 4; }
  .tool { padding: 14px 0; border-bottom: 1px solid #2a3036; }
  .tool:last-child { border-bottom: 0; }
  .tool strong { font-size: 14px; color: #ffb000; }
  .tool p { margin: 8px 0 0; font-size: 12px; color: #b7c0c8; }
  .tool p span { color: #ff2d3f; }
  .impact { grid-column: 9 / span 4; border-left: 4px solid #ff2d3f; }
  .respond { grid-column: 9 / span 4; border-left: 4px solid #39ff88; }
  .respond h2 { color: #39ff88; }
  ul { margin: 0; padding-left: 18px; font-size: 13px; }
  li { margin-bottom: 8px; }
  .pager { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 8px; }
  .pager a { display: inline-flex; align-items: center; min-height: 52px; padding: 0 24px; background: #ff2d3f; color: #07090b; text-decoration: none; font-weight: 700; font-size: 12px; }
  @media (max-width: 1000px) { .terminal,.narrative,.scene,.tools,.impact,.respond { grid-column: 1 / -1; } }
</style>
