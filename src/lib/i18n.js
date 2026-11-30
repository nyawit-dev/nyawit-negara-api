import { writable } from 'svelte/store';

export const lang = writable('id');

export const pick = (obj, code) => obj?.[code] ?? obj?.id ?? '';

export const ui = {
  fiction: { id: 'SIMULASI / FIKTIF', en: 'SIMULATION / FICTION' },
  language: { id: 'Bahasa', en: 'Language' },
  next: { id: 'Lanjut', en: 'Continue' },
  back: { id: 'Kembali', en: 'Back' },
  reset: { id: 'Reset tampilan', en: 'Reset view' },
  scene: { id: 'Adegan 3D', en: '3D scene' },
  drag: { id: 'Geser untuk memutar, scroll untuk zoom', en: 'Drag to rotate, scroll to zoom' },
  why: { id: 'Mengapa ini penting', en: 'Why this matters' },
  what: { id: 'Apa yang bisa kamu lakukan', en: 'What you can do' },
  explore: { id: 'Jelajahi simulasi', en: 'Explore the simulation' }
};
