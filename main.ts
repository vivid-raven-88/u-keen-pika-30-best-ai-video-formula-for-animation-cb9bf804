// Entry: repeatable AI-video formula locking character, sound and quality.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `LOCK: Milo=small orange tabby, big green eyes, blue knitted scarf. Sheet (front/side/expressions): Midjourney/Nano Banana, seed 481516, --cref sheet --cw 100; reuse all 3 every scene.
TEMPLATE: [LOCK], [action], [setting], Pixar-style 3D, soft warm light, gentle rain. NEG: extra limbs, morphing face, scarf recolor, text.
TOOLS+SET: Kling/Runway image-to-video 1080x1920 9:16, 24fps, 5s/scene, motion .35, CFG 7, seed 481516, first-frame=prev last frame, end-frame=next still; CapCut, warm LUT, -14 LUFS.
SOUND: Milo=one cloned warm meow (ElevenLabs fixed voice ID, stability .7); rain -24dB, soft piano 4-note motif, chime on glow, duck music -6dB under meow.
S1: [LOCK] walks alone, gentle rain, unlit paper lantern by puddle, slow push-in.
S2: [LOCK] touches lantern; warm gold glow, rain becomes sparkles, eyes widen.
S3: [LOCK] shares light with friends under one big umbrella, cozy wide, slow pull-back.
QC: freeze-frame check scarf/eyes/voice/LUT; redo only failed scene, same seed+ref.`;

if (text.length < 1 || text.length > 1000) throw new Error(`length ${text.length}`);
if (!text.trim()) throw new Error("whitespace only");
if (text !== text.trim()) throw new Error("leading/trailing space");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
console.log(text.length);
