/** 診斷：檢查候選代碼在 Yahoo 是否存在、名稱、價格、歷史長度。 */
import "./_env";
const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36", Accept: "application/json" };
const C = (process.env.SYMBOLS ?? "3443.TW,6223.TWO,6223.TW,3037.TW,2368.TW,3017.TW,8046.TW,2383.TW,3653.TW,2059.TW,8996.TW,8996.TWO,ANT,AAPL,CRWD,CRWV,OKTA,PANW,SPCX,LITE,DELL,MRVL,AEHR,NET,BE,FORM,NBIS,STX,AAOI,COHR,APH,INTC,AXTI,LAM,LRCX,VSH,ALAB,000660.KS,005930.KS,6787.T,285A.T,4062.T,3110.T,6857.T,6981.T,BKCH,SHLD,FPX,BUG,CIBR,NLR,QTUM,QQQ,IVV,SPMO,XLV,XLP,XLF,XLI,COPX").split(",");
async function main() {
  for (const s of C) {
    try {
      const r = await fetch(`https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?range=1y&interval=1d`, { headers: H });
      const x: any = ((await r.json()) as any).chart?.result?.[0];
      if (!x) { console.log(`[cand] ${s.padEnd(10)} NOT FOUND (${r.status})`); continue; }
      const m = x.meta; const n = (x.timestamp ?? []).length;
      const nulls = (x.indicators.quote[0].close ?? []).slice(-10).filter((v: any) => v == null).length;
      console.log(`[cand] ${s.padEnd(10)} ${String(m.longName ?? m.shortName).slice(0, 40).padEnd(40)} ${m.currency} ${m.regularMarketPrice} n=${n} recentNulls=${nulls} tz=${m.exchangeTimezoneName}`);
    } catch (e) { console.log(`[cand] ${s} ERR ${e}`); }
    await new Promise((r) => setTimeout(r, 200));
  }
}
main().then(() => process.exit(0));
