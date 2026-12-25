const fs=require("node:fs");
const path=require("node:path");


const archivo= path.join(
__dirname,
"experiments",
"exp01_linguistica",
 "corpus.json");

const contenido=fs.readFileSync(archivo, "utf8");

console.log(contenido);
console.log(typeof contenido);


