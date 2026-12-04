import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import fs from "fs";
const items = JSON.parse(fs.readFileSync("script.json","utf8"));
fs.mkdirSync("audio",{recursive:true});
for (const it of items) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata("en-US-AndrewNeural", OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const dir = `audio/${it.id}`; fs.mkdirSync(dir,{recursive:true});
  await tts.toFile(dir, it.text, { rate: "+4%" });
  tts.close?.();
  console.log("ok", it.id);
}
process.exit(0);
