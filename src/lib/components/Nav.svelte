<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import { topics, topicOrder } from '$lib/data/flows.js';

  let { current = '' } = $props();
</script>

<header class="topbar">
  <a class="wordmark" href={`${base}/`}>[ NEGARA_API ]</a>
  <nav aria-label="Navigasi">
    {#each topicOrder as key}
      <a href={`${base}/${key}/${topics[key].steps[0].slug}/`} aria-current={current === topics[key].num ? 'page' : undefined}>
        {topics[key].num}
      </a>
    {/each}
    <a href={`${base}/refs/`} class="refs-link" aria-label="Referensi">{pick(ui.refs, $lang)}</a>
  </nav>
  <div class="lang">
    <button type="button" class:active={$lang === 'id'} onclick={() => lang.set('id')}>ID</button>
    <button type="button" class:active={$lang === 'en'} onclick={() => lang.set('en')}>EN</button>
  </div>
</header>

<style>
  .topbar { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; padding: 10px 12px; background: #07090b; border-bottom: 1px solid #ff2d3f; }
  .wordmark { font-family: var(--mono); font-size: 14px; font-weight: 700; color: #ff2d3f; text-decoration: none; letter-spacing: .08em; }
  nav { display: flex; gap: 6px; }
  nav a { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; color: #7b858e; text-decoration: none; font-size: 12px; }
  nav a[aria-current='page'] { background: #ff2d3f; color: #07090b; }
  .lang { display: flex; justify-content: flex-end; gap: 6px; }
  button { min-height: 36px; min-width: 42px; border: 1px solid #39ff88; background: transparent; color: #39ff88; cursor: pointer; font: inherit; font-size: 11px; }
  button.active { background: #39ff88; color: #07090b; }
  @media (max-width: 700px) { .topbar { grid-template-columns: 1fr auto; } nav { grid-column: 1 / -1; justify-content: space-between; } }
</style>
