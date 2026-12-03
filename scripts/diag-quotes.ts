/** 診斷：A 股指數各資料來源。 */
import "./_env";
import { fetchTickerData } from "../lib/trading/yahoo";
const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36" };
async function main() {
  for (const u of ["https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=1.000300&fields1=f1&fields2=f51,f53&klt=101&fqt=0&beg=20261120&end=20500101",
                   "https://33.push2his.eastmoney.com/api/qt/stock/kline/get?secid=1.000300&fields1=f1&fields2=f51,f53&klt=101&fqt=0&beg=20261120&end=20500101",
                   "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh000300,day,,,5,"]) {
    try { const r = await fetch(u, { headers: H, signal: AbortSignal.timeout(15000) }); console.log(`[cn-src] ${r.status} ${(await r.text()).slice(0, 220)}`); }
    catch (e) { console.log(`[cn-src] ERR ${u.slice(8, 40)} ${e}`); }
  }
  for (const s of ["000300.SS", "399006.SZ"]) {
    const d = await fetchTickerData(s);
    console.log(`[cn] ${s} n=${d?.candles.length} last=${d?.candles.at(-1)?.date.toISOString().slice(0, 10)} close=${d?.candles.at(-1)?.close} prev=${d?.candles.at(-2)?.close}`);
  }
}
main().then(() => process.exit(0));
