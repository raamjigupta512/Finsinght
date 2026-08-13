import { IndexData, StockPick, MarketBriefing, SectorInfo, RadarEvent } from '../types';

export const INITIAL_INDICES: IndexData[] = [
  { name: 'Nifty 50', value: 24631.75, change: 127.40, changePercent: 0.52, isUp: true, high: 24680.10, low: 24510.30 },
  { name: 'Sensex', value: 80845.20, change: 386.15, changePercent: 0.48, isUp: true, high: 80990.00, low: 80450.60 },
  { name: 'Bank Nifty', value: 48920.15, change: 345.20, changePercent: 0.71, isUp: true, high: 49050.40, low: 48580.00 },
  { name: 'Nifty IT', value: 38410.80, change: -120.50, changePercent: -0.31, isUp: false, high: 38700.00, low: 38320.10 },
  { name: 'Nifty Midcap 100', value: 57820.60, change: 482.30, changePercent: 0.84, isUp: true, high: 57950.00, low: 57300.00 },
];

export const TICKER_STOCKS = [
  { symbol: 'RELIANCE', price: 2980.50, change: '+1.24%', isUp: true },
  { symbol: 'TCS', price: 4210.10, change: '+0.89%', isUp: true },
  { symbol: 'INFY', price: 1840.30, change: '-0.45%', isUp: false },
  { symbol: 'HDFCBANK', price: 1680.00, change: '+0.62%', isUp: true },
  { symbol: 'ICICIBANK', price: 1245.80, change: '+1.05%', isUp: true },
  { symbol: 'SBIN', price: 842.20, change: '-0.18%', isUp: false },
  { symbol: 'BHARTIARTL', price: 1490.60, change: '+0.74%', isUp: true },
  { symbol: 'ITC', price: 495.10, change: '+0.31%', isUp: true },
  { symbol: 'LT', price: 3710.20, change: '+1.12%', isUp: true },
  { symbol: 'RRKABEL', price: 2602.00, change: '+2.10%', isUp: true },
  { symbol: 'KFINTECH', price: 936.00, change: '+1.85%', isUp: true },
  { symbol: 'BEL', price: 312.40, change: '+1.45%', isUp: true },
  { symbol: 'TATASTEEL', price: 168.90, change: '+2.30%', isUp: true },
];

export const STOCK_PICKS: StockPick[] = [
  {
    id: 'rrkabel',
    symbol: 'RRKABEL',
    name: 'RR Kabel Ltd.',
    reco: 'BUY',
    cmp: 2602,
    target: 2960,
    stopLoss: 2340,
    upside: '+14%',
    timeframe: '3-6M',
    sector: 'Capital Goods & Wires',
    marketCap: 'Mid Cap',
    pe: 42.5,
    roe: '18.4%',
    dividendYield: 0.85,
    week52High: 2850,
    week52Low: 1650,
    analyst: 'Motilal Oswal Research',
    summary: 'Strong Q1 performance with Wires & Cables segment delivering ~17% volume growth vs industry average of 10-12%. Management confident on reaching 10.5% margin threshold by FY28.',
    catalysts: [
      'Accelerating real estate construction and infrastructure spending in India.',
      'FMEG segment expected to reach breakeven point in FY27.',
      'Capacity expansion at Waghodia plant positioning for export demand.'
    ],
    risks: [
      'Fluctuations in copper and aluminum raw material prices.',
      'Slower distribution channel expansion in Southern regions.'
    ]
  },
  {
    id: 'kfintech',
    symbol: 'KFINTECH',
    name: 'KFin Technologies',
    reco: 'BUY',
    cmp: 936,
    target: 1150,
    stopLoss: 830,
    upside: '+23%',
    timeframe: '6-9M',
    sector: 'Financial Technology / RTA',
    marketCap: 'Mid Cap',
    pe: 38.2,
    roe: '24.1%',
    dividendYield: 0.95,
    week52High: 1040,
    week52Low: 610,
    analyst: 'ICICI Direct',
    summary: 'Market leader in mutual fund registry and transfer agency (RTA) services with expanding international footprint across South East Asia and the Middle East.',
    catalysts: [
      'Surging domestic SIP inflows hitting record monthly high in India.',
      'Higher margin alternative investment fund (AIF) administration business growing 35%+ YoY.',
      'New contracts in Southeast Asia driving non-domestic revenue share.'
    ],
    risks: [
      'Market drawdowns reducing overall AUM fee revenue.',
      'Regulatory caps on mutual fund TER (Total Expense Ratio).'
    ]
  },
  {
    id: 'hdfcbank',
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd.',
    reco: 'BUY',
    cmp: 1680,
    target: 1980,
    stopLoss: 1540,
    upside: '+18%',
    timeframe: '6-12M',
    sector: 'Banking',
    marketCap: 'Large Cap',
    pe: 18.1,
    roe: '16.8%',
    dividendYield: 1.25,
    week52High: 1794,
    week52Low: 1363,
    analyst: 'JP Morgan / Nomura',
    summary: 'Post-merger deposit accretion is catching up rapidly with credit growth. Margin compression cycle has bottomed out with Net Interest Margins (NIMs) stabilizing.',
    catalysts: [
      'Deposit growth outpacing credit growth, improving loan-to-deposit ratio.',
      'Normalization of credit cost and steady asset quality metrics.',
      'FII inflows returning to large-cap banking heavyweights.'
    ],
    risks: [
      'Intense deposit competition across systemic lenders.',
      'Macroeconomic slowdown dampening retail credit demand.'
    ]
  },
  {
    id: 'bel',
    symbol: 'BEL',
    name: 'Bharat Electronics',
    reco: 'BUY',
    cmp: 312,
    target: 375,
    stopLoss: 280,
    upside: '+20%',
    timeframe: '6-12M',
    sector: 'Defence Electronics',
    marketCap: 'Large Cap',
    pe: 45.6,
    roe: '26.5%',
    dividendYield: 1.65,
    week52High: 340,
    week52Low: 125,
    analyst: 'BofA Securities',
    summary: 'Navratna defence PSU with robust order book exceeding ₹76,000 Crore giving visibility for 4+ years. Beneficiary of indigenous defence manufacturing mandates.',
    catalysts: [
      'Orders for Akash Missile systems, Quick Reaction SAMs, and radar upgrades.',
      'Expanding non-defence portfolio including Smart City solutions and EV infrastructure.',
      'Zero debt balance sheet with strong return on capital.'
    ],
    risks: [
      'Delays in government order execution or budget allocations.',
      'Component supply chain lead time bottlenecks.'
    ]
  },
  {
    id: 'infosys',
    symbol: 'INFY',
    name: 'Infosys Ltd.',
    reco: 'HOLD',
    cmp: 1840,
    target: 1980,
    stopLoss: 1720,
    upside: '+7.6%',
    timeframe: '12M',
    sector: 'Information Technology',
    marketCap: 'Large Cap',
    pe: 27.3,
    roe: '31.2%',
    dividendYield: 2.85,
    week52High: 1990,
    week52Low: 1355,
    analyst: 'Goldman Sachs',
    summary: 'Tier-1 IT major showing resilience in large deal TCV wins, though discretionary tech spending in US BFSI and Retail sectors remains gradual in recovery.',
    catalysts: [
      'Large deal pipeline conversion in GenAI & Cloud transformations.',
      'Operational efficiency and utilization improvements driving margin defense.'
    ],
    risks: [
      'Slow recovery in discretionary IT budgets in North America and Europe.',
      'Wage inflation and pricing pressure on legacy maintenance contracts.'
    ]
  },
  {
    id: 'tatasteel',
    symbol: 'TATASTEEL',
    name: 'Tata Steel Ltd.',
    reco: 'BUY',
    cmp: 168,
    target: 198,
    stopLoss: 152,
    upside: '+17.8%',
    timeframe: '3-6M',
    sector: 'Metals & Mining',
    marketCap: 'Large Cap',
    pe: 19.8,
    roe: '12.5%',
    dividendYield: 2.15,
    week52High: 184,
    week52Low: 115,
    analyst: 'Jefferies',
    summary: 'Domestic steel demand remains robust backed by government infrastructure capex. UK operation restructuring reduces legacy cash drag significantly.',
    catalysts: [
      'Commissioning of 5MTPA Kalinganagar expansion adding high-margin capacity.',
      'UK Electric Arc Furnace transition lowering operational costs long-term.'
    ],
    risks: [
      'Chinese steel dumping pressing global spot steel realisations.',
      'Coking coal import price spikes.'
    ]
  }
];

export const BRIEFINGS: MarketBriefing[] = [
  {
    id: 'brief-1',
    title: 'Nifty reclaims 24,600; brokerage targets imply 20-27% upside',
    body: 'Nifty closed at 24,631.75, up 0.52%. Major global brokerages maintain strong bullish year-end targets: Jefferies 28,300, Goldman Sachs 29,000, and JP Morgan 30,000.',
    meta: 'Consensus estimates • 5 min read',
    sentiment: 'positive',
    category: 'Macro',
    readTime: '5 min read',
    source: 'Finsight Macro Desk',
    fullArticle: `Indian equity benchmarks continued their upward trajectory as domestic institutional liquidity effectively absorbed foreign portfolio outflows. Global investment banks have upgraded their year-end index projections:
    
- **Jefferies**: Target 28,300 driven by capital expenditure acceleration and earnings compounding.
- **Goldman Sachs**: Target 29,000 citing favorable demographic tailwinds and corporate deleveraging.
- **JP Morgan**: Target 30,000 based on structural domestic SIP participation and multi-year credit expansion.

Key institutional takeaways highlight that domestic mutual fund SIP flows have created a permanent liquidity cushion, reducing reliance on global risk sentiment.`
  },
  {
    id: 'brief-2',
    title: 'RR Kabel: Strong Q1FY27; revenue up 54% YoY',
    body: 'Wires & Cables segment delivered ~17% volume growth vs industry 10-12%. Management confident on achieving 10.5% C&W margins by FY28. FMEG break-even expected in FY27.',
    meta: 'Motilal Oswal Research • 8 min read',
    sentiment: 'positive',
    category: 'Earnings',
    readTime: '8 min read',
    source: 'Motilal Oswal Financial Services',
    fullArticle: `RR Kabel reported outstanding top-line execution in the recent quarter. Key highlights include:

- **Revenue**: Surge of 54% YoY supported by expanding B2B project order books and dealer network penetration.
- **Volume Growth**: 17% in Cables & Wires compared to industry benchmark of 10-12%.
- **Margin Guidance**: EBITDA margins in C&W expected to expand to 10.5% by FY28 supported by backward integration.
- **FMEG Turnaround**: The fast-moving electrical goods segment is narrowing loss run-rates with full operational breakeven targeted for FY27.`
  },
  {
    id: 'brief-3',
    title: 'RBI policy watch: Repo rate cuts expected in H2 2026',
    body: 'Bank of America expects repo rate to reach 5.0% by year-end. Domestic flows have absorbed record FII selling, but crude oil volatility above $95 could test short-term supports.',
    meta: 'Macro desk • 6 min read',
    sentiment: 'neutral',
    category: 'Macro',
    readTime: '6 min read',
    source: 'BofA Global Research',
    fullArticle: `Monetary policy stance remains focused on inflation alignment while fostering liquidity for private sector capex. Economic projections suggest:

1. **Rate Cut Trajectory**: Cumulative 50-75 bps repo rate cuts anticipated in H2 as CPI cools towards 4.0% core target.
2. **Liquidity Conditions**: Systemic banking liquidity is being managed proactively through open market operations (OMO).
3. **Risks**: Elevated global Brent crude benchmarks ($90-$95/bbl) remain the primary wild card for import-heavy items.`
  },
  {
    id: 'brief-4',
    title: 'Metals & Auto lead sector momentum in 3-month rotation',
    body: 'Relative strength indicators show Metals (RS +44%) and Automotive (RS +43%) pulling ahead of defensive FMCG and IT sectors as capital rotates into cyclical growth.',
    meta: 'Quantitative Strategy • 4 min read',
    sentiment: 'positive',
    category: 'Technical',
    readTime: '4 min read',
    source: 'Finsight Quant Desk',
    fullArticle: `Sector rotation analysis reveals an aggressive shift from defensive positioning towards cyclical beta play. 

Metals have re-rated following Chinese stimulus expectations and domestic infrastructure momentum, while Auto OEMs are benefiting from EV adoption curves and premiumization trends.`
  }
];

export const SECTORS: SectorInfo[] = [
  { id: 'metals', name: 'Metals', status: 'Hot', relativeStrength: 'RS +44%', rsValue: 44, topStocks: ['TATASTEEL', 'JINDALSTEL', 'HINDALCO'], description: 'Leading momentum backed by infrastructure demand and global commodity rebounds.' },
  { id: 'auto', name: 'Auto', status: 'Hot', relativeStrength: 'RS +43%', rsValue: 43, topStocks: ['M&M', 'TATAMOTORS', 'MARUTI'], description: 'Strong premium SUV demand and accelerating EV component adoption.' },
  { id: 'banking', name: 'Banking', status: 'Warm', relativeStrength: 'RS +19%', rsValue: 19, topStocks: ['HDFCBANK', 'ICICIBANK', 'AXISBANK'], description: 'Steady credit growth with improving deposit ratios and stable asset quality.' },
  { id: 'infra', name: 'Infrastructure', status: 'Warm', relativeStrength: 'RS +20%', rsValue: 20, topStocks: ['LT', 'PNCINFRA', 'KNRCON'], description: 'Multi-year order pipeline from highway construction, railways, and power grids.' },
  { id: 'it', name: 'IT', status: 'Turning', relativeStrength: 'RS +11%', rsValue: 11, topStocks: ['TCS', 'INFY', 'HCLTECH'], description: 'Discretionary spend bottoming out; AI & cloud migration deals driving TCVs.' },
  { id: 'pharma', name: 'Pharma', status: 'Warm', relativeStrength: 'RS +6.5%', rsValue: 6.5, topStocks: ['SUNPHARMA', 'CIPLA', 'DRREDDY'], description: 'Defensive cash-flows with pricing stability in US generics and domestic formulations.' },
  { id: 'realty', name: 'Finance & Realty', status: 'Emerging', relativeStrength: 'RS +7.3%', rsValue: 7.3, topStocks: ['DLF', 'LODHA', 'GODREJPROP'], description: 'Record residential housing pre-sales and luxury housing absorption.' },
  { id: 'fmcg', name: 'FMCG', status: 'Cold', relativeStrength: 'RS -2.1%', rsValue: -2.1, topStocks: ['HUL', 'ITC', 'NESTLEIND'], description: 'Subdued rural demand recovery and competition from regional unorganized brands.' },
  { id: 'media', name: 'Media', status: 'Cold', relativeStrength: 'RS -3.4%', rsValue: -3.4, topStocks: ['ZEEL', 'SUNTV', 'PVRINOX'], description: 'Digital ad spend migration and slow box-office revenue monetization.' },
];

export const RADAR_EVENTS: RadarEvent[] = [
  { id: 'ev-1', day: 12, month: 'Aug', title: 'CPI Inflation Data', desc: 'India CPI print expected at 4.2%. Below 4.0% could accelerate RBI cut bets.', impact: 'High', category: 'Macro' },
  { id: 'ev-2', day: 14, month: 'Aug', title: 'Q1 FY27 Earnings: TCS & Infosys', desc: 'IT majors report quarterly results. GenAI deal wins and hiring metrics in focus.', impact: 'High', category: 'Earnings' },
  { id: 'ev-3', day: 15, month: 'Aug', title: 'Independence Day — Markets Closed', desc: 'National Holiday. Equity, F&O, and Commodity segments closed.', impact: 'Medium', category: 'Holiday' },
  { id: 'ev-4', day: 18, month: 'Aug', title: 'US Federal Reserve FOMC Minutes', desc: 'Insights into US interest rate policy path and dollar index implications.', impact: 'High', category: 'Global' },
];

export const BROKERAGE_CONSENSUS = [
  { name: 'Jefferies', target: 28300, upside: '+14.9%' },
  { name: 'Goldman Sachs', target: 29000, upside: '+17.7%' },
  { name: 'Bank of America', target: 28800, upside: '+16.9%' },
  { name: 'Nomura', target: 29500, upside: '+19.8%' },
  { name: 'JP Morgan', target: 30000, upside: '+21.8%' },
];
