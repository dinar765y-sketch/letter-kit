import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const worker: V3 = [-0.5, 0, 7.4], boss: V3 = [0.6, 0, 7.2];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  if (s.name === 'gap') P.push({who: 'mechanic', p: worker, ...seq(lf, [[0, 'bend', 'neutral'], [38, 'present', 'proud']], 8)});
  if (s.name === 'rage') {
    P.push({who: 'mechanic', p: worker, act: 'idle', expr: 'worried'});
    P.push({who: 'banker', p: boss, ...seq(lf, [[0, 'point', 'angry'], [14, 'fume', 'rage']]), hot: lf >= 14});
  }
  if (s.name === 'heat') P.push({who: 'mechanic', p: worker, ...seq(lf, [[0, 'think', 'smirk'], [22, 'proud', 'smug']])});
  autoGaze(P, []);
  return {people: P, carts: [], extra: ['outdoor'], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}
