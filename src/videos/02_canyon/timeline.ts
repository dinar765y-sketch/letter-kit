// ESTIMATED word timings (no voice yet): 14 words, 4.17 s, 3.62 words/s. Made by estimate_timeline.py.
// With a real voice: python3 src/engine/tools/timeline.py script.txt words.json <voice.wav> timeline.ts
export const FPS = 30;
export const WORDS: [string, number, number][] = [["He", 0.15, 0.314], ["left", 0.314, 0.478], ["a", 0.478, 0.642], ["gap", 0.642, 0.806], ["between", 0.806, 1.134], ["every", 1.134, 1.625], ["rail.", 1.625, 1.789], ["His", 2.089, 2.253], ["boss", 2.253, 2.417], ["was", 2.417, 2.581], ["furious.", 2.581, 2.909], ["Then", 3.209, 3.373], ["summer", 3.373, 3.701], ["came.", 3.701, 3.865]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 6], [7, 9], [10, 10], [11, 13]];
export const SHOT_START: Record<string, number> = {"gap": 0, "rage": 63, "heat": 96};
export const SHOT_REAL: Record<string, number> = {"gap": 0, "rage": 2.089, "heat": 3.209};
export const WORDS_REAL = WORDS;
export const END_REAL = 4.17;
export const VOICE_END = 4.17;
export const OLD_TOTAL = Math.ceil(VOICE_END * 30);
export const WARP: [number, number][] = [[0, 0], [4.17, 4.17]];
export const warp = (t: number) => t;
