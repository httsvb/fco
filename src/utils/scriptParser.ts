export interface UserscriptMeta {
  name: string;
  version: string;
  author: string;
  matches: string[];
  downloadUrl?: string;
  updateUrl?: string;
  lineCount: number;
  byteSize: number;
}

export interface SearchHit {
  lineNumber: number;
  text: string;
}

export interface SliceWindow {
  startIndex: number;
  endIndex: number;
  page: number;
  totalPages: number;
}

export function parseUserscriptMeta(content: string): UserscriptMeta {
  const lines = content.split(/\r?\n/);
  let name = 'FC Online Userscript';
  let version = '0.0.0';
  let author = '';
  let downloadUrl = '';
  let updateUrl = '';
  const matches: string[] = [];

  const headerLimit = Math.min(lines.length, 60);
  for (let i = 0; i < headerLimit; i++) {
    const line = lines[i];
    if (line.includes('==/UserScript==')) break;
    const mName = /^\/\/\s*@name\s+(.+)$/.exec(line);
    if (mName) name = mName[1].trim();
    const mVer = /^\/\/\s*@version\s+(.+)$/.exec(line);
    if (mVer) version = mVer[1].trim();
    const mAuthor = /^\/\/\s*@author\s+(.+)$/.exec(line);
    if (mAuthor) author = mAuthor[1].trim();
    const mDownload = /^\/\/\s*@downloadURL\s+(.+)$/.exec(line);
    if (mDownload) downloadUrl = mDownload[1].trim();
    const mUpdate = /^\/\/\s*@updateURL\s+(.+)$/.exec(line);
    if (mUpdate) updateUrl = mUpdate[1].trim();
    const mMatch = /^\/\/\s*@match\s+(.+)$/.exec(line);
    if (mMatch) matches.push(mMatch[1].trim());
  }

  return {
    name,
    version,
    author,
    matches,
    ...(downloadUrl ? { downloadUrl } : {}),
    ...(updateUrl ? { updateUrl } : {}),
    lineCount: lines.length,
    byteSize: new TextEncoder().encode(content).length,
  };
}

export function searchLines(
  lines: string[],
  query: string,
  maxResults = 300,
): { hits: SearchHit[]; totalMatches: number } {
  const q = query.trim().toLowerCase();
  if (!q) return { hits: [], totalMatches: 0 };

  const hits: SearchHit[] = [];
  let totalMatches = 0;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].toLowerCase().includes(q)) {
      totalMatches++;
      if (hits.length < maxResults) {
        hits.push({ lineNumber: i + 1, text: lines[i] });
      }
    }
  }
  return { hits, totalMatches };
}

export function getSliceWindow(
  totalLines: number,
  requestedPage: number,
  pageSize = 250,
): SliceWindow {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(totalLines / safeSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const startIndex = (page - 1) * safeSize;
  const endIndex = Math.min(totalLines, startIndex + safeSize);
  return { startIndex, endIndex, page, totalPages };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
