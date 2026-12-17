// Hindi, Odia and Telugu intro text for each stotram page.
// Each batch file maps slug -> { hi, od, te } -> { about, meaning, bestTime }.
import batch1 from '@/data/localized/batch-1.json';
import batch2 from '@/data/localized/batch-2.json';
import batch3 from '@/data/localized/batch-3.json';
import batch4 from '@/data/localized/batch-4.json';
import batch5 from '@/data/localized/batch-5.json';
import batch6 from '@/data/localized/batch-6.json';
import batch7 from '@/data/localized/batch-7.json';
import faq1 from '@/data/localized/faq-batch-1.json';
import faq2 from '@/data/localized/faq-batch-2.json';

const BATCHES = [batch1, batch2, batch3, batch4, batch5, batch6, batch7];

const INTROS = Object.assign({}, ...BATCHES);

const FAQS = Object.assign({}, faq1, faq2);

// Native-language questions and answers, where a page has them.
export function getLocalizedFaqs(slug, langCode) {
  const list = FAQS[slug]?.[langCode];
  return Array.isArray(list) && list.length ? list : null;
}

export function getLocalizedIntro(slug, langCode) {
  const entry = INTROS[slug]?.[langCode];
  if (!entry || !entry.about || !entry.meaning) return null;
  return entry;
}
