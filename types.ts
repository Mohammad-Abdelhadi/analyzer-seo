export interface AnalysisResult {
  focus: string;
  seoTitle: string;
  metaDesc: string;
  excerpt: string;
  content: string;
  H1: string;
  H2s: string[];
  firstLine: string;
  totalWords: number;
  kwCount: number;
  density: number;
  seoStartOk: boolean;
  seoTitleLenOk: boolean;
  h1LenOk: boolean;
  metaHasKw: boolean;
  h1HasKw: boolean;
  h2HasKw: boolean;
  conclusionHasKw: boolean;
  punctProblems: boolean;
  densityOK: boolean;
  minCount: number;
  maxCount: number;
}

export const SAMPLE_TEMPLATE = `
<p>Focus keyword:<br>
Hail Damage Repair Fairfax</p>

<p>SEO Title:<br>
Hail Damage Repair Fairfax VA | Roof Repair & Replacement</p>

<p>Meta Description:<br>
Looking for the best roof hail damage repair Fairfax VA has to offer? Well, we’ve got you covered. So, call today for a free roof inspection.</p>

<p>Excerpt:<br>
Get the best hail damage repair Fairfax VA service with Michael & Son Roofing. So, our Fairfax roofing contractors will apply the best roof repairs and shingle replacement services to restore your roof’s health.</p>

<h1>Top-Rated Roof Hail Damage Repair Fairfax Northern Virginia</h1>
<p>Your best roof hail damage repair Fairfax VA services are just one call away with Michael & Son Roofing. As such, hail damage roof repair in Fairfax VA is crucial to maintaining your roof’s health.</p>
`;
