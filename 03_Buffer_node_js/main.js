// 1 : Synchronous File Reading in Node.js
//--------------------------------------
// const fs = require("node:fs");
// const data =fs.readFileSync("file.txt","utf-8");
// console.log(data);


// -----------------------------------------
// // 2 : Convert Image to Base64 and Save it as a New Image


// const fs = require("fs");
// const imageData = fs.readFileSync("image.png","base64");
// const hexdesimalImage = Buffer.from(imageData,"base64");
// fs.writeFileSync("scarf.png",hexdesimalImage)

// console.log("✅ Image converted to Base64 and saved as scarf.png successfully.");

// -----------------------------------------
// 3 : convert audio file to base64 and save it as a new audio file

// const fs = require("fs");
// const audioData = fs.readFileSync("IqbalPoetry.mp3","base64");
// const hexdesimalAudio = Buffer.from(audioData,"base64");
// fs.writeFileSync("newAudio.mp3",hexdesimalAudio)

// console.log("✅ 🔉 Audio converted to Base64 and saved as newAudio.mp3 successfully.");

// -----------------------------------------
// 4 : Convert Video to Base64 and Save it as a New Video

const fs = require("fs");
const videoClip = fs.readFileSync("scarfVedioClip.mp4","base64") ;
const hexDesimalVedio = Buffer.from(videoClip,"base64");

fs.writeFileSync("newVedio.mp4",hexDesimalVedio)


console.log("✅ 🎥 Video converted to Base64 and saved as newVideo.mp4 successfully.");