import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
export const PROPS: Props = {};
const mid = (a: number, b: number, u: number) => a + (b - a) * u;
export const TAKES: Take[] = [
  {name: 'hook', keys: [K(0, 'man', 'MS', -14, -4, 44, {push: 1.14})]},
  {name: 'line', keys: [K(R.line, ['baker', 'grandma', 'youngman'], 'FS', 22, 6, 44, {push: 1.08}),
    K(mid(R.line, R.plan, 0.55), 'grandma', 'MS', 10, 2, 42, {move: 'dolly', lead: 0.3, dur: 0.8, push: 1.08})]},
  {name: 'plan', keys: [K(R.plan, 'man', 'FS', 16, -3, 46, {push: 1.04}),
    K(mid(R.plan, R.mail, 0.5), 'man', 'MS', -18, 4, 44, {move: 'arc', lead: 0.4, dur: 1.1, push: 1.1})]},
  {name: 'mail', keys: [K(R.mail, 'man', 'FS', -22, 5, 44, {push: 1.1}),
    K(mid(R.mail, R.quit, 0.65), 'man', 'MCU', -6, 8, 40, {move: 'dolly', lead: 0.3, dur: 1, push: 1.12})]},
  {name: 'quit', keys: [K(R.quit, 'man', 'FS', 6, -5, 48, {push: 1.04}),
    K(mid(R.quit, R.crowd, 0.55), 'man', 'MS', 18, -6, 44, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.1})]},
  {name: 'crowd', keys: [K(R.crowd, ['woman', 'youngman', 'man'], 'WS', 0, 10, 46, {push: 1.16})]},
  {name: 'twist', keys: [K(R.twist, 'banker', 'MS', 12, 6, 44, {push: 1.08}),
    K(mid(R.twist, END_REAL, 0.68), 'banker', 'FS', -10, 24, 44, {move: 'arc', lead: 0.3, dur: 1.2, push: 1.15})]},
];
export const DISSOLVES = [R.line, R.plan, R.mail, R.quit, R.crowd, R.twist];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
