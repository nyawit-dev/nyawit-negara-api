<script>
  import FlowStep from '$lib/components/FlowStep.svelte';

  let { data } = $props();
</script>

<FlowStep topic={data.topic} step={data.step} topicOrder={data.topicOrder} />
