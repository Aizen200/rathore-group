// Realism grade for the generated hero film (earthworks → paving → expressway at dusk).
// Usage: node qa/sequence/grade-film.mjs <in-desktop.mp4> <in-mobile.mp4>   (ffmpeg on PATH or FFMPEG=…)
//
// The generated machines read as toys mostly because of candy-saturated yellow/orange paint, a
// clean "rendered" crispness and flat, even contrast. This grade mutes the yellows and oranges,
// pulls overall saturation back a touch, adds a camera-like contrast curve with lifted blacks and
// rolled-off highlights, warms highlights / cools shadows, and takes the edge off the render
// sharpness. Film grain is not baked in: it is a CSS overlay (.journey-grain), which keeps the
// all-keyframe files small. Writes public/film-video/{desktop,mobile}.mp4, posters and
// src/data/hero-video.json, with the same all-keyframe settings as encode-video.mjs.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [desktopIn, mobileIn] = process.argv.slice(2);
if (!desktopIn || !mobileIn) throw Error("Usage: node qa/sequence/grade-film.mjs <in-desktop.mp4> <in-mobile.mp4>");
const ffmpeg = process.env.FFMPEG || "ffmpeg";
const outDir = path.resolve("public/film-video");

export const GRADE = [
  // Machinery paint: mute yellows and reds/oranges (the "toy" colours) without touching greens/blues.
  "huesaturation=saturation=-0.38:intensity=-0.03:colors=y+r:strength=1.4",
  "huesaturation=saturation=-0.06",
  // Real-camera tonality: lifted blacks, gentle S, highlights rolled off.
  "curves=master='0/0.03 0.25/0.225 0.5/0.48 0.8/0.785 1/0.95'",
  "colorbalance=rs=-0.02:bs=0.03:rh=0.03:bh=-0.025",
  // Soften the CG crispness, then restore just enough local contrast.
  "gblur=sigma=0.5",
  "unsharp=5:5:0.3",
].join(",");

const run = args => {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["ignore", "pipe", "inherit"], maxBuffer: 1 << 30 });
  if (r.status !== 0) throw Error(`ffmpeg failed: ${args.join(" ")}`);
  return r.stdout;
};

// Phones get a lighter film: 720×1280 and every other frame (half the frames, ~a quarter of the
// bytes), so it downloads quickly on mobile data and each scroll seek decodes far less. Every other
// frame also drops the blended in-betweens of the traffic shots, so the mobile film is all real frames.
const variants = {
  desktop: { input: desktopIn, width: 1920, height: 1080, crf: 22, pre: "", post: "" },
  mobile: {
    input: mobileIn, width: 720, height: 1280, crf: 25,
    pre: "select='not(mod(n\\,2))',setpts=N/24/TB,", post: ",scale=720:1280:flags=lanczos",
  },
};
const manifest = { fps: 24, frames: 0, version: "" };
const hash = createHash("sha256");
for (const [name, v] of Object.entries(variants)) {
  const file = path.join(outDir, `${name}.mp4`);
  run(["-i", path.resolve(v.input), "-an", "-vf", v.pre + GRADE + v.post, "-r", "24", "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-preset", "slow", "-crf", String(v.crf), "-g", "1", "-keyint_min", "1", "-sc_threshold", "0", "-bf", "0",
    "-movflags", "+faststart", file]);
  const frames = run(["-i", file, "-vf", "scale=8:8", "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"]).length / 64;
  if (name === "desktop") manifest.frames = frames;
  const rgb = run(["-i", file, "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"]);
  await sharp(rgb, { raw: { width: v.width, height: v.height, channels: 3 } })
    .webp({ quality: 74, effort: 6 }).toFile(path.join(outDir, `poster-${name}.webp`));
  const bytes = await readFile(file);
  hash.update(bytes);
  manifest[name] = { src: `/film-video/${name}.mp4`, poster: `/film-video/poster-${name}.webp`, width: v.width, height: v.height, frames };
  console.log(`${name}: ${frames} all-keyframe frames, ${(bytes.length / 2 ** 20).toFixed(1)} MiB, graded, no audio`);
}
manifest.version = hash.digest("hex").slice(0, 12);
await writeFile(path.resolve("src/data/hero-video.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`hero-video.json version ${manifest.version}`);
