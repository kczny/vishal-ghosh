import type { MotifId } from '../components/CaseMotif';
import type { FlowStage } from '../components/SystemFlow';

export interface RewrittenCase {
  id: string;
  company: string;
  title: string;
  result: string;
  /** One-line teaser shown before "Read more". */
  lead: string;
  /** Two sentences: what was wrong. */
  problem: string;
  /** Three sentences: what I built and what it achieved. */
  output: string;
  motif: MotifId;
  flow: FlowStage[];
}

export const REWRITTEN_CASES: Record<string, RewrittenCase> = {
  'o9-forecasting': {
    id: 'o9-forecasting',
    company: 'o9 Solutions',
    title: 'Demand forecasting with statistical models',
    result: 'Forecasts planners can understand and adjust',
    lead: 'Statistical demand forecasts that planners can read, tune and trust.',
    problem:
      'Planners needed demand forecasts they could understand and adjust, not a black box. Regulatory changes and supply disruptions also left noise in the demand history.',
    output:
      'I talked with clients about what they needed and worked on statistical forecasting models that planners could tune. I backtested the results and compared them with the existing baseline. The result is a forecast that planners can explain and adjust.',
    motif: 'sliders',
    flow: [
      { title: 'Client needs', note: 'What planners must see and control', tools: ['Client discussions'] },
      { title: 'Demand history', note: 'Disruption noise removed', tools: ['Data cleaning'] },
      { title: 'Statistical models', note: 'Settings that planners can tune', tools: ['Time series'] },
      { title: 'Backtest', note: 'Compared with the existing baseline', tools: ['Backtesting'] },
      { title: 'Growth correction', note: 'Year-on-year growth limits keep the forecast in line with the last two years', tools: ['Post-processing', 'YoY thresholds'] },
      { title: 'Planner forecast', note: 'Easy to explain and adjust', tools: ['o9 Solutions'] },
    ],
  },
  'sigmoid-ocr': {
    id: 'sigmoid-ocr',
    company: 'Sigmoid',
    title: 'Document Q&A agent',
    result: 'About $55K saved in LLM costs',
    lead: 'An agent that answers questions over 150,000+ pharma documents and cites its sources.',
    problem:
      'A pharma client had more than 150,000 documents mixing print, handwriting, forms, tables and signatures. Reading all of them with GPT models was costly, and every answer had to point back to its source.',
    output:
      'I built and tested the OCR pipeline, routing text and tables to open-source readers and using GPT only for signatures. That saved about $55K in LLM costs. Evaluation and A/B testing improved response accuracy by 15%.',
    motif: 'scan',
    flow: [
      { title: '150K+ documents', note: 'Experiments, notes, forms, tables', tools: ['PDFs', 'Scans'] },
      { title: 'OCR & layout', note: 'Text and tables read by open-source models', tools: ['Tesseract', 'PaddleOCR', 'TrOCR', 'Docling', 'Table Transformer'] },
      { title: 'Signatures & QA', note: 'GPT for signatures, stratified checks', tools: ['GPT', 'Hugging Face'] },
      { title: 'Knowledge layer', note: 'Summaries, graph and vectors', tools: ['Knowledge graph', 'Azure vectors'] },
      { title: 'RAG agent', note: 'Answers with references, 15% more accurate', tools: ['RAG', 'A/B tests'] },
    ],
  },
  'sigmoid-pharma': {
    id: 'sigmoid-pharma',
    company: 'Sigmoid',
    title: 'Pharma demand forecasting',
    result: "10 to 30% better accuracy than Amazon's own forecast",
    lead: 'Per-product demand forecasts for 70+ products in Amazon warehouses across the US and Japan.',
    problem:
      'A pharma client stored its products in Amazon warehouses, and poor forecasts meant paying more for storage. It wanted a forecast more accurate than the one Amazon provided.',
    output:
      'I compared five kinds of model with a custom loss and used the best one for each of 70+ products. I brought in 30+ outside signals on the economy, population and climate, and backtested every forecast. Accuracy, measured with WAPE, was 10 to 30% better than Amazon\'s forecast.',
    motif: 'ruler',
    flow: [
      { title: 'Sales + signals', note: '70+ products, 30+ outside signals', tools: ['Economy', 'Population', 'Climate'] },
      { title: 'Fill the gaps', note: 'Missing actuals filled, not outliers', tools: ['Prophet'] },
      { title: 'Model tournament', note: 'Five model families, custom loss', tools: ['Prophet', 'ARIMA', 'ETS', 'XGBoost', 'LSTM'] },
      { title: 'Backtest & select', note: 'Best model per product', tools: ['WAPE'] },
      { title: 'Production', note: 'Monitored and retrained on schedule', tools: ['Databricks', 'MLflow', 'Drift monitoring', 'Retraining'] },
    ],
  },
  'sigmoid-brand': {
    id: 'sigmoid-brand',
    company: 'Sigmoid',
    title: 'Brand recognition from reviews',
    result: '93% top\u2011three accuracy',
    lead: 'A CNN that tells which of 50+ brands a review is about, even when the review never names one.',
    problem:
      'The client owned more than 50 brands, but its reviews usually did not say which brand they were about. Matching was done by hand, and simple text matching performed poorly.',
    output:
      'I benchmarked cosine similarity, Jaccard and record linkage, then trained a CNN on hand-matched reviews to tag each review with its three most likely brands. On a separate test set, the right brand was in the top three 93% of the time. I led the move from manual matching to this model.',
    motif: 'topThree',
    flow: [
      { title: 'Reviews', note: 'Hand matched to brands for training', tools: ['Labeled set'] },
      { title: 'Baselines', note: 'Simple matching, benchmarked', tools: ['Cosine', 'Jaccard', 'Record linkage'] },
      { title: 'Text CNN', note: 'Filters learn brand-revealing phrases', tools: ['CNN'] },
      { title: 'Rank 50+ brands', note: 'Score every brand, keep the top three', tools: ['Top 3'] },
      { title: 'Held-out test', note: '93% top-three accuracy', tools: ['Benchmark'] },
    ],
  },
  'bytescare-piracy': {
    id: 'bytescare-piracy',
    company: 'BytesCare',
    title: 'Takedown reply classification',
    result: 'Every reply sorted by what it means: coming down or not',
    lead: 'Reading each website\'s reply to a copyright takedown and deciding what happens next.',
    problem:
      'BytesCare wrote to websites with copyright takedown requests, and each reply decided the next step. A polite refusal is still a refusal, so the meaning matters more than the tone.',
    output:
      'I helped build the pipelines that ingested and tracked the email exchanges. I built the classifier that reads each reply and sorts it into coming down or not. A person or lawyer reviewed the result before any legal action began.',
    motif: 'sort',
    flow: [
      { title: 'Takedown emails', note: 'Replies from websites', tools: ['Email'] },
      { title: 'Ingest & track', note: 'Pipelines log every exchange', tools: ['Node.js'] },
      { title: 'Vectorize', note: 'Turn words into numbers', tools: ['TF-IDF', 'Word counts'] },
      { title: 'Classify', note: 'Coming down, or not', tools: ['Classifier'] },
      { title: 'Human review', note: 'A person or lawyer decides on legal action', tools: ['Human in the loop'] },
    ],
  },
};
