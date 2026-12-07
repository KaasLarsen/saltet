import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");

async function resolveWithExtensions(abs, context, nextResolve) {
  const candidates = [abs, `${abs}.ts`, `${abs}.tsx`, `${abs}.js`];
  let lastError;
  for (const candidate of candidates) {
    try {
      return await nextResolve(pathToFileURL(candidate).href, context);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    return resolveWithExtensions(
      path.join(root, specifier.slice(2)),
      context,
      nextResolve
    );
  }

  // TypeScript-style relative imports without extension (used by lib/*.ts).
  if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    !path.extname(specifier) &&
    context.parentURL
  ) {
    const parentPath = fileURLToPath(context.parentURL);
    if (parentPath.startsWith(root + path.sep)) {
      const abs = path.resolve(path.dirname(parentPath), specifier);
      return resolveWithExtensions(abs, context, nextResolve);
    }
  }

  return nextResolve(specifier, context);
}
