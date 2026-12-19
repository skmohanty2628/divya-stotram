'use client';

import { useState } from 'react';
import { Share2, ChevronDown, ChevronUp } from 'lucide-react';
import { useLang } from './LanguageSwitcher';
import { getVerseDisplayText } from '@/lib/stotramText';

export default function VerseCard({ verse, index }) {
  const { lang } = useLang();

  const [meaningOpen, setMeaningOpen] = useState(true);
  const [aiResponse, setAiResponse] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const { verseText: rawVerseText, meaningText: localMeaning } = getVerseDisplayText(verse, lang);
  const meaningText = localMeaning || verse.meaning?.en;
  const meaningLang = localMeaning ? (lang === 'od' ? 'or' : lang) : 'en';
  const labels = { en: 'Meaning', hi: 'अर्थ', od: 'ଅର୍ଥ', te: 'అర్థం' };
  // Show each half-verse on its own line when the data stores it as one line
  const verseText = rawVerseText.includes('\n') ? rawVerseText : rawVerseText.replace(/\u0964[ \t]+(?=\S)/g, '\u0964\n');

  const handleShare = async () => {
    const shareText = `${verseText}\n\n${meaningText || ''}\n\nDivya Stotram`;

    if (navigator.share) {
      await navigator.share({ title: 'Divya Stotram', text: shareText });
    } else {
      await navigator.clipboard.writeText(shareText);
      alert('Copied!');
    }
  };

  const fetchAIExplanation = async () => {
  try {
    setLoadingAI(true);
    setAiResponse('');

    const res = await fetch('/api/groq-explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        verse: verseText,
        lang,
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error('Explanation unavailable');
    setAiResponse(data.result || 'No response from AI');
  } catch (err) {
    console.error(err);
    setAiResponse('Error getting explanation');
  } finally {
    setLoadingAI(false);
  }
};

  const LABELS = {
    explain: {
      en: 'Explain',
      hi: 'अर्थ देखें',
      od: 'ଅର୍ଥ ଦେଖନ୍ତୁ',
      te: 'అర్థం చూడండి',
    },
    hide: {
      en: 'Hide Meaning',
      hi: 'अर्थ छुपाएँ',
      od: 'ଅର୍ଥ ଲୁଚାନ୍ତୁ',
      te: 'అర్థం దాచండి',
    },
  };

  const explainLabel = meaningOpen
    ? LABELS.hide[lang] || LABELS.hide.en
    : LABELS.explain[lang] || LABELS.explain.en;

  return (
    <div id={`verse-${index + 1}`} className="scroll-mt-24 rounded-3xl border border-[#c9922a]/30 bg-[#fffdf8] p-6 shadow-md">

      {/* Verse */}
      <div className="verse-text text-center text-xl md:text-2xl">
        {verseText}
      </div>

      {/* Explain Button */}
      <div className="mt-6 text-center">
        <button
          aria-expanded={meaningOpen} aria-controls={`meaning-${index + 1}`} onClick={() => setMeaningOpen(!meaningOpen)}
          className="px-5 py-2 border border-[#c9922a]/40 rounded-full text-sm tracking-wide verse-meaning font-medium text-[#8b1a00] hover:bg-[#fdf6e3]"
        >
          {meaningOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />} {explainLabel}
        </button>
      </div>

      {/* Meaning */}
      <div hidden={!meaningOpen} id={`meaning-${index + 1}`} className="mt-5 text-center">
          <div className="text-xs tracking-widest text-[#8a5f00] mb-2 uppercase font-cinzel-reg">
            {localMeaning ? labels[lang] : 'Meaning in English'}
          </div>

          <div data-verse-meaning={meaningLang} lang={meaningLang} className="verse-meaning text-base md:text-lg">
            {meaningText}
          </div>

          {/* A separate optional interpretation, distinct from the edited meaning. */}
          <div className="mt-6">
            <button
              disabled={loadingAI} onClick={fetchAIExplanation}
              className="px-5 py-2 rounded-full bg-[#eef6ff] border border-[#7bb6ff] text-[#0f4c81] text-sm tracking-widest font-cinzel-reg hover:bg-[#e0f0ff]"
            >
Explain by AI
            </button>
          </div>

          {/* AI Response */}
          {(loadingAI || aiResponse) && (
            <div className="mt-6 p-5 rounded-2xl border border-[#c9922a]/20 bg-[#fffaf3]">
              <div className="text-xs tracking-widest text-[#8a5f00] mb-2 uppercase font-cinzel-reg">
                AI explanation · May contain mistakes
              </div>

              <div className="verse-meaning text-base">
                {loadingAI ? 'Thinking...' : aiResponse}
              </div>
            </div>
          )}
        </div>

      {/* Share */}
      <div className="mt-6 flex justify-end">
        <button onClick={handleShare} className="flex items-center gap-1 text-sm text-[#8b4513]">
          <Share2 size={14} /> Share
        </button>
      </div>
    </div>
  );
}