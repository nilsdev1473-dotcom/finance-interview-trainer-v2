export type FinanceQuestion = {
  id: number;
  category: 'Valuation' | 'Accounting' | 'M&A' | 'Markets';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  rubric: string;
  isComplex: boolean;
};

export const QUESTIONS: FinanceQuestion[] = [
  // ─── VALUATION: 1–25 ───────────────────────────────────────────────────────
  // Easy: 1–8
  {
    id: 1,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'What is the P/E ratio and how is it used in equity valuation?',
    rubric:
      'Should define P/E as market price per share divided by EPS; explain trailing vs. forward P/E; note it reflects how much investors pay per dollar of earnings; higher P/E may imply growth expectations; limitations include sensitivity to accounting policies and not useful for negative-earnings companies.',
    isComplex: false,
  },
  {
    id: 2,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'Define Enterprise Value (EV) and explain how it differs from equity value.',
    rubric:
      'EV = market cap + total debt + preferred stock + minority interest – cash; represents total value of the business to all capital providers; equity value is the residual claim of common shareholders; EV is capital-structure neutral and used for operational comparisons across companies.',
    isComplex: false,
  },
  {
    id: 3,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'What are the three main methodologies used to value a company?',
    rubric:
      'The three are: (1) Comparable Company Analysis using trading multiples; (2) Precedent Transactions Analysis using deal multiples; (3) Discounted Cash Flow (DCF) analysis using intrinsic value. Should note that in practice all three are used together to build a valuation "football field" range.',
    isComplex: false,
  },
  {
    id: 4,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'What does EV/EBITDA measure and why is it commonly used in M&A?',
    rubric:
      'EV/EBITDA measures enterprise value relative to operating earnings before non-cash and non-recurring items; capital-structure neutral allowing comparison across companies with different leverage; EBITDA is a proxy for operating cash flow; widely used in M&A because it reflects what an acquirer pays for the business regardless of financing.',
    isComplex: false,
  },
  {
    id: 5,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'What is the difference between book value and market value of equity?',
    rubric:
      'Book value is the accounting value of equity on the balance sheet (assets minus liabilities); market value is what the market prices equity at (shares × current price); they differ due to intangible assets not on balance sheet, growth expectations, and accumulated accounting adjustments; price-to-book ratio (P/B) is a key metric comparing them.',
    isComplex: false,
  },
  {
    id: 6,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'How is market capitalization calculated and what does it represent?',
    rubric:
      'Market cap = shares outstanding × current share price; represents the total market value of a company\'s equity; different from enterprise value as it excludes debt and cash; is a "snapshot" valuation at a point in time; useful for sizing a company and for computing equity-based multiples like P/E.',
    isComplex: false,
  },
  {
    id: 7,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'What is a comparable company analysis (comps) and what multiples are typically used?',
    rubric:
      'Comps selects a peer group of publicly traded companies similar in business, size, geography, and growth profile; applies their trading multiples (EV/EBITDA, EV/Revenue, P/E, P/FCF) to the subject company\'s financials; provides a "market-based" relative valuation; benefits from real-time data but may include noise from market sentiment.',
    isComplex: false,
  },
  {
    id: 8,
    category: 'Valuation',
    difficulty: 'Easy',
    question: 'When would you pay a premium to book value to acquire a company?',
    rubric:
      'A premium to book value is justified when: target generates ROE above cost of equity; has valuable off-balance-sheet intangibles (brands, patents, relationships); strong earnings power not reflected in assets; growth opportunities; synergies from combination. The premium represents the acquirer\'s view of economic goodwill beyond accounting book value.',
    isComplex: false,
  },

  // Medium: 9–18
  {
    id: 9,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'Walk me through how you would build a comparable company analysis from scratch.',
    rubric:
      'Steps: (1) define company via business description, industry, geography; (2) screen for peers by revenue size, EBITDA margin, growth rate; (3) collect financials — LTM, NTM; (4) calculate key multiples (EV/EBITDA, EV/Revenue, P/E); (5) apply median or 25th/75th percentile to subject; (6) sensitize for different peer sets; note normalization of one-time items and calendarization.',
    isComplex: false,
  },
  {
    id: 10,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'What are the pros and cons of using P/E versus EV/EBITDA for valuation?',
    rubric:
      'P/E: easy to compute, widely followed, reflects equity owner perspective, but distorted by leverage, tax rates, and non-cash charges. EV/EBITDA: capital-structure neutral, easier peer comparison, but excludes capex needs and working capital changes; EBITDA can overstate cash generation for capex-heavy businesses. Should discuss when each is more appropriate.',
    isComplex: false,
  },
  {
    id: 11,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'Why might a company trade at a premium to its peer group multiples?',
    rubric:
      'Premiums arise from: superior revenue growth or margin profile; dominant market position or competitive moat; proven management track record; lower business risk or more predictable cash flows; high-quality balance sheet; catalyst optionality (M&A, spin-off, regulatory approval); investor enthusiasm or sector rotation. Should identify which factors apply in context.',
    isComplex: false,
  },
  {
    id: 12,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'How do you select comparable companies for a valuation analysis, and what criteria do you use?',
    rubric:
      'Criteria: same industry/sub-industry; similar business model and revenue mix; comparable size (revenue, EBITDA, market cap); similar geographies; similar growth and profitability profile; ideally same capital intensity. In practice, rarely find perfect comps — must explain differences via size or growth adjustments; document selection rationale.',
    isComplex: false,
  },
  {
    id: 13,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'What is the difference between trailing and forward multiples, and when do you use each?',
    rubric:
      'Trailing (LTM) multiples use historical financials — more reliable since actuals; forward multiples use projected (NTM) earnings — better for fast-growing companies. Trailing useful when the company recently had earnings inflection; forward multiples more relevant for cyclicals or high-growth companies; consensus estimates from broker models used for forward. Both should be shown for completeness.',
    isComplex: false,
  },
  {
    id: 14,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'How does a company\'s leverage affect equity value versus enterprise value in a valuation?',
    rubric:
      'EV is capital-structure neutral — adding debt increases EV but offsetting cash. Equity value = EV – net debt; same EV but different debt levels give very different equity values. High leverage amplifies equity returns in upsides but creates downside risk; EV/EBITDA multiples are similar across leverage levels while P/E differs significantly. Levered comps require adjustment when comparing to unlevered peers.',
    isComplex: false,
  },
  {
    id: 15,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'What is the Gordon Growth Model and when is it used in valuation?',
    rubric:
      'GGM values a company as: Dividends / (r – g), where r = required return and g = perpetual growth rate; used for stable, mature dividend-paying companies; commonly used to calculate terminal value in a DCF; assumes constant growth in perpetuity; sensitive to small changes in g; typically used for utilities, REITs, financial companies. Should note its limitations for high-growth or no-dividend companies.',
    isComplex: false,
  },
  {
    id: 16,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'How would you value a company with negative EBITDA?',
    rubric:
      'EV/EBITDA not applicable; alternatives include: Revenue multiples (EV/Revenue), gross profit multiples, user/subscriber multiples for tech; DCF using projected future profitability; transaction comparables for early-stage sectors; Sum-of-the-parts for assets. Must understand path to profitability and model when normalized earnings begin; higher discount rates to reflect execution risk.',
    isComplex: false,
  },
  {
    id: 17,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'What is a valuation football field chart and what information does it convey?',
    rubric:
      'A football field chart shows value ranges from multiple methodologies side by side as horizontal bars; typically shows comps, precedent transactions, DCF, and LBO implied values; allows visual comparison of outputs; highlights which methods give higher vs. lower values; the "field" includes a current share price bar for reference; used in fairness opinions and pitch books to show range of value.',
    isComplex: false,
  },
  {
    id: 18,
    category: 'Valuation',
    difficulty: 'Medium',
    question: 'How do anticipated synergies affect the acquisition price in a comparable company analysis?',
    rubric:
      'A buyer willing to pay for synergies will pay a premium above standalone comps value; synergies include cost savings (headcount, overlap) and revenue synergies (cross-sell, pricing power); synergy-adjusted comps show the acquirer\'s maximum willingness to pay; sell-side banker argues synergies support higher valuation; buy-side argues synergies to be created not already priced in; key to keep synergy value with acquirer.',
    isComplex: false,
  },

  // Hard: 19–25
  {
    id: 19,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'Walk me through a full DCF analysis step by step.',
    rubric:
      'Steps: (1) project free cash flows 5–10 years (EBIT × (1-t) + D&A – Capex – ΔNWC); (2) calculate WACC as blended cost of capital; (3) discount FCFs to present value; (4) calculate terminal value via Gordon Growth Model or exit multiple; (5) discount terminal value to present; (6) sum PV of FCFs + PV of TV; (7) add cash, subtract debt to get equity value; sensitize WACC and growth rate.',
    isComplex: true,
  },
  {
    id: 20,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'How do you calculate WACC and what are each of its components?',
    rubric:
      'WACC = (E/V × Re) + (D/V × Rd × (1-T)); E=equity value, D=debt value, V=E+D; Re = cost of equity via CAPM (Rf + β × ERP); Rd = pre-tax cost of debt from market yield or credit spread; T = marginal tax rate for interest tax shield; weights should be market-value based; must re-lever beta for target capital structure; note WACC reflects blended required return of all capital providers.',
    isComplex: true,
  },
  {
    id: 21,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'What are the two methods to calculate terminal value in a DCF, and when would you use each?',
    rubric:
      'Gordon Growth Model: TV = FCF × (1+g) / (WACC – g); assumes perpetual stable growth; good for stable businesses; sensitive to g assumption. Exit Multiple Method: TV = LTM EBITDA × selected EV/EBITDA multiple; anchors to current market multiples; risk of circular logic in M&A context. Best practice: use both and triangulate; TV typically represents 60–80% of total DCF value so assumptions matter greatly.',
    isComplex: true,
  },
  {
    id: 22,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'How do precedent transactions differ from comparable company analysis, and when does each yield a higher value?',
    rubric:
      'Precedent transactions: use deal multiples from M&A transactions including control premium (20–40%); reflect what buyers actually paid; use historical deal data (may be stale); include synergy value. Comps: use current trading multiples without control premium; real-time market data; no transaction certainty. Precedents usually yield higher values due to control premium; in hot markets comps may exceed precedents if PE multiples expanded.',
    isComplex: true,
  },
  {
    id: 23,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'How does the choice of discount rate affect DCF valuation, and how would you sensitize it?',
    rubric:
      'Higher discount rate = lower PV of future cash flows = lower valuation; 1% change in WACC can swing value 20–30%+ in long-duration assets; to sensitize: build a 2D table varying WACC (±200bps) vs. terminal growth rate (±100bps); show implied share prices or EV at each intersection; key inputs driving WACC sensitivity are beta, equity risk premium, and debt spread; must justify WACC components rigorously to bankers and investors.',
    isComplex: true,
  },
  {
    id: 24,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'What is the relationship between terminal value and total DCF enterprise value, and what risks does this create?',
    rubric:
      'Terminal value (TV) often represents 60–80%+ of total DCF enterprise value for mature businesses; this creates model risk as small changes in terminal growth rate or exit multiple drastically change total value; risk of overconfidence in long-range projections that are inherently uncertain; mitigants: use conservative growth assumptions, cross-check with exit multiple method, conduct sensitivity analysis; heavy TV dependence signals the DCF is largely a terminal value exercise.',
    isComplex: true,
  },
  {
    id: 25,
    category: 'Valuation',
    difficulty: 'Hard',
    question: 'When would you use a sum-of-the-parts (SOTP) valuation versus a standard DCF, and how do you construct one?',
    rubric:
      'SOTP is appropriate for diversified conglomerates, holding companies, or multi-segment businesses where different segments have different risk/growth profiles and comparable companies. Construction: (1) segment each business unit separately; (2) apply appropriate valuation methodology per segment (DCF or multiple); (3) sum segment values; (4) apply holding company discount (10–20% for diversification complexity); (5) add corporate assets/liabilities. SOTP often reveals "conglomerate discount" vs. pure-play peers.',
    isComplex: true,
  },

  // ─── ACCOUNTING: 26–50 ─────────────────────────────────────────────────────
  // Easy: 26–33
  {
    id: 26,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'Walk me through the three financial statements and how they are linked.',
    rubric:
      'Income Statement: revenues, expenses, net income; Cash Flow Statement: starts with net income, adjusts for non-cash items and working capital changes, investing, financing; Balance Sheet: assets = liabilities + equity. Links: net income flows from IS to retained earnings on BS; depreciation added back in CFO; capex on CF reduces PP&E on BS; debt repayments on CFF reduce liabilities on BS.',
    isComplex: false,
  },
  {
    id: 27,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is EBITDA and why is it used as a proxy for operating cash flow?',
    rubric:
      'EBITDA = Earnings Before Interest, Taxes, Depreciation & Amortization; adds back non-cash D&A and removes financing/tax effects to show operating profitability; capital-structure neutral; used as operating cash flow proxy because D&A is non-cash; limitations: excludes capex, working capital changes — does not equal free cash flow; better proxy for high-fixed-cost industries where D&A is large.',
    isComplex: false,
  },
  {
    id: 28,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'Walk me through the effect of a $10M depreciation expense on the three financial statements.',
    rubric:
      'Income Statement: EBITDA unchanged, EBIT falls $10M, pre-tax income falls $10M, net income falls $6M (at 40% tax); Cash Flow Statement: net income down $6M but add back $10M non-cash depreciation → CFO up $4M; Balance Sheet: PP&E down $10M (net of tax: retained earnings down $6M, deferred tax liability down $4M). Must trace all three statements correctly.',
    isComplex: false,
  },
  {
    id: 29,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is working capital and why does it matter for cash flow analysis?',
    rubric:
      'Working capital = current assets – current liabilities (typically operating: AR + Inventory – AP); measures short-term operational liquidity; increase in WC is a use of cash (AR/inventory build); decrease is a source of cash; companies that collect cash before paying suppliers have negative WC (Amazon, supermarkets) — a funding advantage; high WC needs reduce free cash flow available to investors.',
    isComplex: false,
  },
  {
    id: 30,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is the difference between gross profit and operating profit (EBIT)?',
    rubric:
      'Gross profit = revenue – COGS (direct costs of producing goods/services); gross margin reflects production efficiency; EBIT = gross profit – operating expenses (SG&A, R&D, D&A); reflects total operating profitability including overhead; gross margin relevant for manufacturing efficiency; EBIT margin relevant for overall operating leverage. Both important for understanding margin structure and scalability.',
    isComplex: false,
  },
  {
    id: 31,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is accounts receivable and how does it flow through the financial statements?',
    rubric:
      'AR = revenue recognized but not yet collected; on balance sheet as current asset; increase in AR (more credit sales) reduces operating cash flow — revenue recognized but cash not received; decrease in AR (collections) increases cash flow. In CFO: Δ AR is subtracted when AR increases. Companies with high AR relative to revenue may have collection issues; DSO (Days Sales Outstanding) measures efficiency.',
    isComplex: false,
  },
  {
    id: 32,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is goodwill and where does it appear on the financial statements?',
    rubric:
      'Goodwill is the excess of purchase price over fair value of acquired net identifiable assets in an M&A transaction; appears on the acquirer\'s balance sheet as a long-term asset; not amortized under US GAAP (but tested annually for impairment); impairment writes down goodwill and creates non-cash charge through income statement; reflects overpayment risk; in precedent transactions, high goodwill may indicate aggressive pricing.',
    isComplex: false,
  },
  {
    id: 33,
    category: 'Accounting',
    difficulty: 'Easy',
    question: 'What is the difference between GAAP and non-GAAP earnings, and why do companies report both?',
    rubric:
      'GAAP earnings follow standardized accounting rules; non-GAAP (adjusted) earnings exclude items management considers non-recurring: stock-based comp, restructuring charges, M&A transaction costs, amortization of acquired intangibles. Companies argue non-GAAP better reflects ongoing operations; investors must scrutinize what is excluded; SEC requires GAAP to be presented equally; risk of abuse — companies can exclude recurring costs and inflate perceived profitability.',
    isComplex: false,
  },

  // Medium: 34–43
  {
    id: 34,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'How do you normalize earnings for a company with significant one-time charges?',
    rubric:
      'Review 3–5 years of financials to identify non-recurring items: restructuring, litigation, M&A costs, gains/losses on asset sales, write-downs; adjust earnings (add back one-time costs or remove one-time gains); test if charges truly are one-time or recurring pattern; use normalized EBIT/EBITDA for valuation multiples; document each adjustment; note that excessive "normalization" can mask underlying business deterioration.',
    isComplex: false,
  },
  {
    id: 35,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'What is deferred revenue and how does it affect the financial statements?',
    rubric:
      'Deferred revenue is cash received before revenue is earned (subscriptions, annual contracts); on BS as a current liability; recognized as revenue when obligation is fulfilled over time; increase in deferred revenue is a source of cash in CFO (cash collected but not yet revenue); SaaS companies with annual pre-payments benefit from favorable working capital. Reversal of deferred revenue occurs when service is delivered — reduces liability, increases revenue.',
    isComplex: false,
  },
  {
    id: 36,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'How does a change in net working capital affect cash flow from operations?',
    rubric:
      'Increase in current assets (AR, inventory) = use of cash = negative impact on CFO; increase in current liabilities (AP, accrued expenses) = source of cash = positive impact on CFO. Net working capital increase = negative CFO impact (Δ WC is subtracted); decreasing AR or building payables accelerates cash; important for LBO analysis where WC management drives cash conversion; should explain sign convention clearly.',
    isComplex: false,
  },
  {
    id: 37,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'What is the difference between cash and accrual accounting, and which is used in financial reporting?',
    rubric:
      'Cash accounting: record revenues/expenses when cash is received/paid; simpler, used by small businesses; can distort timing. Accrual accounting: record revenues when earned, expenses when incurred, regardless of cash timing; required by GAAP for public companies; provides more accurate picture of economic activity; creates accounts receivable, accounts payable, deferred items; cash flow statement then reconciles accrual income to actual cash movement.',
    isComplex: false,
  },
  {
    id: 38,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'How do you calculate unlevered free cash flow (UFCF) starting from EBITDA?',
    rubric:
      'UFCF = EBITDA – Taxes on EBIT – Capital Expenditures – Increase in Net Working Capital; or: EBIT × (1 – tax rate) + D&A – Capex – Δ NWC; "unlevered" because it excludes interest expense and is independent of capital structure; this is the FCF used in a DCF analysis discounted at WACC; net income is not the right starting point for UFCF because it includes interest which is capital-structure dependent.',
    isComplex: false,
  },
  {
    id: 39,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'What is the difference between operating leverage and financial leverage?',
    rubric:
      'Operating leverage: ratio of fixed to variable costs; high fixed costs mean revenue increases flow disproportionately to profit (airlines, software); measured by contribution margin and DOL (% EBIT change / % revenue change). Financial leverage: use of debt in capital structure to amplify equity returns; measured by D/E ratio or interest coverage; both amplify returns in good times and losses in downturns; a company can have high operating AND financial leverage — very risky combination.',
    isComplex: false,
  },
  {
    id: 40,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'How does stock-based compensation (SBC) flow through the three financial statements?',
    rubric:
      'Income Statement: SBC is an expense, reduces operating income and net income; Cash Flow: added back to net income in CFO (non-cash); Balance Sheet: increases equity (APIC) for the grant; dilution: share count increases over time as options vest and are exercised. Note: SBC is real economic cost to shareholders (dilution) even though non-cash; companies that add it back to "adjusted EBITDA" are obscuring true cost of compensation.',
    isComplex: false,
  },
  {
    id: 41,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'What is a deferred tax asset (DTA) and what are common circumstances that create one?',
    rubric:
      'DTA arises when a company has paid more tax than recognized on its income statement or will pay less tax in the future; common causes: net operating loss carryforwards, accelerated depreciation for tax vs. straight-line for books, warranty reserves deductible when paid vs. when accrued. DTA is an asset on the balance sheet; requires valuation allowance if realization uncertain; can signal past losses or aggressive tax planning.',
    isComplex: false,
  },
  {
    id: 42,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'How does amortization of acquired intangibles affect key valuation metrics after an acquisition?',
    rubric:
      'Acquired intangibles (customer relationships, trade names, technology) are amortized under purchase price allocation; amortization is an income statement expense reducing GAAP net income and EBIT; but does NOT reduce EBITDA (since amortization is added back); creates divergence between GAAP EPS and cash EPS; investors and analysts often use "cash-adjusted" or EV/EBITDA metrics to exclude this distortion; important when comparing acquired vs. organic companies.',
    isComplex: false,
  },
  {
    id: 43,
    category: 'Accounting',
    difficulty: 'Medium',
    question: 'What is the quick ratio, how is it calculated, and how does it differ from the current ratio?',
    rubric:
      'Quick ratio = (Cash + Short-term Investments + AR) / Current Liabilities; excludes inventory (less liquid) and prepaid expenses; better measure of immediate liquidity than current ratio which includes all current assets; current ratio = Current Assets / Current Liabilities; quick ratio below 1.0 may signal liquidity risk; retailers typically have low quick ratios due to large inventory; banks focus on quick liquidity metrics for credit analysis.',
    isComplex: false,
  },

  // Hard: 44–50
  {
    id: 44,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'How does a leveraged recapitalization affect a company\'s financial statements and credit metrics?',
    rubric:
      'In a leveraged recap, the company borrows significant debt and returns cash to shareholders via special dividend or buyback; BS: cash increases then decreases (paid out), debt increases, equity decreases (potentially negative); IS: higher interest expense reduces EBT and net income; CFS: financing inflows from new debt, outflows from distribution; credit metrics worsen (D/EBITDA rises, ICR falls); equity value may initially rise if recap implies confidence in cash flows; management aligns incentives with remaining equity.',
    isComplex: false,
  },
  {
    id: 45,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'What is a capitalization table and how does it change when new shares are issued to investors?',
    rubric:
      'Cap table shows ownership percentages, share classes, and economic/voting rights for all shareholders; when new shares issued: pre-money valuation established, new shares created at negotiated price, existing shareholders are diluted proportionally; must track fully diluted shares (common + preferred on as-converted basis + options + warrants); anti-dilution provisions (broad/narrow-based weighted average vs. full ratchet) protect existing investors from down rounds; cap table models are critical for Series A/B venture rounds.',
    isComplex: true,
  },
  {
    id: 46,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'How do convertible notes affect a company\'s cap table at conversion?',
    rubric:
      'Convertible notes convert to equity at a discount to next round price (typically 20%) or at a valuation cap; at conversion, new shares issued to note holders, diluting existing shareholders; principal + accrued interest converts, increasing share count; the discount/cap creates uncertainty in fully diluted share count pre-conversion; accounting: note is debt pre-conversion, becomes equity upon conversion; sophisticated investors model different conversion scenarios to understand ownership outcomes.',
    isComplex: true,
  },
  {
    id: 47,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'Walk through the accounting for an acquisition using purchase price allocation (PPA).',
    rubric:
      'PPA: fair value all acquired assets and liabilities; identifiable intangibles (customer relationships, IP, brand) valued separately at fair value; net tangible assets revalued; excess of purchase price over fair value of net assets = goodwill; tangible assets revalued to FV on acquirer BS; intangibles amortized over useful life; goodwill not amortized but tested for impairment annually; deferred tax liabilities created on step-up of assets; process requires third-party valuation for intangibles.',
    isComplex: false,
  },
  {
    id: 48,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'How do pension liabilities affect enterprise value calculations in an acquisition?',
    rubric:
      'Underfunded pension obligations are treated like debt in EV bridge — subtract from EV to get equity value; pension deficit = projected benefit obligation minus fair value of plan assets; can be material in industrial companies and airlines; GAAP requires funded status on BS; acquirer assumes these obligations at close; must adjust for tax shield on pension contributions; also consider OPEB (post-retirement medical benefits); key in due diligence for traditional manufacturers.',
    isComplex: false,
  },
  {
    id: 49,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'What are off-balance-sheet items and how do they affect credit and valuation analysis?',
    rubric:
      'Off-balance-sheet items: operating leases (pre-ASC 842), take-or-pay contracts, factored receivables, synthetic leases, unconsolidated JV debt; after ASC 842 (2019), operating leases now on balance sheet; analysts traditionally capitalize operating leases (8x annual rent) to compare companies; synthetic or VIE structures may hide true leverage; credit analysis must include off-BS obligations for true leverage picture; debt-like commitments should be included in EV bridge.',
    isComplex: false,
  },
  {
    id: 50,
    category: 'Accounting',
    difficulty: 'Hard',
    question: 'How do you handle minority interest when calculating enterprise value, and why is it necessary?',
    rubric:
      'When a parent consolidates a subsidiary where it owns less than 100%, 100% of subsidiary revenues/EBITDA are consolidated; but minority shareholders own a portion of the equity. To use EV/EBITDA: include 100% of EBITDA in denominator; add minority interest market value to EV in numerator (alongside market cap and debt, minus cash); if minority not included in EV, multiple is understated; per IFRS/GAAP minority appears in equity section but is not parent company equity.',
    isComplex: false,
  },

  // ─── M&A: 51–75 ─────────────────────────────────────────────────────────────
  // Easy: 51–58
  {
    id: 51,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What are the primary strategic reasons companies pursue M&A transactions?',
    rubric:
      'Key reasons: (1) strategic fit — enter new markets, geographies, products; (2) synergies — cost savings, revenue growth; (3) scale economies; (4) acquire talent/technology; (5) eliminate competition; (6) vertical integration; (7) financial (cheap debt, tax benefits, PE roll-up). Should distinguish value-creating vs. empire-building M&A; note CEO hubris and market timing as common pitfalls.',
    isComplex: false,
  },
  {
    id: 52,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is the difference between a merger and an acquisition from a legal and financial perspective?',
    rubric:
      'Merger: two companies combine into new legal entity (true merger of equals); both boards and shareholders approve; Acquisition: one company (acquirer) purchases another (target), target ceases to exist or becomes subsidiary; "merger" is often used loosely for both; financial modeling is similar; legal structure affects tax treatment (asset vs. stock deal), assumption of liabilities, regulatory process, and shareholder approvals required.',
    isComplex: false,
  },
  {
    id: 53,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is the difference between a stock-for-stock merger and a cash acquisition?',
    rubric:
      'Cash acquisition: target shareholders receive cash — immediate certainty of value; acquirer uses cash or debt; target shareholders may have capital gains tax event. Stock deal: target shareholders receive acquirer shares — tax-free reorganization possible; target shareholders participate in future upside/downside of combined entity; requires valuation of acquirer stock; exchange ratio is key negotiated term. Mix of cash and stock most common; each has different risk-sharing implications.',
    isComplex: false,
  },
  {
    id: 54,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is due diligence in an M&A transaction and what key areas does it cover?',
    rubric:
      'Due diligence is the buyer\'s comprehensive investigation of the target before finalizing a transaction; key areas: financial (quality of earnings, audits, normalized EBITDA), legal (contracts, litigation, IP), commercial (market position, customer concentration, competitive dynamics), tax (structure, obligations, carryforwards), HR (key personnel, benefit plans), technology (IT systems, cybersecurity), regulatory (approvals needed). Goal: validate assumptions and identify issues that affect price or structure.',
    isComplex: false,
  },
  {
    id: 55,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What are synergies in M&A and what are the two main types?',
    rubric:
      'Synergies are value created by combining two companies that neither could achieve alone. Two main types: (1) Cost synergies — eliminate duplicate functions (overlapping HQ, sales, operations), achieve purchasing scale, rationalize supply chain; easier to quantify and achieve; (2) Revenue synergies — cross-sell products to combined customer base, enter new markets, pricing power; harder to achieve and less credible to forecast. Rule of thumb: achieve 50–75% of cost synergies, much less of revenue synergies.',
    isComplex: false,
  },
  {
    id: 56,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is a fairness opinion and when is it used in an M&A transaction?',
    rubric:
      'A fairness opinion is a letter from an investment bank to a company\'s board of directors stating that the proposed transaction price is fair from a financial point of view; required by boards to fulfill fiduciary duty; particularly important for related-party transactions or where conflicts exist; bank analyzes comps, precedents, DCF, and forms opinion; protects directors from shareholder litigation; the board can still reject a deal even with a fairness opinion; may be seen as rubber-stamp if bank also advises on the deal.',
    isComplex: false,
  },
  {
    id: 57,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is the difference between buy-side and sell-side M&A advisory?',
    rubric:
      'Buy-side advisory: banker advises the acquirer; helps identify targets, conduct due diligence, develop valuation and negotiation strategy, structure financing; goal is to acquire at lowest price with best terms. Sell-side advisory: banker advises the seller; runs auction process or targeted outreach, maximizes sale price, prepares marketing materials and data room, negotiates terms. Fee structures differ: sell-side is larger success fee (% of transaction value), buy-side often smaller. Conflicts arise when bank advises both sides.',
    isComplex: false,
  },
  {
    id: 58,
    category: 'M&A',
    difficulty: 'Easy',
    question: 'What is an earnout provision in an M&A deal and when is it used?',
    rubric:
      'Earnout: contingent future payment to sellers based on target company achieving specific performance milestones post-close (revenue, EBITDA, product launch, regulatory approval); used to bridge valuation gap between buyer and seller when there is disagreement on future performance; seller gets upside if company performs; buyer protected if it underperforms; creates ongoing incentive for seller management to deliver; disputes common — metrics must be precisely defined; often indicates uncertainty about business quality.',
    isComplex: false,
  },

  // Medium: 59–68
  {
    id: 59,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'How do you calculate whether an acquisition is accretive or dilutive to EPS?',
    rubric:
      'EPS accretion/dilution compares combined pro forma EPS to acquirer standalone EPS. Steps: (1) calculate purchase price and financing mix; (2) determine incremental income: target net income + synergies – transaction costs – additional D&A from PPA; (3) subtract after-tax interest expense on new debt or add interest income lost on cash; (4) if stock deal, add new shares issued; (5) pro forma EPS = (acquirer NI + incremental income) / new diluted share count; accretive if pro forma EPS > standalone EPS.',
    isComplex: true,
  },
  {
    id: 60,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'What factors determine whether an acquisition will be accretive or dilutive to the acquirer\'s EPS?',
    rubric:
      'Key factors: (1) relative P/E ratios — acquiring at lower multiple than acquirer P/E is accretive without synergies; (2) deal financing — cash/debt deals more likely accretive than all-stock; (3) synergies — cost and revenue synergies offset deal costs; (4) transaction costs and acquisition premium; (5) amortization of acquired intangibles; (6) interest rate on acquisition financing vs. target earnings yield. IRR vs. WACC is the more important test than EPS for value creation.',
    isComplex: true,
  },
  {
    id: 61,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'Walk me through the structure and key outputs of a merger model.',
    rubric:
      'A merger model: (1) standalone acquirer and target income statements; (2) deal assumptions: purchase price, financing mix (cash/debt/stock), exchange ratio; (3) combine income statements; (4) add synergies (phased in over 2–3 years); (5) apply PPA — D&A step-up, goodwill created; (6) compute pro forma interest expense/income from deal financing; (7) calculate pro forma EPS; (8) compare to standalone EPS for accretion/dilution; (9) sensitize on synergies and premium to find break-even.',
    isComplex: true,
  },
  {
    id: 62,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'What are the key differences between a strategic buyer and a financial buyer in an M&A context?',
    rubric:
      'Strategic buyer: a company in the same or adjacent industry; can realize operating synergies; uses strategic balance sheet and corporate debt; often pays higher multiples due to synergy value; long-term hold intent; synergy-adjusted acquisition premium justified. Financial buyer (PE): fund that acquires for financial return; uses leveraged capital structure to enhance returns; no operating synergies; exit in 4–7 years; requires standalone business quality; returns driven by leverage paydown, multiple expansion, and EBITDA growth.',
    isComplex: false,
  },
  {
    id: 63,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'How do you determine the appropriate purchase price in a leveraged buyout?',
    rubric:
      'LBO purchase price must generate target IRR (typically 20–25% for PE) given assumed leverage and exit multiple. Work backwards: (1) model operating performance over hold period (3–7 years); (2) assume exit EV/EBITDA multiple; (3) determine debt repayment from FCF; (4) solve for entry price that yields target IRR at target leverage (typically 4–6x EBITDA); (5) sensitize price vs. IRR table; maximum price = highest premium with minimum acceptable IRR; PE firms rarely pay above 10x EBITDA unless high-conviction on growth.',
    isComplex: true,
  },
  {
    id: 64,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'What is a break-up fee (termination fee) and how does it protect parties in an M&A transaction?',
    rubric:
      'Break-up fee paid by the target to the buyer if target walks away or accepts a higher competing bid (reverse breakup fee paid by buyer if deal fails due to buyer breach or financing failure); typically 2–4% of deal value; protects buyer from investing in due diligence for a deal that does not close; gives target flexibility to accept superior offer if it materializes after signing; negotiating the fee level is a key deal point; materially larger reverse break-up fees (10%+) in deals with regulatory risk.',
    isComplex: false,
  },
  {
    id: 65,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'How are synergies typically valued and allocated between buyer and seller in an M&A deal?',
    rubric:
      'Synergies valued via PV of after-tax cost savings and revenue uplifts discounted at WACC; buyer aims to keep synergy value (not pay it away in premium); seller argues synergies justify higher price; in competitive auctions, sellers capture more synergy value through premium; rule of thumb: control premium (20–40%) reflects average synergy sharing; buy-side advisors argue synergies are "to be created" by buyer so should remain with buyer; cost synergies with clear line-item support are more credible.',
    isComplex: false,
  },
  {
    id: 66,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'What is a reverse merger (shell company merger) and when is it used as an alternative to an IPO?',
    rubric:
      'Reverse merger: private company merges with publicly listed shell company, becoming public without traditional IPO process; faster and cheaper than IPO; avoids S-1 registration process; can access public markets in weak IPO conditions; risks: shell may have liabilities/baggage; less institutional investor scrutiny; lower-quality investor base; SPACs (Special Purpose Acquisition Companies) are a modernized version with dedicated capital; SEC scrutinizes reverse mergers for disclosure quality.',
    isComplex: false,
  },
  {
    id: 67,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'How does the deal financing mix (cash vs. stock) affect EPS accretion/dilution for the acquirer?',
    rubric:
      'Cash/debt deal: no new shares issued so no dilution to share count; interest expense on debt reduces pro forma net income; accretive if target earnings yield > after-tax interest rate. Stock deal: new shares issued to target shareholders dilutes EPS; accretive only if acquirer P/E > implied acquisition P/E (multiple arbitrage). Mixed deal: combination; generally cash is more dilutive to share count but interest reduces income. In low interest rate environments, debt financing favors accretion; high P/E acquirers favor stock currency.',
    isComplex: true,
  },
  {
    id: 68,
    category: 'M&A',
    difficulty: 'Medium',
    question: 'What is a merger of equals (MOE) and how does it differ from a traditional acquisition?',
    rubric:
      'MOE: two comparable-sized companies combine with roughly 50/50 ownership; typically all-stock transaction; no control premium paid; both sets of shareholders own new combined company; joint CEO announcements common (and often unstable); no goodwill in pooling (now purchase accounting required); both boards approve as equals; in reality rarely truly equal — one side usually has more negotiating leverage; recent examples: Sprint/T-Mobile, United/Continental; cultural integration is major risk.',
    isComplex: false,
  },

  // Hard: 69–75
  {
    id: 69,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'Walk me through a full leveraged buyout (LBO) model and its key value drivers.',
    rubric:
      'LBO model: (1) determine entry EV and equity/debt split (leverage 4–6x EBITDA); (2) model operating performance with revenue growth, margin improvement; (3) annual FCF applied to debt repayment; (4) exit after 4–7 years at assumed EV/EBITDA multiple; (5) calculate exit equity value: EV – remaining debt; (6) solve for IRR on initial equity investment. Key value drivers: (a) EBITDA growth; (b) margin improvement; (c) debt paydown from FCF; (d) multiple expansion (buy low, sell high); (e) strategic improvements/add-ons.',
    isComplex: true,
  },
  {
    id: 70,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'How do you calculate IRR in an LBO and what does it indicate about returns?',
    rubric:
      'IRR is the discount rate that makes NPV of all equity cash flows zero; in LBO: initial outflow is equity invested at close; inflows are equity proceeds at exit (plus any interim dividends); IRR calculation: solve for r in: Equity Invested = Exit Equity / (1+r)^n; target IRR for PE is typically 20–25%+ to justify illiquidity and leverage risk; IRR can be misleadingly inflated by short hold periods or large upfront leverage; MOIC (money-on-invested-capital) is complementary metric for absolute return.',
    isComplex: true,
  },
  {
    id: 71,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'What characteristics make an ideal LBO candidate?',
    rubric:
      'Ideal LBO candidate: (1) stable, predictable FCF to service debt; (2) strong market position with pricing power; (3) low capital intensity (limited capex needs); (4) low cyclicality; (5) potential for operational improvement (margin expansion); (6) strong management team or identifiable replacements; (7) clear exit opportunities (strategic buyers, IPO); (8) asset-light business model; (9) fragmented market with acquisition targets for roll-up; (10) reasonable entry valuation leaving room for multiple expansion. Avoid highly cyclical, capex-heavy, or rapidly disrupted businesses.',
    isComplex: true,
  },
  {
    id: 72,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'How do you model and quantify synergies in a full merger model?',
    rubric:
      'Model synergies: (1) identify line-item cost synergies with specific categories (overlapping headcount, duplicate facilities, purchasing savings); (2) phase in over integration period (Y1: 25%, Y2: 75%, Y3: 100%); (3) one-time costs to achieve (restructuring charges, system integration); (4) revenue synergies separately with lower probability weighting (50%); (5) tax-affect synergies; (6) NPV of synergies used to justify premium; sensitize with synergy realization % scenarios; compare net synergy PV to control premium paid.',
    isComplex: true,
  },
  {
    id: 73,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'How does the acquisition premium affect post-merger EPS and what is the break-even synergy level?',
    rubric:
      'Higher premium increases purchase price → more goodwill, more shares issued (stock deal) or more debt (cash deal); more D&A step-up from PPA reduces pro forma earnings; break-even synergies = the synergy level at which pro forma EPS = standalone EPS; in Excel: build merger model, set EPS accretion/dilution cell = 0, use Goal Seek or Data Table on synergy assumption. Rule: every 5% increase in premium requires ~$X in synergies to remain breakeven — this tests whether the deal thesis is realistic.',
    isComplex: true,
  },
  {
    id: 74,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'What is a leveraged recapitalization and how does it differ from a traditional LBO?',
    rubric:
      'Leveraged recap: existing public company takes on significant debt and pays special dividend to shareholders, remaining public; LBO: PE firm takes the company private, using debt to finance entire acquisition. Key differences: recap does not transfer ownership, company stays public; LBO involves full ownership transfer; recap shareholders keep upside but also bear new leverage risk; LBO aligns PE incentives with equity value creation. Both create highly leveraged capital structures — similar credit risk. Recaps used defensively against hostile bidders.',
    isComplex: true,
  },
  {
    id: 75,
    category: 'M&A',
    difficulty: 'Hard',
    question: 'Walk me through how you would conduct a precedent transactions analysis for an M&A advisory engagement.',
    rubric:
      'Steps: (1) screen for comparable deals (same industry, deal type, size, timeframe — typically last 5–10 years); (2) gather transaction data: announcement date, deal value, EV, EBITDA, revenue; (3) calculate deal multiples (EV/EBITDA, EV/Revenue); (4) note LTM vs. NTM metrics at time of announcement; (5) identify control premium to public market pre-announcement; (6) apply median/quartile multiples to target; (7) note market conditions at time of transactions (cycle adjustments); key databases: Bloomberg, Capital IQ, MergerMarket.',
    isComplex: true,
  },

  // ─── MARKETS: 76–100 ────────────────────────────────────────────────────────
  // Easy: 76–83
  {
    id: 76,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is the difference between primary and secondary capital markets?',
    rubric:
      'Primary market: companies issue new securities to raise capital (IPO, follow-on offerings, bond issuances); proceeds go to the issuer; investment banks underwrite and distribute. Secondary market: investors trade existing securities among themselves (NYSE, NASDAQ, OTC); company receives no proceeds; provides liquidity for investors; secondary market pricing informs primary market valuations. Capital markets are only "primary" at issuance; all subsequent trading is secondary.',
    isComplex: false,
  },
  {
    id: 77,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What are the main asset classes and how do they differ in terms of risk and return?',
    rubric:
      'Main asset classes: (1) Equities — ownership, higher risk/return, residual claim; (2) Fixed Income — contractual cash flows, lower risk, priority claim; (3) Cash/Equivalents — highest liquidity, lowest return; (4) Real Assets — commodities, real estate, infrastructure, inflation hedge; (5) Alternatives — PE, hedge funds, less liquid. Risk-return generally: equities > high-yield bonds > investment-grade bonds > cash. Correlation across assets provides portfolio diversification benefits.',
    isComplex: false,
  },
  {
    id: 78,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is a yield curve and what does its shape indicate about economic expectations?',
    rubric:
      'Yield curve plots interest rates of bonds with the same credit quality across different maturities; normal: upward sloping (short rates < long rates) — healthy growth expectations; inverted: short rates > long rates — historically predicts recession; flat: transition between states. Key rate: 2-year/10-year spread is widely watched; inverted curves preceded every US recession in past 50 years; Fed controls short end via fed funds rate; long end driven by growth/inflation expectations and supply/demand.',
    isComplex: false,
  },
  {
    id: 79,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is the difference between equity and debt as financing instruments?',
    rubric:
      'Equity: represents ownership; no contractual obligation to pay; residual claim in bankruptcy; dividends discretionary; no maturity date; return driven by appreciation and dividends. Debt: contractual obligation to pay interest and principal; priority claim in bankruptcy; failure to pay = default; maturity date; lower cost than equity (tax deductible interest, lower risk to holder). From company perspective: debt is cheaper but creates financial risk; optimal capital structure balances tax benefit of debt vs. financial distress costs.',
    isComplex: false,
  },
  {
    id: 80,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is market beta and what does it measure in portfolio analysis?',
    rubric:
      'Beta measures sensitivity of a stock\'s returns to market returns; beta = 1.0 moves with the market; beta > 1 is more volatile than market (tech stocks); beta < 1 is less volatile (utilities, consumer staples); beta < 0 is negatively correlated (gold sometimes). Used in CAPM: Re = Rf + β × ERP; systematic risk that cannot be diversified away; calculated via regression of stock vs. index returns (typically 2–5 years of monthly data). Levered beta reflects current capital structure; unlevered beta strips out financial leverage.',
    isComplex: false,
  },
  {
    id: 81,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is the risk-free rate and how is it determined in financial models?',
    rubric:
      'Risk-free rate is the return on a theoretically risk-free investment with no default or reinvestment risk; in practice, US 10-year Treasury yield is used for USD-denominated valuations; reflects time value of money without any risk premium; used as base rate in CAPM and WACC calculations; current rate environment matters significantly: higher risk-free rates increase WACC and reduce DCF valuations; should match duration of investment being valued (long-term investments use 10-year).',
    isComplex: false,
  },
  {
    id: 82,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What defines a bull market versus a bear market?',
    rubric:
      'Bull market: sustained rise of 20%+ from a recent low; characterized by investor optimism, rising corporate earnings, low unemployment; typically lasts 2–5 years. Bear market: decline of 20%+ from a recent high; characterized by pessimism, economic slowdown, rising unemployment; historically shorter duration than bull markets. Corrections (10–20% decline) are common within bull markets. Investors should avoid timing market perfectly — "time in the market" vs. "timing the market."',
    isComplex: false,
  },
  {
    id: 83,
    category: 'Markets',
    difficulty: 'Easy',
    question: 'What is short selling and what risks does it create for the investor?',
    rubric:
      'Short selling: borrowing shares, selling them, hoping to buy back at lower price and return shares at a profit; profits when stock falls, loses when stock rises. Unique risks: unlimited loss potential (stock can rise infinitely); borrowing costs and dividends must be paid; short squeeze occurs when heavy shorting forces short sellers to cover simultaneously, driving price higher (GameStop 2021). Used for hedging or speculation; regulatory scrutiny in market stress; short sellers play important role in price discovery and exposing fraud.',
    isComplex: false,
  },

  // Medium: 84–93
  {
    id: 84,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'What is the efficient market hypothesis (EMH) and what are its three forms?',
    rubric:
      'EMH states that asset prices reflect all available information; three forms: (1) Weak form: prices reflect all historical price/volume data — technical analysis has no edge; (2) Semi-strong form: prices reflect all public information — fundamental analysis has no edge; (3) Strong form: prices reflect all public and private information — even insiders cannot beat market consistently. Practical reality: markets are not perfectly efficient; anomalies exist (momentum, value premium); institutional traders exploit temporary mispricings before they are arbitraged away.',
    isComplex: false,
  },
  {
    id: 85,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'How does a change in interest rates affect bond prices and what is duration?',
    rubric:
      'Inverse relationship: rising rates → falling bond prices; falling rates → rising bond prices. Duration measures the sensitivity: a bond with 7-year duration loses ~7% for each 100bps rate increase. Duration = weighted average time to receive cash flows; longer duration = more rate sensitive; zero-coupon bonds have duration equal to maturity; coupon bonds have shorter duration than maturity. Modified duration = Macaulay duration / (1 + yield) — used for price sensitivity calculation.',
    isComplex: false,
  },
  {
    id: 86,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'Explain the Capital Asset Pricing Model (CAPM) and its key assumptions.',
    rubric:
      'CAPM: E(R) = Rf + β × (Rm – Rf); expected return = risk-free rate + beta × equity risk premium; theoretically, only systematic risk is compensated since unsystematic risk can be diversified away. Key assumptions: investors are rational and risk-averse; markets are perfect (no taxes, transaction costs, short-selling constraints); investors hold the same expectations; only single-period investment; criticized because beta alone does not fully explain returns (Fama-French factors add size and value); still widely used in WACC calculations.',
    isComplex: false,
  },
  {
    id: 87,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'How does inflation affect equity valuations and which sectors are most impacted?',
    rubric:
      'Inflation raises discount rates (WACC/required returns) → reduces PV of future cash flows → lower P/E multiples; also compresses margins if input cost increases outpace pricing power. Sectors hurt by inflation: long-duration growth stocks (high P/E — far-future cash flows most affected), utilities, REITs (fixed income-like). Sectors benefiting: energy, materials (pricing power), banks (net interest margin), commodities. Real assets (real estate, commodities) are traditional inflation hedges. Post-COVID inflation showed value vs. growth rotation.',
    isComplex: false,
  },
  {
    id: 88,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'What is the VIX and how is it used as a market indicator?',
    rubric:
      'VIX (CBOE Volatility Index) measures 30-day implied volatility of S&P 500 options; calculated from options prices across multiple strikes and expirations; often called the "fear gauge"; VIX below 20 = calm market; 20–30 = moderate concern; above 30 = high fear/volatility; peaked above 80 during COVID and 2008. Inverse relationship with S&P 500 — spikes during selloffs. Used by traders for hedging (buying VIX calls as portfolio insurance); term structure of VIX (contango vs. backwardation) also informative.',
    isComplex: false,
  },
  {
    id: 89,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'What are credit default swaps (CDS) and how are they used in credit markets?',
    rubric:
      'CDS is a financial derivative where protection buyer pays periodic premium to protection seller; if reference entity defaults, seller compensates buyer for loss. Provides: (1) credit risk hedging for bond holders; (2) speculative exposure to credit risk without owning bonds; (3) price discovery for corporate and sovereign credit risk. CDS spreads widen as perceived default risk increases; sovereign CDS used in European debt crisis (Greece). Systemic risks: 2008 AIG used CDS as counterparty without adequate capital; concentrated counterparty exposure creates systemic contagion.',
    isComplex: false,
  },
  {
    id: 90,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'How do Federal Reserve interest rate decisions affect equity markets?',
    rubric:
      'Fed funds rate affects: (1) risk-free rate → WACC → equity valuations via DCF; (2) borrowing costs for companies → earnings; (3) consumer spending (mortgages, credit); (4) dollar strength via carry effects → multinational earnings. Rate cuts: lower discount rates → higher valuations, "money moves to equities"; rate hikes: higher rates → lower valuations, bonds more attractive. Market reaction depends on whether decision is expected or surprise. Forward guidance often more important than single decision. "Don\'t fight the Fed" is classic Wall Street adage.',
    isComplex: false,
  },
  {
    id: 91,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'What is the relationship between yield curve shape and economic cycles?',
    rubric:
      'Early expansion: steepening yield curve as short rates fall (Fed easing) and long rates rise on growth expectations. Late cycle: flattening as Fed hikes short rates. Inversion: short > long = recession signal; historically accurate predictor (6–18 month lag); inverted because market expects future rate cuts as economy slows. Recovery: bull steepening as short rates cut. The 2-year vs. 10-year spread is most widely watched. Note: yield curve inversion in 2006 predicted 2008 crisis; in 2022 predicted the slowdown; not foolproof but historically reliable.',
    isComplex: false,
  },
  {
    id: 92,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'What is a carry trade in currency markets and what risks does it involve?',
    rubric:
      'Carry trade: borrow in low-interest-rate currency, invest in high-interest-rate currency to capture the interest rate differential (carry); historically: borrow JPY or CHF, invest in AUD or EM currencies. Profits from: (1) interest rate differential; (2) potential currency appreciation. Risks: (1) sudden currency reversal wipes out carry accumulated over months; (2) "carry crash" — in risk-off environments, all carry trades unwind simultaneously creating violent moves; (3) leverage amplifies losses. 2008 JPY carry unwind caused massive USD/JPY moves.',
    isComplex: false,
  },
  {
    id: 93,
    category: 'Markets',
    difficulty: 'Medium',
    question: 'How does currency risk affect international investment portfolios and how is it managed?',
    rubric:
      'Currency risk (FX risk): changes in exchange rates affect returns on foreign investments when converted back to home currency; can enhance or erode returns independent of underlying asset performance. Management: (1) natural hedging — match assets and liabilities in same currency; (2) forward contracts — lock in exchange rate for future date; (3) currency options — asymmetric protection; (4) currency-hedged ETFs. Costs: hedging costs reflect interest rate differential; USD investors hedging EUR assets pay/receive based on US/EU rate differential. Most long-term institutional investors partially or fully hedge FX in developed market bonds.',
    isComplex: false,
  },

  // Hard: 94–100
  {
    id: 94,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'How do you calculate WACC for a private company without market-based equity data?',
    rubric:
      'Steps: (1) identify comparable public companies; (2) calculate their levered betas; (3) unlever betas using Hamada equation: βU = βL / (1 + (1-T)(D/E)); (4) average unlevered betas; (5) re-lever for target company\'s capital structure: βL = βU × (1 + (1-T)(D/E)); (6) apply CAPM for cost of equity; (7) estimate cost of debt from comparable credit spreads or private lending rates; (8) use target capital structure for weights. Additional adjustments: size premium for small private companies; specific company risk premium if needed.',
    isComplex: true,
  },
  {
    id: 95,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'What is the difference between systematic and unsystematic risk, and how does portfolio theory address each?',
    rubric:
      'Systematic (market) risk: macroeconomic risk affecting all assets — cannot be diversified away; measured by beta; compensated by equity risk premium. Unsystematic (idiosyncratic) risk: company or sector-specific risk — can be eliminated through diversification across uncorrelated assets. Modern Portfolio Theory (Markowitz): optimal portfolio maximizes return for given risk level; efficient frontier plots best risk/return combinations; CAPM extends by saying only systematic risk is compensated; Sharpe ratio measures excess return per unit of total risk; in well-diversified portfolios, only systematic risk remains.',
    isComplex: false,
  },
  {
    id: 96,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'How does the DCF valuation framework apply to fixed income securities?',
    rubric:
      'Bond valuation = PV of all future cash flows discounted at required yield; price = Σ(coupon/(1+r)^t) + par/(1+r)^n. Discount rate is the required yield reflecting credit risk, duration, and market rates. Duration as sensitivity measure is the first derivative of price with respect to yield (dP/P ≈ -Duration × Δy). Same DCF logic as equity but cash flows are contractual (more certain); yield-to-maturity is the IRR of bond cash flows. Spread over Treasuries reflects credit premium for default risk. Rising rates lower bond prices just as higher WACC lowers DCF equity values.',
    isComplex: true,
  },
  {
    id: 97,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'What is convexity in fixed income and why does it matter for bond portfolio management?',
    rubric:
      'Convexity is the second derivative of bond price with respect to yield — measures curvature of price-yield relationship; duration understates price increase when rates fall and overstates price decrease when rates rise; convexity corrects for this: ΔP/P ≈ -D × Δy + ½ × Convexity × (Δy)². Higher convexity is beneficial: for same duration, higher convexity bonds outperform in both rate rallies and selloffs. Callable bonds have negative convexity (at low rates, call option depresses price appreciation). Portfolio managers use convexity to fine-tune risk in large rate moves.',
    isComplex: false,
  },
  {
    id: 98,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'How do derivatives (interest rate swaps, options) affect a company\'s effective cost of capital?',
    rubric:
      'Interest rate swaps: company with floating-rate debt can swap to fixed to reduce rate uncertainty — changes effective cost of debt; receiving fixed/paying floating reduces cost when floating rates fall. Options/caps: interest rate cap limits max floating rate paid; reduces worst-case cost of debt. FX derivatives: cross-currency swaps alter effective currency of debt obligations. Derivatives affect debt covenants and accounting (fair value mark-to-market under IFRS/ASC 815); must consider counterparty credit risk; well-structured hedging program can reduce WACC volatility and lower effective cost of capital over time.',
    isComplex: false,
  },
  {
    id: 99,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'What is merger arbitrage and how does this hedge fund strategy generate returns?',
    rubric:
      'Merger arb: after a deal announcement, target stock trades at a discount to offer price (arb spread) reflecting deal risk and time value; arb funds buy target at market, short acquirer in stock deals; profit if deal closes (capture spread); loss if deal breaks (target stock falls to pre-announcement level). Returns driven by: deal probability assessment, regulatory risk, financing risk, timeline. Risks: deal break risk is asymmetric — loss >> gain; tail risk in market stress when multiple deals break simultaneously. Spread reflects: risk-free rate + deal break probability × loss amount. Alpha comes from superior deal probability assessment.',
    isComplex: true,
  },
  {
    id: 100,
    category: 'Markets',
    difficulty: 'Hard',
    question: 'How does leverage affect expected returns and risk in a portfolio context?',
    rubric:
      'Leverage amplifies both returns and losses; for a portfolio: E(R_L) = E(R_P) + (E(R_P) – r_f) × leverage ratio; σ_L = σ_P × (1 + leverage ratio). Sharpe ratio is unchanged by leverage in theory (CAPM world) since both return and risk scale proportionally; but in practice: borrowing costs increase with leverage, margin calls can force liquidation at worst time, tail risk non-linear. Risk-parity funds use leverage to equalize risk contribution across asset classes. Hedge funds typically use 1–10x gross leverage; bank prop desks historically used 30–40x. 2008 demonstrated systemic risk when deleveraging creates procyclical selloffs.',
    isComplex: false,
  },
];

export function getRandomQuestions(n: number, categories?: string[]): FinanceQuestion[] {
  const pool = categories
    ? QUESTIONS.filter((q) => categories.includes(q.category))
    : QUESTIONS;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, shuffled.length));
}

export function getQuestionsByCategory(cat: string): FinanceQuestion[] {
  return QUESTIONS.filter((q) => q.category === cat);
}

export function getComplexQuestions(): FinanceQuestion[] {
  return QUESTIONS.filter((q) => q.isComplex);
}
