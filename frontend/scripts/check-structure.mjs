// Checks the rules of docs/implementation/frontend-architecture.md that a machine can verify, so reviews can spend
// their time on what only a person sees. Run with `npm run check:structure`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_ROOTS = ["ui/src", "core/src", "web/src"];
const COMPONENT_ANCESTORS = ["primitives", "components", "patterns", "layout", "internal", "dialogs", "frame"];
const COMPONENT_SUFFIXES = [".tsx", ".props.ts", ".enums.ts", ".css.ts", ".paths.ts", ".context.ts", ".state.ts"];
const PART_SUFFIXES = [".tsx", ".props.ts", ".css.ts"];
const PAGE_SUFFIXES = ["Page.tsx", "Page.props.ts", "Page.enums.ts", "Page.css.ts"];
const PACKAGE_ENTRIES = ["ui/src/index.ts", "core/src/index.ts"];
// Compound components (Dialog with Dialog.Header, Stack with Stack.Item) keep their parts in their folder.
const COMPOUND_FOLDERS = ["ui/src/patterns/", "ui/src/layout/"];
const QUOTES = ["'", '"', "`"];

// Files where raw values are the point: the tokens and the type scale.
const RAW_VALUE_FILES = ["ui/src/foundations/theme.css.ts", "ui/src/foundations/type.css.ts"];

const SOURCE_FILE = /\.(ts|tsx)$/;
const FUNCTION_DECLARATION = /^\s*(export\s+(default\s+)?)?(async\s+)?function[\s*(]/m;
const ENUM_DECLARATION = /^\s*(export\s+)?(declare\s+)?(?<isConst>const\s+)?enum\s+(?<name>\w+)/gm;
// Top-level and nested ones alike, typed (`: FC`) or wrapped in memo/forwardRef.
const COMPONENT_DECLARATION = /^\s*(export\s+)?const\s+[A-Z]\w*\s*(:[^=]+)?=\s*((memo|forwardRef)\(\s*)?\(/gm;
const IMPORT_SOURCE = /(?:from\s+|import\s+|import\(\s*)["'](?<specifier>[^"']+)["']/g;
// A component's styles always arrive as `styles`, so `styles.root(…)` reads as a style.
const STYLE_IMPORT = /import\s+(?<binding>[^;]+?)\s+from\s+["'][^"']+\.css["']/g;
const STYLES_BINDING = "* as styles";
const INLINE_STYLE = /\bstyle=\{/g;
// The one allowed inline style: a runtime value handed to vanilla-extract, such as a progress width.
const RUNTIME_STYLE = /\bstyle=\{assignInlineVars\(/g;
const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const LOOSE_PAGE = /\/pages\/[^/]+\.tsx?$/;
const PAGE_FILE = /\/pages\/(?<page>[^/]+)\/(?<fileName>[^/]+)$/;
const FEATURE_PATH = /^web\/src\/features\/(?<feature>[^/]+)/;
const RAW_VALUES = [
  [/#[0-9a-fA-F]{3,8}\b/, "raw colour"],
  [/\b(rgba?|hsla?)\(/, "raw colour"],
  [/\b\d+(\.\d+)?(px|rem|em)\b/, "raw size"],
  [/\b\d+(\.\d+)?ms\b/, "raw duration"],
];

// Each layer may not import the layers listed after it. Whether a block is public is decided by index.ts alone, so
// private blocks (components/internal) follow the components' rule.
const LAYER_RULES = [
  ["ui/src/foundations/", ["ui/src/primitives/", "ui/src/layout/", "ui/src/components/", "ui/src/patterns/"]],
  ["ui/src/primitives/", ["ui/src/layout/", "ui/src/components/", "ui/src/patterns/"]],
  ["ui/src/layout/", ["ui/src/components/", "ui/src/patterns/"]],
  ["ui/src/components/", ["ui/src/patterns/"]],
  ["web/src/shared/", ["web/src/features/"]],
];
const RESOLVE_SUFFIXES = ["", ".ts", ".tsx", "/index.ts"];

const problems = [];
// file → the project files it imports, to find import cycles.
const importGraph = new Map();

const toPosix = (path) => path.split(sep).join("/");

const projectPath = (file) => toPosix(relative(ROOT, file));

const report = (file, message) => {
  problems.push(`${projectPath(file)}: ${message}`);
};

const walk = (directory) => {
  const entries = readdirSync(directory);
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      files.push(...walk(path));
    } else {
      files.push(path);
    }
  }
  return files;
};

const pascalCase = (kebab) => {
  const words = kebab.split("-");
  const capitalised = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1));
  return capitalised.join("");
};

const featureOf = (path) => {
  const match = path.match(FEATURE_PATH);
  return match?.groups.feature;
};

// Only code counts: comments may mention sizes ("16px from the left"). Strings are kept as they are, so a glob such
// as "*/*.tsx" is not taken for a comment.
const withoutComments = (source) => {
  let code = "";
  let index = 0;

  while (index < source.length) {
    const char = source[index];
    const pair = source.slice(index, index + 2);

    if (QUOTES.includes(char)) {
      // Plain quotes end at the line's end too: a quote inside a regex literal must not hide the code after it.
      const multiline = char === "`";
      let end = index + 1;
      while (end < source.length && source[end] !== char && (multiline || source[end] !== "\n")) {
        end += source[end] === "\\" ? 2 : 1;
      }
      code += source.slice(index, end + 1);
      index = end + 1;
    } else if (pair === "//") {
      const lineEnd = source.indexOf("\n", index);
      index = lineEnd === -1 ? source.length : lineEnd;
    } else if (pair === "/*") {
      const blockEnd = source.indexOf("*/", index + 2);
      index = blockEnd === -1 ? source.length : blockEnd + 2;
    } else {
      code += char;
      index += 1;
    }
  }
  return code;
};

const isComponentFolder = (folder) => {
  const parts = projectPath(folder).split("/");
  const ancestors = parts.slice(0, -1);
  const hasTsx = readdirSync(folder).some((entry) => entry.endsWith(".tsx"));
  const underComponents = ancestors.some((part) => COMPONENT_ANCESTORS.includes(part));
  return hasTsx && underComponents;
};

// A component folder holds Name.tsx and, when needed, Name.props.ts, Name.enums.ts, Name.css.ts, Name.paths.ts. A
// compound component (a pattern, or a layout component) also holds its parts: NamePart.tsx with their own props and
// styles.
const checkComponentFolder = (folder) => {
  const name = pascalCase(basename(folder));
  const isCompound = COMPOUND_FOLDERS.some((compoundFolder) => projectPath(folder).startsWith(compoundFolder));
  const files = readdirSync(folder).filter((entry) => statSync(join(folder, entry)).isFile());
  const partFile = new RegExp(`^${name}[A-Z]\\w*$`);

  if (!files.includes(`${name}.tsx`)) {
    report(folder, `component folder without ${name}.tsx`);
  }
  for (const file of files) {
    const ownFile = COMPONENT_SUFFIXES.some((suffix) => file === `${name}${suffix}`);
    const partSuffix = PART_SUFFIXES.find((suffix) => file.endsWith(suffix));
    const isPart = isCompound && partSuffix !== undefined && partFile.test(file.slice(0, -partSuffix.length));
    // index.ts is reported once, by checkSourceFile.
    if (file !== "index.ts" && !ownFile && !isPart) {
      report(join(folder, file), `file that does not belong to the ${name} component`);
    }
  }
};

const checkPageFile = (file) => {
  const path = projectPath(file);
  const match = path.match(PAGE_FILE);

  if (LOOSE_PAGE.test(path)) {
    report(file, "page outside its own folder: pages/<page>/<Name>Page.tsx");
    return;
  }
  if (match === null) {
    return;
  }

  const { page, fileName } = match.groups;
  const name = pascalCase(page);
  const allowed = PAGE_SUFFIXES.map((suffix) => `${name}${suffix}`);

  if (!allowed.includes(fileName)) {
    report(file, `pages/${page}/ holds only ${name}Page.tsx and its props, enums and styles`);
  }
};

// The project file an import points at: the path as written, or with the extension or index.ts it leaves out.
const resolveImport = (target) => {
  for (const suffix of RESOLVE_SUFFIXES) {
    const candidate = `${target}${suffix}`;
    if (knownFiles.has(candidate)) {
      return candidate;
    }
  }
  return undefined;
};

const checkImports = (file, code) => {
  const path = projectPath(file);
  const feature = featureOf(path);

  importGraph.set(path, []);

  for (const match of code.matchAll(IMPORT_SOURCE)) {
    const { specifier } = match.groups;
    if (!specifier.startsWith(".")) {
      continue;
    }

    const target = projectPath(resolve(dirname(file), specifier));
    const targetFeature = featureOf(target);
    const targetFile = resolveImport(target);

    if (targetFile !== undefined) {
      importGraph.get(path).push(targetFile);
    }

    for (const [layer, forbidden] of LAYER_RULES) {
      const breaksLayer = path.startsWith(layer) && forbidden.some((other) => target.startsWith(other));
      if (breaksLayer) {
        report(file, `${layer} must not import ${target}`);
      }
    }
    if (feature !== undefined && targetFeature !== undefined && targetFeature !== feature) {
      report(file, `feature "${feature}" must not import feature "${targetFeature}"`);
    }
  }
};

// The library's props take string unions, never enums (the public API conventions); the apps keep their enums.
const NO_ENUMS_ROOT = "ui/src/";

const checkEnums = (file, code) => {
  for (const match of code.matchAll(ENUM_DECLARATION)) {
    const { isConst, name } = match.groups;
    if (projectPath(file).startsWith(NO_ENUMS_ROOT)) {
      report(file, `enum ${name} in the library: use a string union`);
      continue;
    }
    if (!file.endsWith(".enums.ts")) {
      report(file, `enum ${name} outside an .enums.ts file`);
    }
    if (!name.endsWith("Enum")) {
      report(file, `enum ${name} must be named …Enum`);
    }
    if (isConst !== undefined) {
      report(file, `const enum ${name}: use a plain string enum`);
    }
  }
};

// The library is agnostic of the apps that use it, as MUI, Chakra or Carbon are: no app's domain words and no app
// concern (routing, fetching, persistence, app state), comments included. The icon set is the one exception: folder,
// upload and trash are ordinary icon names, as in any icon library. A plain word that trips it ("take into account")
// is reworded, not excused.
const AGNOSTIC_ROOT = "ui/src/";
const AGNOSTIC_EXCEPTIONS = ["ui/src/primitives/icon/"];
// LinkProvider hands the app's own way of moving to React Aria's links: the one file that names React Aria's provider.
const AGNOSTIC_ALLOWED = [["ui/src/components/link-provider/LinkProvider.tsx", "RouterProvider"]];
const APP_WORDS = [
  /\bdrive\b/i,
  /\buploads?\b/i,
  /\bdownloads?\b/i,
  /\btransfers?\b/i,
  /\bquotas?\b/i,
  /\btrash\b/i,
  /\bfolders?\b/i,
  /\baccounts?\b/i,
  /\bhousehold\b/i,
  /\bstorage\b/i,
  /\bbackups?\b/i,
];
const APP_CONCERNS = [
  /\brouter\b/i,
  /RouterProvider/,
  /\bnavigate\(/,
  /\bfetch\(/,
  /XMLHttpRequest|WebSocket|EventSource/,
  /window\.location|\bhistory\.(push|replace)State\b|document\.cookie/,
  /\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b/,
  /react-intl|\bi18n\b/,
  /\bzustand\b|@tanstack|\bredux\b/,
];

const checkAgnostic = (file, source) => {
  const path = projectPath(file);
  const isLibrary = path.startsWith(AGNOSTIC_ROOT);
  const isException = AGNOSTIC_EXCEPTIONS.some((exception) => path.startsWith(exception));
  if (!isLibrary || isException) {
    return;
  }
  for (const word of APP_WORDS) {
    const match = source.match(word);
    if (match !== null) {
      report(file, `"${match[0]}" in the library: it knows no app's domain, write it in neutral terms`);
    }
  }
  for (const concern of APP_CONCERNS) {
    const match = source.match(concern);
    const isAllowed =
      match !== null && AGNOSTIC_ALLOWED.some(([allowedPath, word]) => allowedPath === path && match[0] === word);
    if (match !== null && !isAllowed) {
      report(file, `"${match[0]}" in the library: routing, fetching, persistence and app state belong to the app`);
    }
  }
};

const checkComponentFile = (file, code) => {
  const components = code.match(COMPONENT_DECLARATION) ?? [];
  // A file exports one component; parts truly internal to it may live beside it, unexported.
  const exported = components.filter((declaration) => declaration.trimStart().startsWith("export"));
  const inlineStyles = code.match(INLINE_STYLE) ?? [];
  const runtimeStyles = code.match(RUNTIME_STYLE) ?? [];

  if (exported.length > 1) {
    report(file, `${exported.length} exported components in one file: give each its own folder`);
  }
  for (const match of code.matchAll(STYLE_IMPORT)) {
    const { binding } = match.groups;
    if (binding !== STYLES_BINDING) {
      report(file, `styles imported as "${binding}": use import * as styles`);
    }
  }
  if (inlineStyles.length > runtimeStyles.length) {
    report(file, "inline style: use the component's .css.ts, or assignInlineVars for a runtime value");
  }
};

const checkStyleFile = (file, code) => {
  for (const [pattern, label] of RAW_VALUES) {
    if (pattern.test(code)) {
      report(file, `${label} in a style: use a token from vars`);
    }
  }
};

const checkSourceFile = (file) => {
  const path = projectPath(file);
  const source = readFileSync(file, "utf8");
  const code = withoutComments(source);

  if (FUNCTION_DECLARATION.test(code)) {
    report(file, "function declaration: use an arrow function");
  }
  if (file.endsWith(".tsx")) {
    checkComponentFile(file, code);
  }
  if (file.endsWith(".css.ts") && !RAW_VALUE_FILES.includes(path)) {
    checkStyleFile(file, code);
  }
  if (basename(file) === "index.ts" && !PACKAGE_ENTRIES.includes(path)) {
    report(file, "no index.ts per folder: import the file directly");
  }
  checkEnums(file, code);
  checkImports(file, code);
  checkPageFile(file);
  checkAgnostic(file, source);
};

const checkFolders = (files, sourceRoot) => {
  const folders = new Set(files.map((file) => dirname(file)));

  for (const folder of folders) {
    const inside = toPosix(relative(join(ROOT, sourceRoot), folder));
    const names = inside === "" ? [] : inside.split("/");
    for (const name of names) {
      if (!KEBAB_CASE.test(name)) {
        report(folder, `folder name "${name}" must be kebab-case`);
      }
    }
    if (isComponentFolder(folder)) {
      checkComponentFolder(folder);
    }
  }
};

// A file that imports itself through other files: the one real danger the layers guard against.
const findCycle = (start) => {
  const stack = [[start, [start]]];
  const seen = new Set();

  while (stack.length > 0) {
    const [current, trail] = stack.pop();
    for (const next of importGraph.get(current) ?? []) {
      if (next === start) {
        return [...trail, start];
      }
      if (!seen.has(next)) {
        seen.add(next);
        stack.push([next, [...trail, next]]);
      }
    }
  }
  return undefined;
};

const sourceFiles = [];
for (const sourceRoot of SOURCE_ROOTS) {
  const allFiles = walk(join(ROOT, sourceRoot));
  const files = allFiles.filter((file) => SOURCE_FILE.test(file));
  sourceFiles.push({ sourceRoot, files });
}

const knownFiles = new Set();
for (const { files } of sourceFiles) {
  for (const file of files) {
    knownFiles.add(projectPath(file));
  }
}

for (const { sourceRoot, files } of sourceFiles) {
  for (const file of files) {
    checkSourceFile(file);
  }
  checkFolders(files, sourceRoot);
}

for (const file of importGraph.keys()) {
  const cycle = findCycle(file);
  if (cycle !== undefined) {
    report(join(ROOT, file), `import cycle: ${cycle.join(" → ")}`);
  }
}

// Every type a public props file names is exported too, so a caller can name it: the types it imports from other
// library files and the ones it declares for export. Public props files are the .props files index.ts re-exports
// from directly; index.ts re-exports everything itself, so no other path leads to one.
const LIBRARY_ENTRY = "ui/src/index.ts";
const EXPORT_LIST = /export\s+(?:type\s+)?\{(?<names>[^}]+)\}\s+from\s+["'](?<specifier>[^"']+)["']/g;
// Any form: `import type { X }`, `import { type X }`, `import { a, type X }`, and an enum used as a type.
const LIBRARY_IMPORT = /import\s+(?:type\s+)?\{(?<names>[^}]+)\}\s+from\s+["'](?<specifier>\.[^"']+)["']/g;
const DECLARED_EXPORT = /^\s*export\s+(?:type|interface)\s+(?<name>\w+)/gm;
// The props of a part internal to one component sit in its props file, tagged @internal in their JSDoc, unexported.
const INTERNAL_DECLARATION = /@internal\b[^/]*\*\/\s*export\s+(?:type|interface)\s+(?<name>\w+)/g;
const TYPE_PREFIX = /^type\s+/;
// A private block's props file may be re-exported for one shared type; its own props stay private.
const PRIVATE_BLOCKS = "/components/internal/";
const ALIAS = /\s+as\s+/;

// The original names of an import or export list: `type X as Y` gives X.
const namesOf = (list) => {
  const entries = list.split(",");
  const trimmed = entries.map((entry) => entry.trim());
  const named = trimmed.filter((entry) => entry !== "");
  const plain = named.map((entry) => entry.replace(TYPE_PREFIX, ""));
  return plain.map((entry) => entry.split(ALIAS)[0]);
};

const checkPublicTypes = () => {
  const entry = join(ROOT, LIBRARY_ENTRY);
  const code = withoutComments(readFileSync(entry, "utf8"));
  const exported = new Set();
  const propsFiles = [];

  for (const match of code.matchAll(EXPORT_LIST)) {
    const { names, specifier } = match.groups;
    for (const name of namesOf(names)) {
      exported.add(name);
    }
    if (specifier.endsWith(".props")) {
      propsFiles.push(resolve(dirname(entry), `${specifier}.ts`));
    }
  }
  for (const file of propsFiles) {
    const source = readFileSync(file, "utf8");
    const props = withoutComments(source);
    const internal = new Set([...source.matchAll(INTERNAL_DECLARATION)].map((match) => match.groups.name));
    const named = [];
    for (const match of props.matchAll(LIBRARY_IMPORT)) {
      named.push(...namesOf(match.groups.names));
    }
    const isPrivateBlock = toPosix(file).includes(PRIVATE_BLOCKS);
    for (const match of props.matchAll(DECLARED_EXPORT)) {
      if (!isPrivateBlock && !internal.has(match.groups.name)) {
        named.push(match.groups.name);
      }
    }
    for (const name of named) {
      if (!exported.has(name)) {
        report(file, `public props use ${name}, which ${LIBRARY_ENTRY} does not export`);
      }
    }
  }
};

checkPublicTypes();

const unique = [...new Set(problems)];
const lines = unique.map((problem) => `  ${problem}`);

if (unique.length > 0) {
  console.error(`Structure check failed (${unique.length}):\n${lines.join("\n")}`);
  process.exit(1);
}
console.log("Structure check passed.");
