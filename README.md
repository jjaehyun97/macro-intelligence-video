# macro-intelligence-video

Kiroween demo video for Macro Intelligence (2:13, 1080p, English narration).
The finished MP4 files are attached to the GitHub Release, not committed.

## Rebuild

```bash
npm i                      # ffmpeg-static, msedge-tts, playwright
npx playwright install chromium
node tts.mjs               # script.json -> audio/<scene>/audio.mp3
node build_cards.cjs       # title / Kiro / repos / outro cards (reads ../repos/macro-intelligence-plan)
node record.cjs            # record each scene from the live demo -> raw/
node assemble.cjs          # mux audio, burn subtitles -> MacroIntelligence_Kiroween_demo.mp4
```

- `script.json`: narration per scene (edit here, then rerun all steps)
- `subs.ass`: generated subtitles
