// Recuts the generated hero film so no close-up machinery is on screen (the client read the
// close-up graders, pavers and rollers as toys), then grades and encodes it.
// Usage: node qa/sequence/recut-film.mjs            (ffmpeg on PATH or FFMPEG=…; run from the repo root)
//
// Source: the generated film as it was before the Pexels swap (commit 993801c^), pulled from git.
// Edit, in source frames (24 fps, 240 frames):
//   0–25    survey stakes on bare earth                       → normal pace
//   26–46   excavators + dump trucks working in dust, at a distance → slowed 4× (more screen time)
//   47–149  close-up excavators / graders / pavers / rollers  → cut
//   150–239 finished highway at sunset → traffic at dusk      → normal pace, 0.5 s dissolve in
// The frame count is then doubled (earthworks motion-interpolated, traffic frames blended) for
// smooth scroll scrubbing, and the result handed to grade-film.mjs, which grades it and writes public/film-video + hero-video.json.
// Chapter stops in ScrollJourney.tsx are tuned to this edit (373 frames).
import { spawnSync } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const ffmpeg = process.env.FFMPEG || "ffmpeg";
const SOURCE_COMMIT = "993801c^";
const work = await mkdtemp(path.join(tmpdir(), "hero-recut-"));

const EDIT = [
  "[0:v]split=3[s1][s2][s3]",
  "[s1]trim=start_frame=0:end_frame=26,setpts=PTS-STARTPTS[a]",
  "[s2]trim=start_frame=26:end_frame=47,setpts=4*(PTS-STARTPTS)[b]",
  // Earthworks: a clean camera push, so motion-interpolate it to 48 fps.
  "[a][b]concat=n=2:v=1,fps=24,minterpolate=fps=48:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,settb=AVTB[ab]",
  // Traffic: cars pop in and out between generated frames, which motion interpolation turns into
  // see-through ghosts. Repeating frames instead made every other scroll step show no change
  // (a visible stutter), so the in-betweens are soft 50/50 blends of the neighbouring frames.
  "[s3]trim=start_frame=150:end_frame=240,setpts=PTS-STARTPTS,fps=24,minterpolate=fps=48:mi_mode=blend,settb=AVTB[c]",
  // ab is 26/24 + 4·21/24 = 4.583 s; the dissolve starts 0.5 s before its end. Then play at half speed.
  "[ab][c]xfade=transition=fade:duration=0.5:offset=4.0833,setpts=2*PTS[v]",
].join(";");

const masters = {};
for (const name of ["desktop", "mobile"]) {
  const src = path.join(work, `${name}-source.mp4`);
  const git = spawnSync("git", ["show", `${SOURCE_COMMIT}:public/film-video/${name}.mp4`], { maxBuffer: 1 << 30 });
  if (git.status !== 0) throw Error(`git show failed for ${name}`);
  await writeFile(src, git.stdout);
  const out = path.join(work, `${name}-master.mp4`);
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", src, "-filter_complex", EDIT,
    "-map", "[v]", "-an", "-r", "24", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-pix_fmt", "yuv420p", out],
    { stdio: "inherit" });
  if (r.status !== 0) throw Error(`ffmpeg recut failed for ${name}`);
  masters[name] = out;
  console.log(`${name}: recut master written`);
}

const grade = spawnSync(process.execPath, ["qa/sequence/grade-film.mjs", masters.desktop, masters.mobile], { stdio: "inherit" });
process.exitCode = grade.status ?? 1;
