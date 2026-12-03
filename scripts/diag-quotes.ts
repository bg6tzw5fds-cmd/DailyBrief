/** 診斷：整份觀察清單跑一次技術指標，列出每檔結果與失敗者。 */
import "./_env";
import { WATCHLIST } from "../lib/trading/watchlist";
import { analyzeWatchlist } from "../lib/trading/runner";
async function main() {
  const t0 = Date.now();
  const res = await analyzeWatchlist();
  const got = new Set(res.map((a) => a.symbol));
  console.log(`[full] ${res.length}/${WATCHLIST.length} analyzed in ${((Date.now() - t0) / 1000).toFixed(1)}s; missing: ${WATCHLIST.filter((t) => !got.has(t.symbol)).map((t) => t.symbol).join(",") || "none"}`);
  for (const a of res) console.log(`[full] ${a.group.padEnd(8)} ${a.symbol.padEnd(10)} ${a.displayName.padEnd(14)} ${a.currentPrice.toFixed(2)} 1D=${a.pct1Day.toFixed(2)}% 5D=${a.pct5Day.toFixed(2)}% last=${a.lastSessionDate}${a.marketClosed ? " CLOSED" : ""} sma200=${a.sma200 == null ? "-" : a.sma200.toFixed(1)}`);
}
main().then(() => process.exit(0));
