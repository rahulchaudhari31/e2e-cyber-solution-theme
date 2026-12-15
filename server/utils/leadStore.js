import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dataDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../data"
);
const leadsFile = path.join(dataDirectory, "leads.json");
let pendingWrites = Promise.resolve();

async function appendLead(lead) {
  await mkdir(dataDirectory, { recursive: true });
  let leads = [];

  try {
    leads = JSON.parse(await readFile(leadsFile, "utf8"));
    if (!Array.isArray(leads)) throw new Error("Lead store must contain a JSON array.");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  leads.push(lead);
  await writeFile(leadsFile, `${JSON.stringify(leads, null, 2)}\n`, "utf8");
}

export function saveLead(lead) {
  const write = pendingWrites.then(() => appendLead(lead));
  pendingWrites = write.catch(() => {});
  return write;
}
