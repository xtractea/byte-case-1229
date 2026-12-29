import fs from 'node:fs';
const name = fs.readdirSync('/input')[0];
const bytes = fs.readFileSync('/input/' + name);
for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i];
  const isLetter = (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122);
  if (isLetter) {
    bytes[i] = byte ^ 32;
  }
}
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), bytes);
