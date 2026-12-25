const fs = require('node:fs');
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const input = fs.readFileSync(inputDir + '/' + name);
let write = 0;
let content = false;
let space = false;
for (let i = 0; i < input.length; i++) {
  const byte = input[i];
  if (byte === 32 || byte === 9) {
    if (content) space = true;
  } else if (byte === 10) {
    input[write++] = 10;
    content = false;
    space = false;
  } else {
    if (space) input[write++] = 32;
    input[write++] = byte;
    content = true;
    space = false;
  }
}
fs.writeFileSync(outputDir + '/' + name.slice(0, -3) + '.out', input.subarray(0, write));
