import { fileURLToPath } from "node:url";
import { createLibrary } from "./src/index.js";

// Design Home owns the learning documents; the catalog modules stay layout-free.
export const workspaceRoot = fileURLToPath(new URL("../", import.meta.url));
const documentsRoot = fileURLToPath(new URL("../design-home-library/documents/", import.meta.url));
export const library = createLibrary({ documentsRoot, sourceRoot: workspaceRoot });
