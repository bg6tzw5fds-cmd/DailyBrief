/** 診斷：整份觀察清單跑一次技術指標，列出指定分組（DIAG_GROUP，預設 sector）結果與失敗者。 */
import "./_env";
import { WATCHLIST } from "../lib/trading/watchlist";
import { analyzeWatchlist } from "../lib/trading/runner";
async function main() {
  const res = await analyzeWatchlist();
  const got = new Set(res.map((a) => a.symbol));
  const g = process.env.DIAG_GROUP ?? "sector";
  console.log(`[full] ${res.length}/${WATCHLIST.length} analyzed; missing: ${WATCHLIST.filter((t) => !got.has(t.symbol)).map((t) => t.symbol).join(",") || "none"}`);
  for (const a of res.filter((x) => x.group === g)) console.log(`[full] ${a.symbol.padEnd(6)} ${a.displayName.padEnd(12)} ${a.currentPrice.toFixed(2)} 1D=${a.pct1Day.toFixed(2)}% 5D=${a.pct5Day.toFixed(2)}% last=${a.lastSessionDate} sma200=${a.sma200?.toFixed(1)}`);
}
main().then(() => process.exit(0));
