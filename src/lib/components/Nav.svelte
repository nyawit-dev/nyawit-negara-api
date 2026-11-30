<script>
  import { base } from '$app/paths';
  import { lang, pick, ui } from '$lib/i18n.js';
  import { steps, order } from '$lib/data/steps.js';

  let { current = '' } = $props();
</script>

<header class="topbar">
  <a class="wordmark" href={`${base}/`}>NEGARA API</a>
  <nav aria-label="Navigasi">
    {#each order as key}
      <a href={`${base}${steps[key].slug}`} aria-current={current === steps[key].slug ? 'page' : undefined}>
        {steps[key].num}
      </a>
    {/each}
  </nav>
  <div class="lang">
    <span>{pick(ui.language, $lang)}</span>
    <button type="button" class:active={$lang === 'id'} onclick={() => lang.set('id')}>ID</button>
    <button type="button" class:active={$lang === 'en'} onclick={() => lang.set('en')}>EN</button>
  </div>
</header>

<style>
  .topbar { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; padding: 10px 12px; border-bottom: 1px solid #1b1b1b; }
  .wordmark { font-family: 'Stack Sans Headline', sans-serif; font-size: 22px; font-weight: 300; letter-spacing: -0.02em; color: #1b1b1b; text-decoration: none; }
  nav { display: flex; gap: 6px; }
  nav a { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; color: #1b1b1b; text-decoration: none; font-size: 14px; }
  nav a[aria-current='page'] { background: #1b1b1b; color: #f4f1ea; }
  .lang { display: flex; justify-content: flex-end; align-items: center; gap: 6px; font-size: 13px; }
  .lang span { color: #6e6e6e; }
  button { min-height: 36px; min-width: 42px; border: 1px solid #1b1b1b; background: #f4f1ea; color: #1b1b1b; cursor: pointer; font: inherit; font-size: 13px; }
  button.active { background: #b11226; color: #fff; border-color: #b11226; }
  @media (max-width: 700px) {
    .topbar { grid-template-columns: 1fr auto; }
    nav { grid-column: 1 / -1; justify-content: space-between; }
    .lang span { display: none; }
  }
</style>
