/** 診斷：檢查候選代碼在 Yahoo 是否存在、名稱、價格、歷史長度。SYMBOLS 以逗號分隔。 */
import "./_env";
const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36", Accept: "application/json" };
const C = (process.env.SYMBOLS ?? "^SP500-45,^SP500-40,^SP500-35,^SP500-25,^SP500-50,^SP500-20,^SP500-30,^SP500-10,^SP500-55,^SP500-60,^SP500-15,^GSPC").split(",");
async function main() {
  for (const s of C) {
    try {
      const r = await fetch(`https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?range=1y&interval=1d`, { headers: H });
      const x: any = ((await r.json()) as any).chart?.result?.[0];
      if (!x) { console.log(`[cand] ${s.padEnd(11)} NOT FOUND (${r.status})`); continue; }
      const m = x.meta; const ts: number[] = x.timestamp ?? []; const c = x.indicators.quote[0].close ?? [];
      const nulls = c.slice(-10).filter((v: any) => v == null).length;
      const last = ts.length ? new Date(ts[ts.length - 1] * 1000).toISOString().slice(0, 10) : "-";
      console.log(`[cand] ${s.padEnd(11)} ${String(m.longName ?? m.shortName).slice(0, 42).padEnd(42)} ${m.regularMarketPrice} prev=${c[c.length - 2]} n=${ts.length} last=${last} recentNulls=${nulls}`);
    } catch (e) { console.log(`[cand] ${s} ERR ${e}`); }
    await new Promise((r) => setTimeout(r, 200));
  }
}
main().then(() => process.exit(0));
