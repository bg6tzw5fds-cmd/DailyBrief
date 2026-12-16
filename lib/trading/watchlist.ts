/**
 * 投資晨報 · 行情觀察清單（客製版）
 *
 * 想新增／移除標的：照下面格式加一行或刪一行即可。
 *   symbol      → Yahoo Finance 代碼（台股上市加 .TW、上櫃加 .TWO）
 *   displayName → 晨報上顯示的中文名稱
 *   group       → 放在哪個分頁（見 AssetGroup）
 */
export type AssetGroup =
  | "index" // 全球主要指數
  | "taiwan" // 台股權值與台股 ETF
  | "ai-semi" // AI 與半導體個股
  | "etf" // 追蹤中的美股 ETF
  | "sector" // S&P 500 十一大類股（以 SPDR 類股 ETF 代表）
  | "commodity" // 商品（能源、貴金屬、工業金屬）
  | "rates-fx"; // 利率、匯率與波動率

export interface TickerDef {
  symbol: string; // Yahoo Finance symbol
  displayName: string; // 中文展示名
  displayNameEn?: string; // English display name (falls back to displayName if absent)
  group: AssetGroup;
}

export function getDisplayName(t: TickerDef, locale: "zh" | "en"): string {
  return locale === "en" ? (t.displayNameEn ?? t.displayName) : t.displayName;
}

const ASSET_GROUP_LABELS_ZH: Record<AssetGroup, string> = {
  index: "全球指數",
  taiwan: "台股",
  "ai-semi": "AI 與半導體",
  etf: "追蹤 ETF",
  sector: "S&P 500 類股",
  commodity: "商品",
  "rates-fx": "利率與匯率",
};

const ASSET_GROUP_LABELS_EN: Record<AssetGroup, string> = {
  index: "Global Indices",
  taiwan: "Taiwan",
  "ai-semi": "AI & Semis",
  etf: "ETF Watchlist",
  sector: "S&P 500 Sectors",
  commodity: "Commodities",
  "rates-fx": "Rates & FX",
};

export function getAssetGroupLabels(
  locale: "zh" | "en",
): Record<AssetGroup, string> {
  return locale === "en" ? ASSET_GROUP_LABELS_EN : ASSET_GROUP_LABELS_ZH;
}

export const ASSET_GROUP_ORDER: AssetGroup[] = [
  "index",
  "taiwan",
  "ai-semi",
  "etf",
  "sector",
  "commodity",
  "rates-fx",
];

export const WATCHLIST: TickerDef[] = [
  // === 全球主要指數 ===
  { symbol: "^GSPC", displayName: "S&P 500", group: "index" },
  { symbol: "^IXIC", displayName: "那斯達克綜合", displayNameEn: "Nasdaq Composite", group: "index" },
  { symbol: "^DJI", displayName: "道瓊工業", displayNameEn: "Dow Jones", group: "index" },
  { symbol: "^SOX", displayName: "費城半導體", displayNameEn: "PHLX Semiconductor", group: "index" },
  { symbol: "^RUT", displayName: "羅素 2000", displayNameEn: "Russell 2000", group: "index" },
  { symbol: "^TWII", displayName: "台股加權指數", displayNameEn: "TAIEX", group: "index" },
  { symbol: "^N225", displayName: "日經 225", displayNameEn: "Nikkei 225", group: "index" },
  { symbol: "^KS11", displayName: "韓國綜合", displayNameEn: "KOSPI", group: "index" },
  { symbol: "^HSI", displayName: "恒生指數", displayNameEn: "Hang Seng", group: "index" },
  { symbol: "^STOXX50E", displayName: "歐洲 STOXX 50", displayNameEn: "Euro STOXX 50", group: "index" },
  { symbol: "^STOXX", displayName: "歐洲 STOXX 600", displayNameEn: "STOXX Europe 600", group: "index" },
  { symbol: "^BSESN", displayName: "印度 SENSEX", displayNameEn: "BSE Sensex", group: "index" },
  { symbol: "000300.SS", displayName: "滬深 300", displayNameEn: "CSI 300", group: "index" },
  { symbol: "399006.SZ", displayName: "創業板指", displayNameEn: "ChiNext", group: "index" },

  // === 台股 ===
  { symbol: "2330.TW", displayName: "台積電", displayNameEn: "TSMC", group: "taiwan" },
  { symbol: "2317.TW", displayName: "鴻海", displayNameEn: "Hon Hai", group: "taiwan" },
  { symbol: "2454.TW", displayName: "聯發科", displayNameEn: "MediaTek", group: "taiwan" },
  { symbol: "2308.TW", displayName: "台達電", displayNameEn: "Delta Electronics", group: "taiwan" },
  { symbol: "2382.TW", displayName: "廣達", displayNameEn: "Quanta", group: "taiwan" },
  { symbol: "3711.TW", displayName: "日月光投控", displayNameEn: "ASE Technology", group: "taiwan" },
  { symbol: "0050.TW", displayName: "元大台灣50", displayNameEn: "Yuanta Taiwan 50", group: "taiwan" },
  { symbol: "3443.TW", displayName: "創意", displayNameEn: "GUC", group: "taiwan" },
  { symbol: "6223.TWO", displayName: "旺矽", displayNameEn: "MPI", group: "taiwan" },
  { symbol: "3037.TW", displayName: "欣興", displayNameEn: "Unimicron", group: "taiwan" },
  { symbol: "2368.TW", displayName: "金像電", displayNameEn: "Gold Circuit", group: "taiwan" },
  { symbol: "3017.TW", displayName: "奇鋐", displayNameEn: "AVC", group: "taiwan" },
  { symbol: "8046.TW", displayName: "南電", displayNameEn: "Nan Ya PCB", group: "taiwan" },
  { symbol: "2383.TW", displayName: "台光電", displayNameEn: "Elite Material", group: "taiwan" },
  { symbol: "3653.TW", displayName: "健策", displayNameEn: "Jentech", group: "taiwan" },
  { symbol: "2059.TW", displayName: "川湖", displayNameEn: "King Slide", group: "taiwan" },
  { symbol: "8996.TW", displayName: "高力", displayNameEn: "Kaori", group: "taiwan" },

  // === AI 與半導體 ===
  { symbol: "NVDA", displayName: "輝達 NVIDIA", displayNameEn: "Nvidia", group: "ai-semi" },
  { symbol: "TSM", displayName: "台積電 ADR", displayNameEn: "TSMC ADR", group: "ai-semi" },
  { symbol: "AVGO", displayName: "博通 Broadcom", displayNameEn: "Broadcom", group: "ai-semi" },
  { symbol: "AMD", displayName: "超微 AMD", displayNameEn: "AMD", group: "ai-semi" },
  { symbol: "ASML", displayName: "艾司摩爾 ASML", displayNameEn: "ASML", group: "ai-semi" },
  { symbol: "MU", displayName: "美光 Micron", displayNameEn: "Micron", group: "ai-semi" },
  { symbol: "SNDK", displayName: "Sandisk", group: "ai-semi" },
  { symbol: "MSFT", displayName: "微軟 Microsoft", displayNameEn: "Microsoft", group: "ai-semi" },
  { symbol: "GOOGL", displayName: "Alphabet", group: "ai-semi" },
  { symbol: "AMZN", displayName: "亞馬遜 Amazon", displayNameEn: "Amazon", group: "ai-semi" },
  { symbol: "META", displayName: "Meta", group: "ai-semi" },
  { symbol: "ORCL", displayName: "甲骨文 Oracle", displayNameEn: "Oracle", group: "ai-semi" },
  { symbol: "ANT", displayName: "Anthropic", group: "ai-semi" },
  { symbol: "AAPL", displayName: "蘋果 Apple", displayNameEn: "Apple", group: "ai-semi" },
  { symbol: "SPCX", displayName: "SpaceX", group: "ai-semi" },
  { symbol: "CRWV", displayName: "CoreWeave", group: "ai-semi" },
  { symbol: "NBIS", displayName: "Nebius", group: "ai-semi" },
  { symbol: "DELL", displayName: "戴爾 Dell", displayNameEn: "Dell", group: "ai-semi" },
  { symbol: "MRVL", displayName: "邁威爾 Marvell", displayNameEn: "Marvell", group: "ai-semi" },
  { symbol: "ALAB", displayName: "Astera Labs", group: "ai-semi" },
  { symbol: "INTC", displayName: "英特爾 Intel", displayNameEn: "Intel", group: "ai-semi" },
  { symbol: "STX", displayName: "希捷 Seagate", displayNameEn: "Seagate", group: "ai-semi" },
  { symbol: "LITE", displayName: "Lumentum", group: "ai-semi" },
  { symbol: "COHR", displayName: "Coherent", group: "ai-semi" },
  { symbol: "AAOI", displayName: "Applied Optoelectronics", group: "ai-semi" },
  { symbol: "AXTI", displayName: "AXT", group: "ai-semi" },
  { symbol: "APH", displayName: "安費諾 Amphenol", displayNameEn: "Amphenol", group: "ai-semi" },
  { symbol: "VSH", displayName: "威世 Vishay", displayNameEn: "Vishay", group: "ai-semi" },
  { symbol: "LRCX", displayName: "科林研發 Lam Research", displayNameEn: "Lam Research", group: "ai-semi" },
  { symbol: "FORM", displayName: "FormFactor", group: "ai-semi" },
  { symbol: "AEHR", displayName: "Aehr Test", group: "ai-semi" },
  { symbol: "BE", displayName: "Bloom Energy", group: "ai-semi" },
  { symbol: "CRWD", displayName: "CrowdStrike", group: "ai-semi" },
  { symbol: "PANW", displayName: "Palo Alto Networks", group: "ai-semi" },
  { symbol: "NET", displayName: "Cloudflare", group: "ai-semi" },
  { symbol: "OKTA", displayName: "Okta", group: "ai-semi" },
  { symbol: "000660.KS", displayName: "SK 海力士", displayNameEn: "SK hynix", group: "ai-semi" },
  { symbol: "005930.KS", displayName: "三星電子", displayNameEn: "Samsung Electronics", group: "ai-semi" },
  { symbol: "285A.T", displayName: "鎧俠 Kioxia", displayNameEn: "Kioxia", group: "ai-semi" },
  { symbol: "6857.T", displayName: "愛德萬測試 Advantest", displayNameEn: "Advantest", group: "ai-semi" },
  { symbol: "4062.T", displayName: "揖斐電 Ibiden", displayNameEn: "Ibiden", group: "ai-semi" },
  { symbol: "6787.T", displayName: "名幸電子 Meiko", displayNameEn: "Meiko Electronics", group: "ai-semi" },
  { symbol: "3110.T", displayName: "日東紡", displayNameEn: "Nitto Boseki", group: "ai-semi" },
  { symbol: "6981.T", displayName: "村田製作所", displayNameEn: "Murata", group: "ai-semi" },

  // === 追蹤中的 ETF ===
  { symbol: "SOXX", displayName: "SOXX 半導體", displayNameEn: "iShares Semiconductor", group: "etf" },
  { symbol: "PSI", displayName: "PSI 半導體動能", displayNameEn: "Invesco Semiconductors", group: "etf" },
  { symbol: "IGV", displayName: "IGV 軟體", displayNameEn: "iShares Software", group: "etf" },
  { symbol: "EWY", displayName: "EWY 南韓", displayNameEn: "iShares South Korea", group: "etf" },
  { symbol: "EMXC", displayName: "EMXC 新興市場(除中國)", displayNameEn: "EM ex-China", group: "etf" },
  { symbol: "GDX", displayName: "GDX 金礦股", displayNameEn: "Gold Miners", group: "etf" },
  { symbol: "OIH", displayName: "OIH 油服", displayNameEn: "Oil Services", group: "etf" },
  { symbol: "CRAK", displayName: "CRAK 煉油", displayNameEn: "Oil Refiners", group: "etf" },
  { symbol: "XME", displayName: "XME 金屬採礦", displayNameEn: "Metals & Mining", group: "etf" },
  { symbol: "MOO", displayName: "MOO 農業", displayNameEn: "Agribusiness", group: "etf" },
  { symbol: "FLOT", displayName: "FLOT 浮動利率債", displayNameEn: "Floating Rate Bond", group: "etf" },
  { symbol: "QQQ", displayName: "QQQ 那斯達克 100", displayNameEn: "Nasdaq-100", group: "etf" },
  { symbol: "IVV", displayName: "IVV 標普 500", displayNameEn: "S&P 500", group: "etf" },
  { symbol: "SPMO", displayName: "SPMO 標普 500 動能", displayNameEn: "S&P 500 Momentum", group: "etf" },
  { symbol: "FPX", displayName: "FPX 美國 IPO", displayNameEn: "US IPO", group: "etf" },
  { symbol: "QTUM", displayName: "QTUM 量子運算", displayNameEn: "Quantum Computing", group: "etf" },
  { symbol: "BUG", displayName: "BUG 資安", displayNameEn: "Cybersecurity", group: "etf" },
  { symbol: "CIBR", displayName: "CIBR 資安", displayNameEn: "Cybersecurity", group: "etf" },
  { symbol: "SHLD", displayName: "SHLD 國防科技", displayNameEn: "Defense Tech", group: "etf" },
  { symbol: "BKCH", displayName: "BKCH 區塊鏈", displayNameEn: "Blockchain", group: "etf" },
  { symbol: "NLR", displayName: "NLR 鈾與核能", displayNameEn: "Uranium & Nuclear", group: "etf" },
  { symbol: "COPX", displayName: "COPX 銅礦股", displayNameEn: "Copper Miners", group: "etf" },

  // === S&P 500 十一大類股（SPDR 類股 ETF，與類股指數走勢幾乎一致） ===
  { symbol: "XLK", displayName: "資訊科技 XLK", displayNameEn: "Information Technology (XLK)", group: "sector" },
  { symbol: "XLC", displayName: "通訊服務 XLC", displayNameEn: "Communication Services (XLC)", group: "sector" },
  { symbol: "XLY", displayName: "非必需消費 XLY", displayNameEn: "Consumer Discretionary (XLY)", group: "sector" },
  { symbol: "XLF", displayName: "金融 XLF", displayNameEn: "Financials (XLF)", group: "sector" },
  { symbol: "XLV", displayName: "醫療保健 XLV", displayNameEn: "Health Care (XLV)", group: "sector" },
  { symbol: "XLI", displayName: "工業 XLI", displayNameEn: "Industrials (XLI)", group: "sector" },
  { symbol: "XLP", displayName: "必需消費 XLP", displayNameEn: "Consumer Staples (XLP)", group: "sector" },
  { symbol: "XLE", displayName: "能源 XLE", displayNameEn: "Energy (XLE)", group: "sector" },
  { symbol: "XLB", displayName: "原物料 XLB", displayNameEn: "Materials (XLB)", group: "sector" },
  { symbol: "XLU", displayName: "公用事業 XLU", displayNameEn: "Utilities (XLU)", group: "sector" },
  { symbol: "XLRE", displayName: "不動產 XLRE", displayNameEn: "Real Estate (XLRE)", group: "sector" },

  // === 商品 ===
  { symbol: "BZ=F", displayName: "Brent 原油", displayNameEn: "Brent Crude", group: "commodity" },
  { symbol: "CL=F", displayName: "WTI 原油", displayNameEn: "WTI Crude", group: "commodity" },
  { symbol: "NG=F", displayName: "美國天然氣", displayNameEn: "Natural Gas", group: "commodity" },
  { symbol: "GC=F", displayName: "黃金", displayNameEn: "Gold", group: "commodity" },
  { symbol: "SI=F", displayName: "白銀", displayNameEn: "Silver", group: "commodity" },
  { symbol: "HG=F", displayName: "銅", displayNameEn: "Copper", group: "commodity" },

  // === 利率、匯率與波動率 ===
  { symbol: "^IRX", displayName: "美國 3 個月國庫券殖利率 (%)", displayNameEn: "13W T-Bill Yield (%)", group: "rates-fx" },
  { symbol: "^FVX", displayName: "美國 5 年期公債殖利率 (%)", displayNameEn: "5Y Treasury Yield (%)", group: "rates-fx" },
  { symbol: "^TNX", displayName: "美國 10 年期公債殖利率 (%)", displayNameEn: "10Y Treasury Yield (%)", group: "rates-fx" },
  { symbol: "^TYX", displayName: "美國 30 年期公債殖利率 (%)", displayNameEn: "30Y Treasury Yield (%)", group: "rates-fx" },
  { symbol: "^VIX", displayName: "VIX 恐慌指數", displayNameEn: "VIX (Volatility)", group: "rates-fx" },
  { symbol: "DX-Y.NYB", displayName: "美元指數 DXY", displayNameEn: "DXY (US Dollar Index)", group: "rates-fx" },
  { symbol: "TWD=X", displayName: "美元 / 新台幣", displayNameEn: "USD / TWD", group: "rates-fx" },
  { symbol: "JPY=X", displayName: "美元 / 日圓", displayNameEn: "USD / JPY", group: "rates-fx" },
  { symbol: "EURUSD=X", displayName: "歐元 / 美元", displayNameEn: "EUR / USD", group: "rates-fx" },
];

/**
 * 晨報首頁「收盤快照」要顯示的代表性標的（順序即顯示順序）。
 */
export const SNAPSHOT_SYMBOLS: string[] = [
  "^GSPC",
  "^IXIC",
  "^SOX",
  "^TWII",
  "^STOXX",
  "^BSESN",
  "000300.SS",
  "399006.SZ",
  "2330.TW",
  "^TNX",
  "DX-Y.NYB",
  "TWD=X",
  "BZ=F",
  "GC=F",
  "^VIX",
];
