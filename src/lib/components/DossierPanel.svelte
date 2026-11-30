<script>
  import { lang, pick, ui } from '$lib/i18n.js';
  import { records } from '$lib/data/records.js';

  let { stepKey = 'peta' } = $props();
  let tab = $state('record');
  const rows = $derived(records[stepKey] ?? records.peta);
  const tabs = [
    { id: 'record', label: ui.record },
    { id: 'analysis', label: ui.analysis },
    { id: 'narrative', label: ui.narrative }
  ];
</script>

<section class="tile dossier">
  <header>
    <div>
      <p class="eyebrow">{pick(ui.dossier, $lang)}</p>
      <h2>{pick(ui.classification, $lang)}: {pick(ui.simulated, $lang)}</h2>
    </div>
    <div class="stamp">SIMULASI</div>
  </header>

  <div class="tabs" role="tablist" aria-label={pick(ui.dossier, $lang)}>
    {#each tabs as t}
      <button type="button" role="tab" aria-selected={tab === t.id} class:active={tab === t.id} onclick={() => tab = t.id}>
        {pick(t.label, $lang)}
      </button>
    {/each}
  </div>

  <div class="grid" role="tabpanel">
    <div class="head">
      <span>ID</span><span>{pick(ui.time, $lang)}</span><span>{pick(ui.node, $lang)}</span>
      <span>{pick(ui.device, $lang)}</span><span>{pick(ui.signal, $lang)}</span><span>{pick(ui.confidence, $lang)}</span>
    </div>
    {#each rows as row}
      <div class="row">
        <span>{row.id}</span><span>{row.time}</span><span>{row.node}</span>
        <span>{row.device}</span><span>{row.signal}</span><span>{row.confidence}</span>
        <p class="wide">
          {#if tab === 'record'}{pick(ui.note, $lang)}: {row.record.source}
          {:else if tab === 'analysis'}{row.analysis}
          {:else}{row.narrative}{/if}
        </p>
      </div>
    {/each}
  </div>

  <footer>
    <span>{pick(ui.status, $lang)}: {pick(ui.simulated, $lang)}</span>
    <span>{pick(ui.fictionalDataset, $lang)}</span>
  </footer>
</section>

<style>
  .dossier { grid-column: 1 / -1; background: #f4f1ea; border: 1px solid #1b1b1b; padding: 0; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 20px; border-bottom: 1px solid #1b1b1b; }
  .eyebrow { margin: 0 0 6px; font-size: 12px; color: #6e6e6e; letter-spacing: .08em; }
  h2 { margin: 0; font-size: 22px; font-weight: 400; }
  .stamp { border: 2px solid #b11226; color: #b11226; padding: 8px 12px; font-size: 13px; transform: rotate(-4deg); }
  .tabs { display: flex; gap: 0; border-bottom: 1px solid #1b1b1b; }
  button { flex: 1; min-height: 44px; background: #e9e5dc; border: 0; border-right: 1px solid #1b1b1b; color: #1b1b1b; font: inherit; font-size: 13px; cursor: pointer; }
  button:last-child { border-right: 0; }
  button.active { background: #1b1b1b; color: #f4f1ea; }
  .grid { overflow-x: auto; }
  .head, .row { display: grid; grid-template-columns: repeat(6, minmax(110px, 1fr)); min-width: 760px; gap: 0; }
  .head { background: #1b1b1b; color: #f4f1ea; font-size: 12px; }
  .head span, .row > span { padding: 10px 12px; border-right: 1px solid rgba(27,27,27,.16); }
  .row { border-bottom: 1px solid rgba(27,27,27,.25); font-size: 13px; }
  .row:nth-child(even) { background: #e9e5dc; }
  .wide { grid-column: 1 / -1; margin: 0; padding: 10px 12px; color: #6e6e6e; }
  footer { display: flex; justify-content: space-between; padding: 12px 20px; background: #1b1b1b; color: #f4f1ea; font-size: 12px; }
  @media (max-width: 700px) { h2 { font-size: 17px; } .stamp { font-size: 11px; } }
</style>
