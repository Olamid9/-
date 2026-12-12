import fs from "fs"
import stylizedChar from "./fancy.js"

export default function stylizedCardMessage(text) {
  return {
    text: stylizedChar(text),
    contextInfo: {
      externalAdReply: {
        title: "꧁•⊙𝐁𝐀𝐃 𝐁𝐎𝐘⊙↳۞•꧂",
        body: "☆彡ᴹʳ᭄Oʟᴀᴍɪᴅᴇ彡☆",
        thumbnail: fs.readFileSync("./database/DigiX.jpg"),
        sourceUrl: "https://whatsapp.com",
        mediaType: 1,
        renderLargerThumbnail: false
      }
    }
  }
}
