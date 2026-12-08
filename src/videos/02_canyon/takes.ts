import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'gap', why: 'low push-in while he inspects the rail', keys: [K(R.gap, 'mechanic', 'FS', -18, 6, 44, {push: 1.3})]},
  {name: 'rage', why: 'two-shot, then push into the angry boss', keys: [
    K(R.rage, ['mechanic', 'banker'], 'FS', 8, 4, 44, {push: 1.04}),
    K(R.rage + 0.55, 'banker', 'MCU', 12, -3, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.1})]},
  {name: 'heat', why: 'reveal down the line', keys: [K(R.heat, 'mechanic', 'MS', -14, 8, 46, {push: 1.08})]},
];
export const DISSOLVES = [R.heat];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
