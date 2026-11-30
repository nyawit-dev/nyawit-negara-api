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
  explore: { id: 'Jelajahi simulasi', en: 'Explore the simulation' },
  archive: { id: 'Arsip Berkas', en: 'Case Archive' },
  dossier: { id: 'Berkas simulasi', en: 'Simulation dossier' },
  classification: { id: 'KLASIFIKASI', en: 'CLASSIFICATION' },
  record: { id: 'REKAMAN', en: 'RECORD' },
  analysis: { id: 'ANALISIS', en: 'ANALYSIS' },
  narrative: { id: 'NARASI', en: 'NARRATIVE' },
  time: { id: 'WAKTU', en: 'TIME' },
  node: { id: 'SIMpul', en: 'NODE' },
  device: { id: 'PERANGKAT', en: 'DEVICE' },
  signal: { id: 'SINYAL', en: 'SIGNAL' },
  confidence: { id: 'KEYAKINAN', en: 'CONFIDENCE' },
  note: { id: 'CATATAN', en: 'NOTE' },
  status: { id: 'STATUS', en: 'STATUS' },
  simulated: { id: 'SIMULATED', en: 'SIMULATED' },
  fictionalDataset: { id: 'DATASET FIKTIF', en: 'FICTIONAL DATASET' },
  scanning: { id: 'MEMINDAI', en: 'SCANNING' },
  topic: { id: 'TOPIK', en: 'TOPIC' },
  part: { id: 'BAGIAN', en: 'PART' },
  tools: { id: 'ALAT DAN CARA KERJA', en: 'TOOLS AND HOW THEY WORK' },
  how: { id: 'CARA KERJA', en: 'HOW IT WORKS' },
  impact: { id: 'DAMPAK', en: 'IMPACT' },
  respond: { id: 'CARA MENGATASI', en: 'HOW TO RESPOND' },
  previous: { id: 'Sebelumnya', en: 'Previous' },
  nextStep: { id: 'Berikutnya', en: 'Next' },
  conceptual: { id: 'KONSEP, BUKAN PANDUAN', en: 'CONCEPT, NOT A GUIDE' },
  chooseTopic: { id: 'Pilih topik simulasi', en: 'Choose a simulation topic' },
  start: { id: 'Mulai dari bagian pertama', en: 'Start at the first part' }
};
