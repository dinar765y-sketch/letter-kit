import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Canyon, Puffs, Train} from '../../engine/kits/desert/canyon';
import {SHOT_START} from './timeline';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => (<>
  <Canyon heat={Math.min(1, Math.max(0, (f - SHOT_START.heat) / 40))} />
  <Train f={f} z={-30} />
</>);
export const SetAfter: React.FC<P> = ({f, st}) => (<>
  {st.people.filter((p) => p.hot).map((p, i) => [-0.38, 0.38].map((dx) => <Puffs key={`${i}${dx}`} f={f} at={[p.p[0] + dx, 1.25, p.p[2]]} size={0.07} rise={0.35} />))}
</>);
