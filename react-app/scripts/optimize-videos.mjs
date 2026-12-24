import { copyFile, mkdir, readdir, stat, unlink } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';

if (!ffmpegPath) {
  throw new Error('FFmpeg is unavailable for this platform.');
}

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(appRoot, 'src', 'assets', 'Images');
const outputRoot = path.join(appRoot, 'src', 'assets', 'optimized');
await mkdir(outputRoot, { recursive: true });

const entries = await readdir(sourceRoot, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile() || entry.name.toLowerCase() === 'output.mp4' || path.extname(entry.name).toLowerCase() !== '.mp4') continue;

  const sourcePath = path.join(sourceRoot, entry.name);
  const outputName = entry.name.toLowerCase() === 'portfolio video.mp4'
    ? 'portfolio-film.mp4'
    : entry.name;
  const outputPath = path.join(outputRoot, outputName);
  const sourceInfo = await stat(sourcePath);
  let outputInfo;
  try {
    outputInfo = await stat(outputPath);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (outputInfo && outputInfo.mtimeMs >= sourceInfo.mtimeMs && outputInfo.size <= sourceInfo.size) continue;

  const result = spawnSync(ffmpegPath, [
    '-hide_banner',
    '-loglevel', 'error',
    '-y',
    '-i', sourcePath,
    '-map', '0:v:0',
    '-map', '0:a?',
    '-vf', "scale=w='min(1280,iw)':h=-2",
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '27',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '96k',
    '-movflags', '+faststart',
    outputPath,
  ], { encoding: 'utf8' });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`FFmpeg failed to optimize ${entry.name}: ${result.stderr}`);
  }

  const optimizedInfo = await stat(outputPath);
  if (optimizedInfo.size >= sourceInfo.size) {
    await unlink(outputPath);
    await copyFile(sourcePath, outputPath);
  }
  const finalInfo = await stat(outputPath);
  const savedPercent = Math.max(0, Math.round((1 - finalInfo.size / sourceInfo.size) * 100));
  console.log(`${entry.name}: ${(sourceInfo.size / 1024 / 1024).toFixed(1)} MB -> ${(finalInfo.size / 1024 / 1024).toFixed(1)} MB (${savedPercent}% smaller)`);
}
