// Bold thumbnail that's never blank, then put it as the first frames of the video.
// Usage: node kit/thumb.js "<headline html, <b>yellow</b>>" <screen file in kit/screens> "<sticker or ''>" <video.mp4> <out-cover.jpg> <out-video.mp4>
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const path = require('path');
(async () => {
  const [h, scr, tag, src, cover, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const u = 'file://' + path.resolve(__dirname, 'thumb.html') + '?' + new URLSearchParams({ h, s: scr, tag: tag || '' });
  await p.goto(u); await p.waitForTimeout(700);
  await p.screenshot({ path: cover, type: 'jpeg', quality: 92 }); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-loop', '1', '-t', '0.1', '-i', cover, '-filter_complex',
    "[1:v]scale=1080:1920,fps=30[c];[0:v][c]overlay=enable='lt(t,0.067)'[v]", '-map', '[v]', '-map', '0:a',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out]);
  console.log('cover', cover, 'video', out);
})();
