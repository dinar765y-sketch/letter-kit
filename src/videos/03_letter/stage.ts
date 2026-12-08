import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type A = Parameters<typeof seq>[1];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = s.t, P: PersonP[] = [];
  const add = (who: PersonP['who'], p: V3, acts: A, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(lf, acts, 8), ...o});
  const at = (u: number) => Math.round(s.len * u);   // beat position inside the shot
  const go = (a: number, b: number, u0: number, u1: number) => a + (b - a) * Math.min(1, Math.max(0, (t - u0) / (u1 - u0)));
  if (s.name === 'hook') add('man', [0, 0, 7.4], [[0, 'slump', 'sad'], [at(0.55), 'eureka', 'grin']]);
  if (s.name === 'line') {
    add('baker', [-0.9, 0, 6.2], [[0, 'idle', 'neutral'], [at(0.35), 'think', 'tired'], [at(0.65), 'present', 'neutral']]);
    add('grandma', [0.5, 0, 7.5], [[0, 'point', 'neutral'], [at(0.4), 'cross', 'angry'], [at(0.75), 'slump', 'tired']]);
    add('youngman', [1.5, 0, 7.8], [[0, 'idle', 'neutral'], [at(0.5), 'tired', 'tired']]);
  }
  if (s.name === 'plan') add('man', [0, 0, 7.4], [[0, 'cross', 'angry'], [at(0.2), 'think', 'smirk'], [at(0.4), 'eureka', 'grin'], [at(0.55), 'present', 'happy'], [at(0.8), 'proud', 'proud']]);
  if (s.name === 'mail') add('man', [-0.4, 0, 7.4], [[0, 'present', 'happy'], [at(0.3), 'point', 'smug'], [at(0.55), 'cross', 'neutral'], [at(0.72), 'tired', 'tired'], [at(0.86), 'slump', 'sad']]);
  if (s.name === 'quit') add('man', [go(-1.6, 0, 0.1, 0.3), 0, 7.4], [[0, 'cross', 'angry'], [at(0.1), 'walk', 'neutral'], [at(0.32), 'think', 'smirk'], [at(0.5), 'present', 'happy'], [at(0.75), 'flex', 'grin']]);
  if (s.name === 'crowd') {
    add('woman', [go(-2.4, -0.8, 0, 0.5), 0, 7.2], [[0, 'walk', 'happy'], [at(0.5), 'cheer', 'grin']]);
    add('youngman', [go(2.6, 0.9, 0, 0.6), 0, 7.0], [[0, 'walk', 'happy'], [at(0.6), 'bounce', 'grin']]);
    add('man', [0, 0, 6.0], [[0, 'proud', 'proud'], [at(0.55), 'cheer', 'grin']]);
  }
  if (s.name === 'twist') add('banker', [0.5, 0, 7.0], [[0, 'think', 'neutral'], [at(0.4), 'shrug', 'surprised'], [at(0.72), 'bend', 'shock']]);
  autoGaze(P, []);
  return {people: P, carts: [], extra: ['outdoor'], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}
