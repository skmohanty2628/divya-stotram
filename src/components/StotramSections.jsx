import Reference from './Reference';
import Link from 'next/link';
import { LASTMOD } from '@/lib/lastmod';
import { CONTENT_UPDATED } from '@/lib/site';

export function Card({ id, title, children, tone = 'white' }) {
  return (
    <section
      id={id}
      className={`mt-8 scroll-mt-24 rounded-2xl border border-[#c9922a]/20 p-6 shadow-sm sm:p-8 ${
        tone === 'cream' ? 'bg-[#fffaf1]' : 'bg-white'
      }`}
    >
      {title && (
        <h2 className="mb-4 font-cinzel text-xl font-bold text-[#8b1a00] sm:text-2xl">{title}</h2>
      )}
      {children}
    </section>
  );
}

export function Prose({ children }) {
  return (
    <div className="space-y-4 font-garamond text-lg leading-relaxed text-[#3d1a00]/85 [&_a]:text-[#8b1a00] [&_a]:underline [&_a]:decoration-[#c9922a] [&_a]:underline-offset-2 [&_h2]:pt-4 [&_h2]:font-cinzel [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#8b1a00] [&_strong]:text-[#3d1a00]">{children}</div>
  );
}

export function FaqList({ faqs }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details
          key={f.q}
          className="group rounded-xl border border-[#c9922a]/20 bg-[#fffaf1] open:bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
            <h3 className="font-garamond text-lg font-semibold text-[#3d1a00]">{f.q}</h3>
            <span className="text-xl text-[#8a5f00] transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="px-5 pb-5 font-garamond text-lg leading-relaxed text-[#3d1a00]/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ByLine({ updated }) {
  return (
    <p className="font-cinzel-reg text-[10px] uppercase tracking-[2px] text-[#3d1a00]/50">
      By Subham Mohanty {updated && <span>· Updated {updated} </span>}·{' '}
      <Link href="/editorial-policy" className="underline decoration-[#c9922a]/50 hover:text-[#8b1a00]">
        How we write
      </Link>
    </p>
  );
}

const L10N = {
  hi: {
    about: 'इस स्तोत्र के बारे में',
    meaning: 'अर्थ और भाव',
    when: 'पाठ का उचित समय',
    verses: 'श्लोक',
    jump: 'यहाँ जाएँ',
    full: 'पूरा लेख, लाभ और सामान्य प्रश्न अंग्रेज़ी में उपलब्ध हैं।',
    readFull: 'अंग्रेज़ी में पूरा लेख पढ़ें',
    disclaimer: 'यह जानकारी परंपरा और भक्ति पर आधारित है। यह चिकित्सा, कानूनी या वित्तीय सलाह नहीं है और किसी परिणाम का वादा नहीं करती।',
  },
  od: {
    about: 'ଏହି ସ୍ତୋତ୍ର ବିଷୟରେ',
    meaning: 'ଅର୍ଥ ଓ ଭାବ',
    when: 'ପାଠର ଉପଯୁକ୍ତ ସମୟ',
    verses: 'ଶ୍ଳୋକ',
    jump: 'ଏଠାକୁ ଯାଆନ୍ତୁ',
    full: 'ପୂର୍ଣ୍ଣ ଲେଖା, ଲାଭ ଓ ସାଧାରଣ ପ୍ରଶ୍ନ ଇଂରାଜୀରେ ଉପଲବ୍ଧ।',
    readFull: 'ଇଂରାଜୀରେ ପୂର୍ଣ୍ଣ ଲେଖା ପଢ଼ନ୍ତୁ',
    disclaimer: 'ଏହି ସୂଚନା ପରମ୍ପରା ଓ ଭକ୍ତି ଉପରେ ଆଧାରିତ। ଏହା ଚିକିତ୍ସା, ଆଇନ ବା ଆର୍ଥିକ ପରାମର୍ଶ ନୁହେଁ ଏବଂ କୌଣସି ଫଳର ପ୍ରତିଶ୍ରୁତି ଦିଏ ନାହିଁ।',
  },
  te: {
    about: 'ఈ స్తోత్రం గురించి',
    meaning: 'అర్థం మరియు భావం',
    when: 'పఠించడానికి తగిన సమయం',
    verses: 'శ్లోకాలు',
    jump: 'ఇక్కడికి వెళ్ళండి',
    full: 'పూర్తి వ్యాసం, ప్రయోజనాలు, సాధారణ ప్రశ్నలు ఆంగ్లంలో ఉన్నాయి.',
    readFull: 'ఆంగ్లంలో పూర్తి వ్యాసం చదవండి',
    disclaimer: 'ఈ సమాచారం సంప్రదాయం మరియు భక్తిపై ఆధారపడింది. ఇది వైద్య, న్యాయ లేదా ఆర్థిక సలహా కాదు, ఏ ఫలితానికీ హామీ ఇవ్వదు.',
  },
};

L10N.hi.faq = 'सामान्य प्रश्न';
L10N.od.faq = 'ସାଧାରଣ ପ୍ରଶ୍ନ';
L10N.te.faq = 'తరచుగా అడిగే ప్రశ్నలు';

// Content shown above the verses: overview, quick facts and a jump menu.
export function StotramTop({ meta, content, langCode = 'en', intro = null }) {
  const nativeTitle = langCode !== 'en' ? meta.title?.[langCode] : null;
  const nativeDesc = langCode !== 'en' ? meta.description?.[langCode] : null;
  const quick = content.article?.quick || [];
  const L = langCode !== 'en' && intro ? L10N[langCode] : null;
  if (L) {
    return (
      <>
        <div className="mb-3">
          <ByLine updated={intro && meta.slug !== 'vishnu-sahasranamam' ? CONTENT_UPDATED : LASTMOD[meta.slug]} />
        </div>
        <Card title={nativeTitle}>
          <Prose>
            <p className="text-xl">{nativeDesc}</p>
          </Prose>
        </Card>
        <Card title={L.about}>
          <Prose>
            <p>{intro.about}</p>
          </Prose>
        </Card>
        <Card title={L.meaning} tone="cream">
          <Prose>
            <p>{intro.meaning}</p>
          </Prose>
        </Card>
        <nav
          aria-label={L.jump}
          className="mt-8 flex flex-wrap items-center gap-2 font-cinzel-reg text-[11px] uppercase tracking-[1.5px]"
        >
          <span className="text-[#8a5f00]">{L.jump}</span>
          {[
            ['#verses', L.verses],
            ['#when', L.when],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full border border-[#c9922a]/30 bg-white px-3 py-1.5 text-[#8b1a00] transition-colors hover:border-[#c9922a] hover:bg-[#fff1d1]"
            >
              {label}
            </a>
          ))}
        </nav>
      </>
    );
  }
  return (
    <>
      <div className="mb-3">
        <ByLine updated={intro && meta.slug !== 'vishnu-sahasranamam' ? CONTENT_UPDATED : LASTMOD[meta.slug]} />
      </div>

      {nativeTitle && nativeDesc && (
        <Card title={nativeTitle}>
          <Prose>
            <p className="text-xl">{nativeDesc}</p>
            <p lang="en" className="text-base text-[#3d1a00]/70">
              The verses below are shown in this language. The detailed article that follows is in English.
            </p>
          </Prose>
        </Card>
      )}

      <Card title={`About ${meta.title.en}`}>
        <Prose>
          {content.what && <p>{content.what}</p>}
          {content.meaning && <p>{content.meaning}</p>}
        </Prose>
      </Card>

      {meta.slug === 'hanuman-chalisa' && (
        <Card title="Why there are 43 entries in a prayer of 40 verses" tone="cream">
          <Prose>
            <p>The count begins with “Jai Hanuman gyan gun sagar” in <a href="#verse-3">entry 3</a>.
            The first two couplets prepare the speaker to pray. Notice the change in voice.
            First the speaker asks for strength and clear understanding, then turns to praise Hanuman.
            The forty chaupais run through <a href="#verse-42">entry 42</a>.
            The final couplet asks Hanuman to dwell in the heart.</p>
          </Prose>
        </Card>
      )}
      {meta.slug === 'shuklambaradharam-mantra' && (
        <Card title="The same verse in a longer prayer">
          <Prose><p>Compare these lines with the <Link href="/vishnu-sahasranamam#verse-1">opening of the Vishnu Sahasranamam</Link>.
          Here the request to quiet obstacles stands alone. In the longer recitation it prepares the reader
          for the dialogue between Yudhishthira and Bhishma, before the thousand names begin.</p></Prose>
        </Card>
      )}
      {meta.slug === 'vishnu-sahasranamam' && (
        <Card title="Where the thousand names begin">
          <Prose><p>The first 29 entries introduce the prayer and its meditation. The name sequence begins with
          <a href="#verse-30"> Vishvam in entry 30</a>. Count the names within each line, since one verse can hold
          several names. The 108 entries in this central section include its closing verse.
          <a href="#verse-138"> Entry 138</a> turns to the traditional fruits of recitation and the final prayers.</p>
          <p><a href="https://sanskritdocuments.org/doc_vishhnu/vsahasranew.html">Compare the Sanskrit edition</a></p></Prose>
        </Card>
      )}
      {!!quick.length && (
        <Card title="Quick facts" tone="cream">
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {quick.map(([k, v]) => (
              <div key={k} className="border-b border-[#c9922a]/15 pb-2">
                <dt className="font-cinzel-reg text-[10px] uppercase tracking-[2px] text-[#8a5f00]">{k}</dt>
                <dd className="mt-0.5 font-garamond text-lg text-[#3d1a00]">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      <nav
        aria-label="On this page"
        className="mt-8 flex flex-wrap items-center gap-2 font-cinzel-reg text-[11px] uppercase tracking-[1.5px]"
      >
        <span className="text-[#8a5f00]">Jump to</span>
        {[
          ['#verses', 'Verses'],
          ['#background', 'Background'],
          ['#benefits', 'Benefits'],
          ['#when', 'When to chant'],
          ['#faq', 'FAQ'],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border border-[#c9922a]/30 bg-white px-3 py-1.5 text-[#8b1a00] transition-colors hover:border-[#c9922a] hover:bg-[#fff1d1]"
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}

// Content shown below the verses.
export function StotramBody({ meta, content, guides, langCode = 'en', intro = null, faqs = null }) {
  const article = content.article;
  const L = langCode !== 'en' && intro ? L10N[langCode] : null;
  if (L) {
    return (
      <>
        {intro.bestTime && (
          <Card id="when" title={L.when}>
            <Prose>
              <p>{intro.bestTime}</p>
              <p className="rounded-xl bg-[#fffaf1] p-4 text-base text-[#3d1a00]/80">{L.disclaimer}</p>
            </Prose>
          </Card>
        )}
        {!!faqs?.length && (
          <Card id="faq" title={L.faq}>
            <FaqList faqs={faqs} />
          </Card>
        )}
        <Card tone="cream">
          <Prose>
            <p>{L.full}</p>
            <p>
              <Link href={`/${meta.slug}`}>{L.readFull}</Link>{' '}
              <span lang="en">({meta.title.en})</span>
            </p>
          </Prose>
        </Card>
        <ReadNext guides={guides} />
      </>
    );
  }
  return (
    <>

      {article?.sections?.map((s, i) => (
        <Card key={s.h} id={i === 0 ? 'background' : undefined} title={s.h}>
          <Prose>
            {s.p.map((para, j) => (
              <p key={j}>{para}</p>
            ))}
          </Prose>
        </Card>
      ))}

      {!!article?.glossary?.length && (
        <Card title="Key words explained" tone="cream">
          <dl className="grid gap-3 sm:grid-cols-2">
            {article.glossary.map(([term, def]) => (
              <div key={term} className="rounded-xl border border-[#c9922a]/15 bg-white p-4">
                <dt className="font-cinzel text-base font-bold text-[#8b1a00]">{term}</dt>
                <dd className="mt-1 font-garamond text-base leading-snug text-[#3d1a00]/80">{def}</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      {!!content.benefits.length && (
        <Card id="benefits" title={`Why devotees recite ${meta.title.en}`}>
          <ul className="space-y-3">
            {content.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 font-garamond text-lg leading-relaxed text-[#3d1a00]/85">
                <span className="mt-1 text-[#8a5f00]">✦</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl bg-[#fffaf1] p-4 font-garamond text-base leading-relaxed text-[#3d1a00]/80">
            These are beliefs and experiences from the devotional tradition. They are offered for
            information and are not medical, legal or financial advice or a promise of any result.
          </p>
        </Card>
      )}

      {content.bestTime && (
        <Card id="when" title={`Best time to chant ${meta.title.en}`}>
          <Prose>
            <p>{content.bestTime}</p>
          </Prose>
        </Card>
      )}

      {!!content.faqs.length && (
        <Card id="faq" title={`Frequently asked questions about ${meta.title.en}`}>
          <FaqList faqs={content.faqs} />
        </Card>
      )}

      {!!article?.sources?.length && (
        <Card title="Sources and further reading" tone="cream">
          <ul className="list-disc space-y-1 pl-5 font-garamond text-base text-[#3d1a00]/80">
            {article.sources.map((s) => (
              <Reference key={s} text={s} />
            ))}
          </ul>
          <p className="mt-3 font-garamond text-sm text-[#3d1a00]/60">
            Found a mistake? We correct errors promptly. Please{' '}
            <Link href="/contact" className="underline decoration-[#c9922a]/60">
              tell us
            </Link>
            .
          </p>
        </Card>
      )}

      <ReadNext guides={guides} />
    </>
  );
}

function ReadNext({ guides }) {
  return (
    <>
      {!!guides?.length && (
        <section className="mt-10">
          <h2 className="mb-4 font-cinzel text-xl font-bold text-[#8b1a00] sm:text-2xl">Read next</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${g.slug}`}
                className="group rounded-2xl border border-[#c9922a]/25 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#c9922a] hover:shadow-md"
              >
                <p className="font-cinzel-reg text-[10px] uppercase tracking-[2px] text-[#a85200]">{g.category}</p>
                <p className="mt-1 font-cinzel text-base font-bold leading-snug text-[#8b1a00]">{g.h1}</p>
                <p className="mt-2 line-clamp-2 font-garamond text-base text-[#3d1a00]/70">{g.description}</p>
                <span className="mt-3 inline-block font-cinzel-reg text-[11px] uppercase tracking-widest text-[#8a5f00] transition-all group-hover:translate-x-1">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
