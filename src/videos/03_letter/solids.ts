type Box = [number, number, number, number, number, number, string]; // x0,x1,y0,y1,z0,z1,name
export const SOLIDS: Box[] = [[-15, 15, 0, 8, 4.2, 4.4, 'back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
