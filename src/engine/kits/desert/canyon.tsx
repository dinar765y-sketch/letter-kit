// Desert canyon + railroad kit. Track runs along z (x = 0), rock wall on +x, deep gorge on -x. Floor y = 0.
import React, {useMemo} from 'react';
import * as THREE from 'three';

const rnd = (n: number) => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const box = new THREE.BoxGeometry(1, 1, 1), ball = new THREE.IcosahedronGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 18);
const toon = (color: string) => new THREE.MeshToonMaterial({color});

function useCanyonMats() {
  return useMemo(() => {
    const strata = tex(512, 512, (g) => {
      const cols = ['#a8321f', '#d4502a', '#f08a2c', '#8c2a2a', '#c43d24', '#f2a83a'];
      let y = 0, i = 0; while (y < 512) { const h = 8 + rnd(i) * 46; g.fillStyle = cols[Math.floor(rnd(i + 40) * cols.length)]; g.fillRect(0, y, 512, h + 1); y += h; i++; }
      g.strokeStyle = 'rgba(70,10,20,.35)'; for (let k = 0; k < 90; k++) { const x = rnd(k + 7) * 512; g.lineWidth = 1 + rnd(k) * 4; g.beginPath(); g.moveTo(x, rnd(k + 3) * 512); g.lineTo(x + rnd(k + 5) * 20 - 10, rnd(k + 3) * 512 + 90); g.stroke(); }
    });
    strata.wrapS = THREE.RepeatWrapping; strata.repeat.set(3, 1);
    const gravel = tex(256, 256, (g) => { g.fillStyle = '#a97457'; g.fillRect(0, 0, 256, 256);
      const cols = ['#c9a08a', '#8a5a48', '#b4684a', '#d8c0ac', '#6e4a42']; for (let k = 0; k < 700; k++) { g.fillStyle = cols[k % 5]; g.beginPath(); g.ellipse(rnd(k) * 256, rnd(k + 900) * 256, 3 + rnd(k + 5) * 6, 2 + rnd(k + 6) * 4, rnd(k) * 3, 0, 7); g.fill(); } });
    gravel.wrapS = gravel.wrapT = THREE.RepeatWrapping; gravel.repeat.set(3, 60);
    const sky = tex(1024, 512, (g) => { const v = g.createLinearGradient(0, 0, 0, 280); v.addColorStop(0, '#1f55b8'); v.addColorStop(0.65, '#5b9be0'); v.addColorStop(1, '#dfeaf5'); g.fillStyle = v; g.fillRect(0, 0, 1024, 512);
      for (let c = 0; c < 26; c++) { const x = rnd(c) * 1024, y = 90 + rnd(c + 50) * 140; for (let k = 0; k < 14; k++) { const r = g.createRadialGradient(0, 0, 0, 0, 0, 26); r.addColorStop(0, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)');
        g.save(); g.translate(x + (rnd(c * 20 + k) - 0.5) * 120, y + (rnd(c * 31 + k) - 0.5) * 22); g.scale(1.6, 0.6); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.restore(); } } });
    return {
      sky: new THREE.MeshBasicMaterial({map: sky, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false}),
      rock: new THREE.MeshToonMaterial({map: strata}), gravel: new THREE.MeshToonMaterial({map: gravel}),
      sand: toon('#d9762e'), water: toon('#1d2f8f'), rail: new THREE.MeshStandardMaterial({color: '#b9aaa6', metalness: 0.6, roughness: 0.35}),
      wood: toon('#5a3527'), iron: toon('#2b2530'), red: toon('#b2391f'), gold: toon('#f2b234'),
      lamp: new THREE.MeshBasicMaterial({color: '#fff1b0', toneMapped: false}),
    };
  }, []);
}
type M = ReturnType<typeof useCanyonMats>;
const B: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]; cast?: boolean}> = ({m, p, s, r, cast = true}) =>
  <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow />;

/** heat 0..1 makes the rails glow from steel to pink-orange */
export const Canyon: React.FC<{heat?: number}> = ({heat = 0}) => {
  const m = useCanyonMats();
  m.rail.emissive.set('#ff3d7a'); m.rail.emissiveIntensity = heat * 1.4;
  return (<>
    <mesh material={m.sky} renderOrder={-10}><sphereGeometry args={[220, 32, 24]} /></mesh>
    <B m={m.sand} p={[0, -0.7, -40]} s={[11, 1, 160]} cast={false} />
    <B m={m.gravel} p={[0, -0.17, -40]} s={[2.8, 0.1, 160]} cast={false} />
    {Array.from({length: 110}, (_, i) => <B key={'t' + i} m={m.wood} p={[0, -0.075, 22 - i * 0.62]} s={[2.1, 0.09, 0.24]} />)}
    {[-0.75, 0.75].map((x) => <B key={x} m={m.rail} p={[x, 0.01, -40]} s={[0.09, 0.08, 160]} />)}
    {/* rock wall: overlapping slabs so the silhouette is not flat */}
    {Array.from({length: 26}, (_, i) => <B key={'w' + i} m={m.rock} p={[7.4 + rnd(i) * 1.6, 6, 26 - i * 5.2]} s={[3.4, 13 + rnd(i + 8) * 7, 6]} r={[0, (rnd(i + 3) - 0.5) * 0.5, 0.06]} />)}
    {/* gorge: water far below and the opposite rim */}
    <B m={m.water} p={[-60, -34, -40]} s={[110, 1, 240]} cast={false} />
    {Array.from({length: 16}, (_, i) => <B key={'o' + i} m={m.rock} p={[-62 - rnd(i) * 10, -16, 50 - i * 13]} s={[8, 36 + rnd(i + 2) * 10, 14]} cast={false} />)}
    {Array.from({length: 150}, (_, i) => <mesh key={'r' + i} geometry={ball} material={i % 2 ? m.sand : m.wood} position={[(rnd(i) < 0.5 ? -1 : 1) * (1.6 + rnd(i + 1) * 3), -0.17, 18 - rnd(i + 2) * 60]} scale={0.04 + rnd(i + 3) * 0.12} receiveShadow />)}
  </>);
};

/** steam / smoke puffs rising from a point; deterministic in the frame number */
export const Puffs: React.FC<{f: number; at: [number, number, number]; color?: string; size?: number; rise?: number; n?: number}> = ({f, at, color = '#ffffff', size = 0.1, rise = 0.5, n = 6}) => {
  const mats = useMemo(() => Array.from({length: n}, () => new THREE.MeshBasicMaterial({color, transparent: true, depthWrite: false})), [color, n]);
  return (<>{mats.map((m, i) => { const u = ((f / 24 + i / n) % 1); m.opacity = 0.9 * (1 - u);
    return <mesh key={i} geometry={ball} material={m} position={[at[0] + (rnd(i) - 0.5) * size * 3 * u, at[1] + u * rise, at[2]]} scale={size * (0.5 + u)} />; })}</>);
};

export const Train: React.FC<{f: number; z: number}> = ({f, z}) => {
  const m = useCanyonMats();
  return (<group position={[0, 0, z]}>
    <B m={m.red} p={[0, 0.55, 0]} s={[1.9, 0.3, 4]} />
    <mesh geometry={cyl} material={m.iron} position={[0, 1.35, 0.5]} rotation={[Math.PI / 2, 0, 0]} scale={[0.7, 2.8, 0.7]} castShadow />
    <B m={m.red} p={[0, 1.7, -1.4]} s={[1.8, 2.0, 1.4]} />
    <mesh geometry={cyl} material={m.iron} position={[0, 2.35, 1.5]} scale={[0.22, 0.8, 0.22]} castShadow />
    <mesh geometry={ball} material={m.lamp} position={[0, 1.95, 1.9]} scale={0.2} />
    <B m={m.gold} p={[0, 0.45, 2.2]} s={[1.8, 0.35, 0.35]} />
    {[-0.9, 0.9].map((x) => [-1.4, -0.2, 1.1].map((w) => <mesh key={`${x}${w}`} geometry={cyl} material={m.iron} position={[x, 0.45, w]} rotation={[0, 0, Math.PI / 2]} scale={[0.45, 0.14, 0.45]} castShadow />))}
    <Puffs f={f} at={[0, 2.9, 1.5]} color="#4a3a3a" size={0.55} rise={4} n={10} />
  </group>);
};
