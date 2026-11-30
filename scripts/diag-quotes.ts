/** 診斷：掃描整份觀察清單，列出 Yahoo 日線近 30 天有空白收盤的標的，並顯示修正後的日漲跌。 */
import "./_env";
import { WATCHLIST } from "../lib/trading/watchlist";
import { analyzeWatchlist } from "../lib/trading/runner";
const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36", Accept: "application/json" };
async function main() {
  const bad: string[] = [];
  for (const t of WATCHLIST) {
    if (/^\d{6}\.(SS|SZ)$/.test(t.symbol)) continue;
    try {
      const r = await fetch(`https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(t.symbol)}?range=1mo&interval=1d`, { headers: H });
      const x: any = ((await r.json()) as any).chart?.result?.[0];
      const ts: number[] = x?.timestamp ?? []; const c = x?.indicators?.quote?.[0]?.close ?? [];
      const nulls = ts.map((s, i) => (c[i] == null ? new Date(s * 1000).toISOString().slice(5, 10) : null)).filter(Boolean);
      if (nulls.length) { bad.push(t.symbol); console.log(`[scan] ${t.symbol.padEnd(10)} empty closes: ${nulls.join(",")}`); }
    } catch (e) { console.log(`[scan] ${t.symbol} ERR ${e}`); }
    await new Promise((r) => setTimeout(r, 150));
  }
  console.log(`[scan] ${bad.length} of ${WATCHLIST.length} have empty recent closes`);
  const res = await analyzeWatchlist(WATCHLIST.filter((t) => bad.includes(t.symbol) || ["MU", "^SOX", "^GSPC", "^TWII"].includes(t.symbol)));
  for (const a of res) console.log(`[fixed] ${a.symbol.padEnd(10)} price=${a.currentPrice.toFixed(2)} 1D=${a.pct1Day.toFixed(2)}% 5D=${a.pct5Day.toFixed(2)}% last=${a.lastSessionDate}${a.marketClosed ? " CLOSED" : ""}`);
}
main().then(() => process.exit(0));
