export type C2OPosition = {
  code: string;
  name: string;
  maxPrintWidthCm: number;
  maxEmbroideryWidthCm: number;
};

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour (aligned with stock sync)

let cached: C2OPosition[] | null = null;
let cacheExpiry = 0;

function parseCSVLine(line: string): string[] {
  const out: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (inQuotes) {
      current += c;
    } else if (c === ",") {
      out.push(current.trim());
      current = "";
    } else {
      current += c;
    }
  }
  out.push(current.trim());
  return out;
}

function parsePositionsCSV(content: string): C2OPosition[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length === 0) return [];
  const header = parseCSVLine(lines[0]!);
  const codeIdx = header.indexOf("Position Code");
  const nameIdx = header.indexOf("Position Name");
  const printIdx = header.indexOf("Maximum Print Width");
  const embIdx = header.indexOf("Maximum Embroidery Width");
  if (codeIdx < 0 || nameIdx < 0 || printIdx < 0) {
    throw new Error("positions CSV missing required columns");
  }
  const result: C2OPosition[] = [];
  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]!);
    const code = row[codeIdx]?.replace(/^"|"$/g, "") ?? "";
    const name = row[nameIdx]?.replace(/^"|"$/g, "") ?? "";
    const printCm =
      parseInt(row[printIdx]?.replace(/^"|"$/g, "") ?? "0", 10) || 0;
    const embCm =
      embIdx >= 0
        ? parseInt(row[embIdx]?.replace(/^"|"$/g, "") ?? "0", 10) || 0
        : printCm;
    if (code)
      result.push({
        code,
        name,
        maxPrintWidthCm: printCm,
        maxEmbroideryWidthCm: embCm,
      });
  }
  return result;
}

function getPositionsUrl(): string {
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  return `https://c2ostock.s3.amazonaws.com/positions.csv?pid=${pid}`;
}

export async function getPositions(): Promise<C2OPosition[]> {
  const now = Date.now();
  if (cached && now < cacheExpiry) return cached;

  const url = getPositionsUrl();
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(
      `Failed to fetch positions: ${res.status} ${res.statusText}`,
    );
  }
  const content = await res.text();
  cached = parsePositionsCSV(content);
  cacheExpiry = now + CACHE_TTL_MS;
  return cached;
}

export async function getPositionByCode(
  code: string,
): Promise<C2OPosition | null> {
  const positions = await getPositions();
  return positions.find((p) => p.code === String(code)) ?? null;
}
