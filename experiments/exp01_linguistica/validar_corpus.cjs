const fs= require("node:fs");
const path=require("node:path");

const ruta=path.join("tests", "corpus.json");



const archivo = path.join(__dirname, "corpus.json");

const contenido = fs.readFileSync(archivo, "utff8");

const corpus= JSON.parse(contenido);

console.log(corpus);

