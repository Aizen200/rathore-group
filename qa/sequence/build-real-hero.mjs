// Builds the homepage hero film from five real drone clips (Pexels, free licence), one per
// headline, so the scroll lands mid-shot on every chapter. Writes a 10 s, 240-frame, 24 fps master
// that qa/sequence/encode-video.mjs then turns into the scroll-scrub videos.
//
// Usage: node qa/sequence/build-real-hero.mjs /dir/with/pexels/clips /out/master.mp4
// The clip directory must contain the files named in `shots` (Pexels video id + .mp4).
import { spawnSync } from "node:child_process";
import path from "node:path";

const [dir, out] = process.argv.slice(2);
if (!dir || !out) throw Error("Usage: node qa/sequence/build-real-hero.mjs <clipDir> <out.mp4>");
const ffmpeg = process.env.FFMPEG || "ffmpeg";

const FPS = 24;
const XFADE = 14; // frames of dissolve between shots
// Chapter stops in ScrollJourney are at 0, .245, .485, .735, .955 of the film (frames 0, 58, 116, 176, 229).
// Shot lengths put each stop inside its own shot; they sum to 240 + 4 × XFADE.
const shots = [
  // Where vision becomes legacy: sunrise over open farmland
  { file: "13228549.mp4", start: 1, frames: 37, speed: 3, warm: 0 },
  // Distance. Redefined.: Indian four-lane highway at golden hour
  { file: "20230822.mp4", start: 20.5, frames: 73, speed: 2, warm: 0 },
  // Built with purpose: top-down road construction (vertical source, centre crop)
  { file: "32746770.mp4", start: 3, frames: 74, speed: 3, warm: 300, vertical: true },
  // Progress. With responsibility.: highway through green, wooded hills
  { file: "8177425.mp4", start: 12, frames: 72, speed: 3, warm: 500 },
  // Building a legacy. Engineering the future.: city expressway and new towers
  { file: "20123298.mp4", start: 6, frames: 40, speed: 3, warm: 600 },
];

const inputs = [];
const chains = [];
shots.forEach((s, i) => {
  const seconds = (s.frames / FPS) * s.speed + 0.5;
  inputs.push("-ss", String(s.start), "-t", String(seconds), "-i", path.join(dir, s.file));
  const frame = s.vertical
    ? "crop=iw:iw*9/16:0:(ih-iw*9/16)/2,scale=1920:1080:flags=lanczos"
    : "scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080";
  // Warm the cooler, overcast clips towards the golden-hour shots so the edit reads as one film.
  const temp = s.warm ? `,colortemperature=temperature=${6500 - s.warm * 2}:mix=0.6` : "";
  chains.push(
    `[${i}:v]setpts=PTS/${s.speed},fps=${FPS},${frame}${temp},trim=end_frame=${s.frames},setpts=PTS-STARTPTS,format=yuv420p[s${i}]`,
  );
});

// Dissolve the shots together.
let last = "s0";
let length = shots[0].frames;
for (let i = 1; i < shots.length; i++) {
  const offset = (length - XFADE) / FPS;
  const label = i === shots.length - 1 ? "cut" : `x${i}`;
  chains.push(`[${last}][s${i}]xfade=transition=fade:duration=${XFADE / FPS}:offset=${offset}[${label}]`);
  last = label;
  length += shots[i].frames - XFADE;
}
if (length !== 240) throw Error(`film is ${length} frames, expected 240`);

// One grade over the whole film: a touch of contrast, slightly muted colour, warm highlights,
// cool shadows and a soft vignette, like footage from a real camera.
chains.push(
  `[cut]curves=master='0/0.02 0.5/0.48 0.85/0.8 1/0.92',` + // lift blacks a touch, roll off blown skies
    `eq=contrast=1.05:saturation=0.9,` +
    `colorbalance=rs=-0.03:bs=0.04:rh=0.05:bh=-0.04,` +
    `vignette=angle=PI/6,` +
    `trim=end_frame=240,setpts=PTS-STARTPTS[v]`, // grain is a CSS overlay (.journey-grain): free, and keeps the all-keyframe file small
);

const args = ["-hide_banner", "-loglevel", "error", "-y", ...inputs, "-filter_complex", chains.join(";"),
  "-map", "[v]", "-an", "-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", out];
const r = spawnSync(ffmpeg, args, { stdio: "inherit" });
if (r.status !== 0) throw Error("ffmpeg failed");
console.log(`wrote ${out}: ${length} frames at ${FPS} fps`);
