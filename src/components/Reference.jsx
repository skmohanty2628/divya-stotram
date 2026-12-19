// Only link encyclopedia titles checked against a public page.
const encyclopedia = ["Arti (Hinduism)","Beshas of Jagannath","Bhagavad Gita","Chandan Yatra","Dev Deepavali (Varanasi)","Devi Mahatmya","Dhanu jatra","Dol Purnima","Gayatri Mantra","Gopashtami","Govardhan Math","Guru Purnima","Hanuman Chalisa","International Alphabet of Sanskrit Transliteration","Japa","Kalabhairava","Kartika Purnima","Krishna Janmashtami","Lingaraja Temple","Maha Bishuba Sankranti","Mahamrityunjaya Mantra","Mahaprasad (Jagannath Temple)","Mahishasura Mardini Stotra","Mantra","Nabakalebara","Navadurga","Navaratri","Nuakhai","Om Namah Shivaya","Pitru Paksha","Prabodhini Ekadashi","Prathamastami","Rameshwar Deula","Ratha Yatra (Puri)","Rudrashtakam","Samba Dashami","Sandhyavandanam","Savitri Vrata","Shiva Tandava Stotra","Shri Rudram","Sitalsasthi","Snana Yatra","Stotra","Tarakasi","Tiruppavai","Tulasi Vivaha","Vaikunta Ekadasi","Vaikuntha Chaturdashi","Vasant Panchami","Vidyarambha","Vishnu Sahasranama","Vivaha Panchami"];

const resources = [
  [/Bernardi.+(?:BMJ|rosary)/i, 'https://pubmed.ncbi.nlm.nih.gov/11751348/', 'PubMed record'],
  [/Valmiki Ramayana/i, 'https://www.valmikiramayan.net/', 'Browse the Ramayana'],
  [/Bhagavad Gita/i, 'https://www.gitasupersite.iitk.ac.in/', 'IIT Kanpur Gita portal'],
  [/New World Encyclopedia, Japa Mala/i, 'https://www.newworldencyclopedia.org/entry/Japa_Mala', 'Japa Mala entry'],
  [/Vishnu Sahasranam/i, 'https://sanskritdocuments.org/doc_vishhnu/vsahasranew.html', 'Compare Sanskrit text'],
];

export default function Reference({ text }) {
  const pmid = text.match(/PMID\s*:?\s*(\d+)/i);
  const entry = resources.find(([pattern]) => pattern.test(text));
  const title = text.replace(/^Wikipedia, (article on )?/i, '').toLowerCase();
  const wiki = /^Wikipedia, /i.test(text) && encyclopedia.find(name =>
    title === name.toLowerCase() || title.startsWith(name.toLowerCase() + ',') ||
    title.startsWith(name.toLowerCase() + ' ('));
  const href = wiki ? 'https://en.wikipedia.org/wiki/' + wiki.replaceAll(' ', '_')
    : pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid[1]}/` : entry?.[1];
  if (!href) return <li>{text}</li>;
  const label = wiki ? 'Wikipedia article' : pmid ? 'PubMed record' : entry[2];
  return <li>{text}{' '}<a href={href} rel="noreferrer" className="underline underline-offset-2 text-[#8b1a00]">{label}</a></li>;
}
