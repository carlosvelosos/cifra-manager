const assert = require("assert");
const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const parserPath = path.join(
  __dirname,
  "..",
  "lib",
  "parsers",
  "cifra-html-parser.ts",
);
const source = fs.readFileSync(parserPath, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
});

const Module = require("module");
const m = new Module(parserPath, module.parent);
m.filename = parserPath;
m.paths = Module._nodeModulePaths(path.dirname(parserPath));
m._compile(outputText, parserPath);

const { parseCifraHTML } = m.exports;
const parsed = parseCifraHTML(
  "<div>Don&#x27;t make me wait &amp; I&#39;m ready</div>",
);
const text = parsed[0].elements
  .filter((element) => element.type === "text")
  .map((element) => element.content)
  .join("");

assert.strictEqual(text, "Don't make me wait & I'm ready");
console.log("html entity decoding test passed");
