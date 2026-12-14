import type { Lang } from './index';
import { business } from '../config/business';
import { getItem, formatPrice } from '../data/pricing';

type H = [string, string, string]; // heading: before, emphasised, after
const from = (id: string) => formatPrice(getItem(id)?.startingPrice ?? 0);

const en = {
  seo: {
    title: 'Dry Cleaning in Aligarh | R K Dryers, Naurangabad',
    description: 'Dry cleaning for sarees, bridal wear, suits and everyday clothes in Naurangabad, Aligarh. Calculate your estimate and request a pickup.',
  },
  ui: { skip: 'Skip to content', menu: 'Menu', primaryNav: 'Primary', mobileNav: 'Mobile', quickActions: 'Quick actions', logo: 'R K Dryers, home', logoSub: 'EST. 2017 · ALIGARH', language: 'Language' },
  hero: { eyebrow: 'Naurangabad, Aligarh · Est. 2017', lines: ['Preserving', 'What You'], em: 'Love.', sub: 'Professional Dry Cleaning in Aligarh', alt: 'Close view of a crimson silk saree with a woven gold zari border' },
  trust: { label: 'Why customers choose R K Dryers', items: ['Established in 2017', 'Generational Expertise', 'Pickup & Delivery', 'Express Service Available'] },
  marquee: ['Banarasi silk', 'Bridal lehengas', 'Chanderi', 'Sherwanis', 'Kanjeevaram', 'Wool suiting', 'Embroidered blouses', 'Everyday cotton'],
  services: {
    eyebrow: 'Services', h2: ['Care for Every ', 'Garment.', ''] as H,
    lede: "Select a category to send us a WhatsApp enquiry. We'll reply with an estimate and turnaround for your pieces.",
    cta: 'Enquire', ctaLabel: 'enquire on WhatsApp',
    enquiry: (item: string) => `Namaste R K Dryers, I would like to enquire about dry cleaning for ${item}. Could you please confirm the estimated charges and turnaround time?`,
    items: [
      { title: 'Sarees & Delicate Fabrics', desc: 'Silks, chiffons, georgettes and hand-woven borders, handled one piece at a time.', alt: 'Folded silk saree in red with a woven green and gold pallu', item: 'sarees and delicate fabrics' },
      { title: 'Bridal & Occasion Wear', desc: 'Lehengas, gowns and embellished pieces that carry the memory of a day.', alt: 'Bride wearing a red lehenga with dense gold embroidery and a matching dupatta', item: 'bridal and occasion wear' },
      { title: 'Suits, Coats & Blazers', desc: 'Tailoring kept sharp, with attention to structure and finish.', alt: 'Checked tailored suit jacket with a bow tie displayed on a mannequin', item: 'suits, coats and blazers' },
      { title: 'Everyday Clothing', desc: 'Shirts, trousers, kurtas and jeans — the clothes you wear most, cared for properly.', alt: 'Folded cotton shirts in grey, white and plum laid out on a wooden table', item: 'everyday clothing' },
      { title: 'Jackets & Winter Wear', desc: 'Woollens, jackets and heavier layers, ready for the season.', alt: 'Row of jackets and coats hanging on a clothes rail', item: 'jackets and winter wear' },
      { title: 'Home Textiles', desc: 'Bedsheets, blankets and curtains.', alt: 'Soft ivory bed linen gathered in natural folds', item: 'home textiles such as bedsheets, blankets and curtains' },
    ],
  },
  special: {
    eyebrow: 'Specialist Garment Care', h2: ['For the Pieces You ', 'Treasure', ' Most.'] as H,
    lede: "A wedding saree, a mother's Banarasi, a lehenga worn once and kept for years. These garments hold more than their price — they hold moments. We take time to understand each one before it is cleaned, and we handle women's clothing, delicate fabrics and traditional occasion wear with particular care.",
    points: ['Every piece is looked at individually — fabric, colour, zari and embellishment.', 'Tell us about any marks or concerns before work begins.', 'If a garment needs special care, we discuss it with you first.'],
    cta: 'Discuss a Garment', alt: 'Red silk saree with woven gold motifs and a strand of pearls resting on the fabric',
  },
  how: {
    eyebrow: 'How It Works', h2: ['Simple, from Start ', 'to Finish.', ''] as H,
    steps: [
      { title: 'Choose your garments.', text: 'Gather the pieces you would like cleaned — from a single saree to a full wardrobe refresh.' },
      { title: 'Request a quotation.', text: 'Message us on WhatsApp or call with the garments and any concerns.' },
      { title: 'Arrange pickup or visit our store.', text: 'Drop in at Naurangabad, or ask about pickup for your location.' },
      { title: 'Collect your garments or confirm delivery.', text: 'Pick up from the store, or confirm a delivery time with us.' },
    ],
    note: 'Quotations, pickup availability and collection dates are confirmed directly by R K Dryers for each order. Standard turnaround is typically 1–2 days, depending on workload and garment requirements.',
  },
  calc: { h2: ['Calculate Your ', 'Estimate.', ''] as H },
  story: {
    eyebrow: 'Our Story', h2: ['A Tradition ', 'of Care.', ''] as H,
    quote: ['Every garment that comes through our door belongs to someone — and often means ', 'more', ' than it appears.'] as H,
    paras: [
      'R K Dryers opened in Naurangabad, Aligarh in 2017, built on garment-care knowledge passed down through our family. That experience shapes how we work today: patiently, personally, and with respect for what our customers trust us with.',
      "We clean everyday clothing for families across the city, but we are best known for the pieces that need a lighter hand — women's clothing, delicate fabrics, expensive garments and traditional occasion wear.",
      'We keep things simple. You speak to us directly, we tell you honestly what a garment needs, and we take care of it as if it were our own.',
    ],
    facts: [['Established', String(business.established)], ['Open', '7 days a week']],
  },
  voices: { h2: ['In Their Own ', 'Words.', ''] as H, rated: (n: number) => `Rated ${n} out of 5` },
  pickup: {
    eyebrow: 'Pickup & Delivery', h2: ['Garment Care at Your ', 'Convenience.', ''] as H,
    lede: "Send us a message on WhatsApp to request a pickup. We'll confirm whether we can collect from your location, a suitable time and any applicable charges before anything is arranged.",
    list: ['Pickup and delivery are available subject to location and confirmation. Charges depend on your location and order value.', 'Express service can be requested and is subject to confirmation.', 'Pay by cash or UPI.'],
  },
  faq: {
    eyebrow: 'Questions', h2: ['Frequently ', 'Asked.', ''] as H,
    items: () => [
      { q: 'What garments do you dry clean?', a: 'We clean a wide range of clothing and textiles — sarees, lehengas, sherwanis, suits, coats, jackets, shirts, kurtas, jeans and everyday wear, as well as bedsheets, blankets, towels and curtains.' },
      { q: 'How long does dry cleaning take?', a: `${business.turnaround} We'll confirm the expected date when you place your order.` },
      { q: 'Do you offer home pickup and delivery?', a: 'Yes, pickup and delivery are available subject to your location and confirmation. Message us on WhatsApp and we will confirm availability and any charges.' },
      { q: 'Do you clean bridal lehengas and sarees?', a: `Yes. Bridal wear, sarees and delicate occasion wear are a particular focus for us. Sarees start from ${from('saree')} and lehengas from ${from('lehenga')}; the final price depends on the fabric and work on the piece.` },
      { q: 'Is express service available?', a: 'Express service is available subject to confirmation. Please ask us when you place your order and we will let you know what is possible.' },
      { q: 'How are prices calculated?', a: 'Each item has a starting price. The final price may vary depending on fabric, embellishments, garment condition and care requirements. We will confirm the amount before work begins.' },
      { q: 'What payment methods do you accept?', a: `We accept ${business.payments.join(' and ')}.` },
      { q: 'Where is R K Dryers located?', a: `We are at Opposite Nau Devi Mandir, GT Road, Naurangabad, Aligarh, Uttar Pradesh 202001. We are open ${business.hours.label}.` },
    ],
  },
  contact: {
    eyebrow: 'Visit or Call', h2: ['Find Us in ', 'Naurangabad.', ''] as H,
    lede: `Drop in at the store, call us, or send your garment list on WhatsApp. ${business.contactPerson} and the team will be glad to help.`,
    address: ['Opposite Nau Devi Mandir,', 'GT Road, Naurangabad,', 'Aligarh, Uttar Pradesh 202001'],
    phone: 'Phone', hoursLabel: 'Hours', hours: business.hours.label,
  },
  footer: {
    statement: ['Professional dry cleaning in Aligarh. ', 'Preserving what you love', ` since ${business.established}.`] as H,
    explore: 'Explore', contact: 'Contact', hours: 'Hours', payments: 'Cash & UPI accepted',
    rights: (y: number) => `© ${y} R K Dryers. All rights reserved.`, place: 'Naurangabad, Aligarh',
    address: 'Opposite Nau Devi Mandir, GT Road, Naurangabad, Aligarh, Uttar Pradesh 202001',
  },
};

type Content = typeof en;

const hi: Content = {
  seo: {
    title: 'अलीगढ़ में ड्राई क्लीनिंग | R K Dryers, नौरंगाबाद',
    description: 'नौरंगाबाद, अलीगढ़ में साड़ी, लहंगा, सूट और रोज़मर्रा के कपड़ों की ड्राई क्लीनिंग। अनुमानित खर्च जानें और पिकअप का अनुरोध करें।',
  },
  ui: { skip: 'मुख्य सामग्री पर जाएँ', menu: 'मेन्यू', primaryNav: 'मुख्य', mobileNav: 'मोबाइल', quickActions: 'त्वरित विकल्प', logo: 'R K Dryers, होम', logoSub: 'स्थापना 2017 · अलीगढ़', language: 'भाषा' },
  hero: { eyebrow: 'नौरंगाबाद, अलीगढ़ · स्थापना 2017', lines: ['आपके पसंदीदा', 'कपड़ों की'], em: 'खास देखभाल।', sub: 'अलीगढ़ में प्रोफेशनल ड्राई क्लीनिंग', alt: 'सुनहरे ज़री बॉर्डर वाली लाल रेशमी साड़ी का नज़दीकी दृश्य' },
  trust: { label: 'ग्राहक R K Dryers को क्यों चुनते हैं', items: ['2017 में स्थापित', 'पीढ़ियों का अनुभव', 'पिकअप और डिलीवरी', 'एक्सप्रेस सेवा उपलब्ध'] },
  marquee: ['बनारसी सिल्क', 'शादी के लहंगे', 'चंदेरी', 'शेरवानी', 'कांजीवरम', 'ऊनी सूट', 'कढ़ाई वाले ब्लाउज़', 'रोज़ के सूती कपड़े'],
  services: {
    eyebrow: 'हमारी सेवाएँ', h2: ['हर कपड़े की ', 'सही देखभाल।', ''],
    lede: 'कोई भी श्रेणी चुनकर WhatsApp पर पूछताछ भेजें। हम आपके कपड़ों के लिए अनुमानित खर्च और समय बताएँगे।',
    cta: 'पूछताछ करें', ctaLabel: 'WhatsApp पर पूछताछ करें',
    enquiry: (item: string) => `नमस्ते R K Dryers, मुझे ${item} की ड्राई क्लीनिंग के बारे में जानकारी चाहिए। कृपया अनुमानित शुल्क और कपड़े तैयार होने का समय बताएं।`,
    items: [
      { title: 'साड़ियाँ और नाज़ुक कपड़े', desc: 'सिल्क, शिफ़ॉन, जॉर्जेट और हाथ से बुने बॉर्डर — हर कपड़ा अलग से संभाला जाता है।', alt: 'हरे और सुनहरे बुने पल्लू वाली लाल रेशमी साड़ी, तह की हुई', item: 'साड़ियों और नाज़ुक कपड़ों' },
      { title: 'शादी और खास मौकों के कपड़े', desc: 'लहंगे, गाउन और कढ़ाई वाले कपड़े, जिनसे किसी खास दिन की यादें जुड़ी हैं।', alt: 'घनी सुनहरी कढ़ाई वाला लाल लहंगा और दुपट्टा पहने दुल्हन', item: 'शादी और खास मौकों के कपड़ों' },
      { title: 'सूट, कोट और ब्लेज़र', desc: 'टेलरिंग की बनावट और फ़िनिश का पूरा ध्यान।', alt: 'पुतले पर बो टाई के साथ चेक वाला सिला हुआ सूट जैकेट', item: 'सूट, कोट और ब्लेज़र' },
      { title: 'रोज़मर्रा के कपड़े', desc: 'शर्ट, पतलून, कुर्ते और जींस — जो कपड़े आप सबसे ज़्यादा पहनते हैं, उनकी भी पूरी देखभाल।', alt: 'लकड़ी की मेज़ पर तह की हुई ग्रे, सफ़ेद और बैंगनी सूती शर्टें', item: 'रोज़मर्रा के कपड़ों' },
      { title: 'जैकेट और सर्दियों के कपड़े', desc: 'ऊनी कपड़े, जैकेट और भारी कपड़े, मौसम के लिए तैयार।', alt: 'कपड़ों के रैक पर टंगी जैकेट और कोट की कतार', item: 'जैकेट और सर्दियों के कपड़ों' },
      { title: 'घरेलू कपड़े', desc: 'चादरें, कंबल और पर्दे।', alt: 'मुलायम सफ़ेद चादर की प्राकृतिक सिलवटें', item: 'चादर, कंबल और पर्दों' },
    ],
  },
  special: {
    eyebrow: 'खास कपड़ों की देखभाल', h2: ['आपके सबसे ', 'कीमती', ' कपड़ों के लिए।'],
    lede: 'शादी की साड़ी, माँ की बनारसी, एक बार पहना और सालों से संभाला हुआ लहंगा — ऐसे कपड़ों की कीमत सिर्फ़ पैसों में नहीं होती, उनमें यादें होती हैं। सफ़ाई से पहले हम हर कपड़े को अच्छी तरह समझते हैं, और महिलाओं के कपड़ों, नाज़ुक फ़ैब्रिक और पारंपरिक परिधानों को खास सावधानी से संभालते हैं।',
    points: ['हर कपड़े को अलग से देखा जाता है — फ़ैब्रिक, रंग, ज़री और कढ़ाई।', 'काम शुरू होने से पहले किसी भी दाग़ या चिंता के बारे में हमें बताएं।', 'अगर किसी कपड़े को खास देखभाल चाहिए, तो हम पहले आपसे बात करते हैं।'],
    cta: 'कपड़े के बारे में बात करें', alt: 'सुनहरे बुने मोटिफ़ वाली लाल रेशमी साड़ी पर रखी मोतियों की माला',
  },
  how: {
    eyebrow: 'कैसे काम करता है', h2: ['शुरू से आख़िर तक, ', 'बिल्कुल आसान।', ''],
    steps: [
      { title: 'अपने कपड़े चुनें।', text: 'जो कपड़े साफ़ करवाने हैं, उन्हें इकट्ठा करें — एक साड़ी हो या पूरी अलमारी।' },
      { title: 'कोटेशन माँगें।', text: 'WhatsApp पर मैसेज करें या कॉल करके कपड़ों और अपनी चिंताओं के बारे में बताएं।' },
      { title: 'पिकअप तय करें या स्टोर आएँ।', text: 'नौरंगाबाद स्टोर पर आएँ, या अपने इलाके के लिए पिकअप के बारे में पूछें।' },
      { title: 'कपड़े ले जाएँ या डिलीवरी तय करें।', text: 'स्टोर से कपड़े ले जाएँ, या हमारे साथ डिलीवरी का समय तय करें।' },
    ],
    note: 'हर ऑर्डर के लिए कोटेशन, पिकअप की उपलब्धता और कपड़े लेने की तारीख की पुष्टि R K Dryers सीधे आपसे करता है। आमतौर पर 1–2 दिन, काम और कपड़ों की ज़रूरत के अनुसार।',
  },
  calc: { h2: ['अनुमानित ', 'खर्च जानें।', ''] },
  story: {
    eyebrow: 'हमारी कहानी', h2: ['देखभाल की ', 'परंपरा।', ''],
    quote: ['हमारे पास आने वाला हर कपड़ा किसी का होता है — और अक्सर जितना दिखता है, उससे ', 'कहीं ज़्यादा', ' मायने रखता है।'],
    paras: [
      'R K Dryers की शुरुआत 2017 में नौरंगाबाद, अलीगढ़ में हुई, परिवार से मिली कपड़ों की देखभाल की समझ के साथ। यही अनुभव आज भी हमारे काम का तरीका तय करता है: धैर्य से, व्यक्तिगत ध्यान के साथ, और उस भरोसे के सम्मान के साथ जो ग्राहक हम पर करते हैं।',
      'हम शहर भर के परिवारों के रोज़मर्रा के कपड़े साफ़ करते हैं, लेकिन हमारी पहचान उन कपड़ों से है जिन्हें हल्के हाथ की ज़रूरत होती है — महिलाओं के कपड़े, नाज़ुक फ़ैब्रिक, महंगे कपड़े और पारंपरिक परिधान।',
      'हमारा तरीका सीधा है। आप हमसे सीधे बात करते हैं, हम ईमानदारी से बताते हैं कि कपड़े को क्या चाहिए, और उसका ध्यान ऐसे रखते हैं जैसे वह हमारा अपना हो।',
    ],
    facts: [['स्थापना', String(business.established)], ['खुला', 'हफ़्ते के सातों दिन']],
  },
  voices: { h2: ['उनके अपने ', 'शब्दों में।', ''], rated: (n: number) => `5 में से ${n} रेटिंग` },
  pickup: {
    eyebrow: 'पिकअप और डिलीवरी', h2: ['आपकी सुविधा के अनुसार ', 'कपड़ों की देखभाल।', ''],
    lede: 'पिकअप के लिए WhatsApp पर मैसेज करें। कुछ भी तय करने से पहले हम बताएँगे कि आपके इलाके से पिकअप हो सकता है या नहीं, सही समय क्या रहेगा और कोई शुल्क लगेगा या नहीं।',
    list: ['पिकअप और डिलीवरी इलाके और पुष्टि के अनुसार उपलब्ध है। शुल्क आपके इलाके और ऑर्डर की राशि पर निर्भर करता है।', 'एक्सप्रेस सेवा का अनुरोध किया जा सकता है, जो पुष्टि के अधीन है।', 'नकद या UPI से भुगतान करें।'],
  },
  faq: {
    eyebrow: 'सवाल-जवाब', h2: ['अक्सर पूछे जाने वाले ', 'सवाल।', ''],
    items: () => [
      { q: 'आप किन कपड़ों की ड्राई क्लीनिंग करते हैं?', a: 'हम हर तरह के कपड़े साफ़ करते हैं — साड़ी, लहंगा, शेरवानी, सूट, कोट, जैकेट, शर्ट, कुर्ता, जींस और रोज़मर्रा के कपड़े, साथ ही चादर, कंबल, तौलिये और पर्दे।' },
      { q: 'ड्राई क्लीनिंग में कितना समय लगता है?', a: 'आमतौर पर 1–2 दिन, काम और कपड़ों की ज़रूरत के अनुसार। ऑर्डर देते समय हम अनुमानित तारीख बता देंगे।' },
      { q: 'क्या आप घर से पिकअप और डिलीवरी करते हैं?', a: 'हाँ, पिकअप और डिलीवरी आपके इलाके और पुष्टि के अनुसार उपलब्ध है। WhatsApp पर मैसेज करें, हम उपलब्धता और शुल्क बता देंगे।' },
      { q: 'क्या आप शादी के लहंगे और साड़ियाँ साफ़ करते हैं?', a: `हाँ। शादी के कपड़े, साड़ियाँ और नाज़ुक परिधान हमारी खासियत हैं। साड़ी की शुरुआती कीमत ${from('saree')} और लहंगे की ${from('lehenga')} है; अंतिम कीमत कपड़े और उस पर किए गए काम पर निर्भर करती है।` },
      { q: 'क्या एक्सप्रेस सेवा उपलब्ध है?', a: 'एक्सप्रेस सेवा पुष्टि के अधीन उपलब्ध है। ऑर्डर देते समय पूछें, हम बता देंगे कि क्या संभव है।' },
      { q: 'कीमत कैसे तय होती है?', a: 'हर कपड़े की एक शुरुआती कीमत है। अंतिम कीमत फ़ैब्रिक, कढ़ाई और सजावट, कपड़े की हालत और देखभाल की ज़रूरत के अनुसार बदल सकती है। काम शुरू होने से पहले हम राशि की पुष्टि करेंगे।' },
      { q: 'आप भुगतान कैसे लेते हैं?', a: 'हम नकद और UPI से भुगतान लेते हैं।' },
      { q: 'R K Dryers कहाँ है?', a: 'हम नौ देवी मंदिर के सामने, जी.टी. रोड, नौरंगाबाद, अलीगढ़, उत्तर प्रदेश 202001 पर हैं। हम सोमवार से रविवार, सुबह 9 बजे से रात 9 बजे तक खुले रहते हैं।' },
    ],
  },
  contact: {
    eyebrow: 'संपर्क करें', h2: ['नौरंगाबाद में ', 'हमसे मिलें।', ''],
    lede: 'स्टोर पर आएँ, कॉल करें, या अपने कपड़ों की सूची WhatsApp पर भेजें। तुषार सिंह और हमारी टीम आपकी मदद करेगी।',
    address: ['नौ देवी मंदिर के सामने,', 'जी.टी. रोड, नौरंगाबाद,', 'अलीगढ़, उत्तर प्रदेश 202001'],
    phone: 'फ़ोन', hoursLabel: 'समय', hours: 'सोमवार–रविवार, सुबह 9 बजे से रात 9 बजे तक',
  },
  footer: {
    statement: ['अलीगढ़ में प्रोफेशनल ड्राई क्लीनिंग। ', 'आपके पसंदीदा कपड़ों की खास देखभाल', ` — ${business.established} से।`],
    explore: 'देखें', contact: 'संपर्क', hours: 'समय', payments: 'नकद और UPI स्वीकार',
    rights: (y: number) => `© ${y} R K Dryers. सर्वाधिकार सुरक्षित।`, place: 'नौरंगाबाद, अलीगढ़',
    address: 'नौ देवी मंदिर के सामने, जी.टी. रोड, नौरंगाबाद, अलीगढ़, उत्तर प्रदेश 202001',
  },
};

export const content: Record<Lang, Content> = { en, hi };
