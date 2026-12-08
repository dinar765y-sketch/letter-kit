type Box = [number, number, number, number, number, number, string]; // x0,x1,y0,y1,z0,z1,name
export const SOLIDS: Box[] = [[5.2, 11, 0, 14, -110, 30, 'rock wall'], [-1, 1, 0, 3, -32, -28, 'train']];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
