import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_letter/vo_track.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
const box = new THREE.BoxGeometry(1, 1, 1);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let m = cache.get(c); if (!m) cache.set(c, m = new THREE.MeshToonMaterial({color: c})); return m; };
const B: React.FC<{c: string; p: V; s: V; r?: V}> = ({c, p, s, r}) => <mesh geometry={box} material={mat(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const Sign: React.FC<{text: string; p: V; w: number; h: number; bg?: string; fg?: string; r?: V}> = ({text, p, w, h, bg = '#b3261e', fg = '#fff4d6', r}) => {
  const map = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('|'); g.font = `bold ${Math.min(c.height / lines.length * 0.6, 880 / Math.max(...lines.map((l) => l.length)))}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, 256, c.height * (i + 0.5) / lines.length, 490));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [text, w, h, bg, fg]);
  return <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
const Room: React.FC<{wall: string; floor: string}> = ({wall, floor}) => (<>
  <B c={floor} p={[0, -0.1, 8]} s={[30, 0.2, 30]} />
  <B c={wall} p={[0, 4, 4.3]} s={[30, 8, 0.2]} />
  {Array.from({length: 15}, (_, i) => <B key={i} c="#3b241c" p={[-14 + i * 2, 0.005, 8]} s={[0.04, 0.01, 30]} />)}
</>);
const Shelves: React.FC<{full?: number}> = ({full = 1}) => (<>
  {[0.6, 1.3, 2.0].map((y, row) => <group key={y}><B c="#6b3b22" p={[0, y, 4.65]} s={[5, 0.07, 0.4]} />
    {Array.from({length: Math.round(17 * full)}, (_, i) => <B key={i} c={['#d94b2b', '#f2b234', '#2f8f7a', '#3d5fc4'][(i + row) % 4]} p={[-2.3 + i * 0.285, y + 0.2, 4.65]} s={[0.2, 0.32, 0.2]} />)}</group>)}
</>);
const Paper: React.FC<{p: V; r?: V; s?: number}> = ({p, r, s = 1}) => (<group position={p} rotation={r} scale={s}>
  <B c="#fff6dc" p={[0, 0, 0]} s={[0.34, 0.44, 0.015]} />
  {[0.13, 0.06, -0.01, -0.08].map((y) => <B key={y} c="#6a5a55" p={[0, y, 0.01]} s={[0.24, 0.014, 0.004]} />)}
</group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const {name, t} = shotAt(f);
  if (name === 'hook') return (<><Room wall="#c4552f" floor="#8a5638" /><Paper p={[0.75, 0.9, 7.4]} r={[0, -0.2, -0.15]} /><Sign text="NO REPLY" p={[0, 2.1, 4.45]} w={2.2} h={0.6} /></>);
  if (name === 'line') return (<><Room wall="#2f7f78" floor="#9a6a44" /><Shelves /><B c="#7a3f24" p={[-0.4, 0.45, 6.8]} s={[2.4, 0.9, 0.35]} /></>);
  if (name === 'plan') return (<><Room wall="#34508f" floor="#7a4a34" />
    {['BIG STORE', 'CHEAP RENT', 'PARKING', 'CASH ONLY'].map((w, i) => t > 0.4 + i * 0.12 && <Sign key={w} text={w} p={[i % 2 ? 0.8 : -0.8, 2.3 - Math.floor(i / 2) * 0.55, 4.45]} w={1.4} h={0.42} bg="#fff6dc" fg="#2b1a18" />)}
    <Paper p={[0.7, 0.85, 7.45]} r={[0, -0.2, 0.1]} /></>);
  if (name === 'mail') { const u = Math.min(1, Math.max(0, (t - 0.28) / 0.15)); return (<><Room wall="#d98a35" floor="#8a5638" />
    <B c="#3b241c" p={[0.8, 0.4, 7.2]} s={[0.1, 0.8, 0.1]} /><B c="#c0302a" p={[0.8, 0.98, 7.2]} s={[0.55, 0.42, 0.4]} /><Sign text="MAIL" p={[0.8, 0.98, 7.41]} w={0.42} h={0.2} />
    {u < 1 && <Paper p={[0.15 + 0.65 * u, 0.9 + 0.35 * Math.sin(Math.PI * u), 7.45]} r={[0, 0, -u * 1.5]} s={1 - 0.6 * u} />}
    <Sign text={t < 0.6 ? 'MONDAY' : t < 0.78 ? 'NEXT MONTH' : 'STILL NOTHING'} p={[-0.4, 2.1, 4.45]} w={1.8} h={0.55} bg="#fff6dc" fg="#8a1f1a" /></>); }
  if (name === 'quit') return (<><Room wall="#7b3f52" floor="#6f6660" /><Shelves full={Math.min(1, Math.max(0, (t - 0.4) / 0.25))} />
    {t > 0.65 && <Sign text="KING KULLEN" p={[0, 2.65, 4.7]} w={3} h={0.65} />}
    {t > 0.82 && <Sign text="PRICE|WRECKER" p={[1.2, 1.5, 4.9]} w={1.2} h={0.8} bg="#f2b234" fg="#2b1a18" />}</>);
  if (name === 'crowd') return (<><Room wall="#b3452c" floor="#a8744c" /><Shelves /><Sign text="KING KULLEN" p={[0, 2.65, 4.7]} w={3} h={0.65} /></>);
  return (<><Room wall="#26345f" floor="#5c3a2e" /><Sign text="HEAD OFFICE" p={[0, 2.3, 4.45]} w={2.2} h={0.55} bg="#2b1a18" />
    <B c="#6b3b22" p={[-0.7, 0.4, 6.9]} s={[1.1, 0.8, 0.6]} />
    {Array.from({length: 9}, (_, i) => <B key={i} c={i % 2 ? '#efe4c6' : '#fff6dc'} p={[-0.7 + (i % 3) * 0.03, 0.83 + i * 0.045 + (i > 0 && t > 0.7 ? 0.03 : 0), 6.9]} s={[0.5, 0.035, 0.4]} r={[0, (i % 4) * 0.12, 0]} />)}
    <Paper p={[-0.32, 0.84, 7.22]} r={[-0.6, 0, -0.2]} s={t > 0.7 ? 1.25 : 0.8} /></>);
};
export const SetAfter: React.FC<P> = () => null;
