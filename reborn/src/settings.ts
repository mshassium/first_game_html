import type { Level } from './core/ai';

export interface Settings { level: Level; sound: number; music: number }
const KEY = 'reborn.settings', GAME = 'reborn.game';
const read = (): Partial<Settings> => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };

export const settings: Settings = { level: 'normal', sound: 0.9, music: 0.8, ...read() };
export const saveSettings = () => localStorage.setItem(KEY, JSON.stringify(settings));

/** Незаконченная партия. */
export const savedGame = { get: () => localStorage.getItem(GAME), set: (s: string) => localStorage.setItem(GAME, s), clear: () => localStorage.removeItem(GAME) };
