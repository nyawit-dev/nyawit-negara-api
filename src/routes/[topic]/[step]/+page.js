import { error } from '@sveltejs/kit';
import { topics, topicOrder } from '$lib/data/flows.js';

export const prerender = true;

export function entries() {
  const out = [];
  for (const key of topicOrder) {
    for (const step of topics[key].steps) out.push({ topic: key, step: step.slug });
  }
  return out;
}

export function load({ params }) {
  const topic = topics[params.topic];
  const step = topic?.steps.find((s) => s.slug === params.step);
  if (!topic || !step) throw error(404, 'Not found');
  return { topic, step, topicOrder };
}
