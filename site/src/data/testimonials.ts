// Customer testimonials. Only records with approved: true are published.
// See TESTIMONIALS.md for how to approve, edit, rate and reorder.

export type ReviewLanguage = 'en' | 'hi' | 'hinglish';
export type Rating = 1 | 2 | 3 | 4 | 5;

export interface Testimonial {
  id: string;
  customerName: string;
  originalReview: string; // customer's confirmed wording (fill in when approving)
  draftReview: string; // editorial draft awaiting customer confirmation
  language: ReviewLanguage;
  rating: Rating | null; // confirmed rating only; never estimate
  approved: boolean;
  source: string; // where the review was given, e.g. 'In store', 'WhatsApp'
  displayOrder: number;
  featured: boolean;
}

export const testimonials: Testimonial[] = [
  { id: 'lalit', customerName: 'Lalit', originalReview: '', draftReview: "What I appreciate most is the consistency. There's a certain reassurance in knowing your favourite clothes are in experienced hands.", language: 'en', rating: null, approved: false, source: '', displayOrder: 1, featured: false },
  { id: 'kaushal', customerName: 'Kaushal', originalReview: '', draftReview: 'Professional service, reasonable pricing and genuine attention to detail. Exactly what you expect from a dependable dry cleaner.', language: 'en', rating: null, approved: false, source: '', displayOrder: 2, featured: false },
  { id: 'abhinav', customerName: 'Abhinav', originalReview: '', draftReview: 'The finishing on my formal wear was particularly impressive. Everything looked crisp and beautifully presented.', language: 'en', rating: null, approved: false, source: '', displayOrder: 3, featured: false },
  { id: 'divyakant', customerName: 'Divyakant', originalReview: '', draftReview: 'A refreshing combination of traditional craftsmanship and personal service. They take the time to understand what each garment needs.', language: 'en', rating: null, approved: false, source: '', displayOrder: 4, featured: false },
  { id: 'suhana', customerName: 'Suhana', originalReview: '', draftReview: "I'm very particular about my embroidered outfits. Finding someone who understands delicate fabrics makes such a difference.", language: 'en', rating: null, approved: false, source: '', displayOrder: 5, featured: false },
  { id: 'sonu', customerName: 'Sonu', originalReview: '', draftReview: 'Kapdon ki finishing bahut achhi hai aur rates bhi reasonable hain. Service se kaafi khush hoon.', language: 'hinglish', rating: null, approved: false, source: '', displayOrder: 6, featured: false },
  { id: 'shubham', customerName: 'Shubham', originalReview: '', draftReview: 'From everyday shirts to special occasion wear, the attention to detail is something I genuinely appreciate.', language: 'en', rating: null, approved: false, source: '', displayOrder: 7, featured: false },
  { id: 'rajat', customerName: 'Rajat', originalReview: '', draftReview: 'Reliable service and a straightforward experience. I particularly appreciate the clarity around pricing and collection.', language: 'en', rating: null, approved: false, source: '', displayOrder: 8, featured: false },
  { id: 'dhruv', customerName: 'Dhruv', originalReview: '', draftReview: 'The convenience of arranging pickup through WhatsApp makes the entire experience effortless.', language: 'en', rating: null, approved: false, source: '', displayOrder: 9, featured: false },
  { id: 'shivangi', customerName: 'Shivangi', originalReview: '', draftReview: "My sarees are more than just clothes to me. It's comforting to find people who understand their sentimental value.", language: 'en', rating: null, approved: false, source: '', displayOrder: 10, featured: false },
  { id: 'manju', customerName: 'Manju', originalReview: '', draftReview: 'मेरी सिल्क की साड़ियों की सफाई और फिनिशिंग बहुत अच्छी रही। कपड़ों का ध्यान रखने का इनका तरीका मुझे बेहद पसंद आया।', language: 'hi', rating: null, approved: false, source: '', displayOrder: 11, featured: false },
  { id: 'shalini', customerName: 'Shalini', originalReview: '', draftReview: 'The care given to delicate embroidery and traditional outfits is what makes this place stand out for me.', language: 'en', rating: null, approved: false, source: '', displayOrder: 12, featured: false },
  { id: 'pooja', customerName: 'Pooja', originalReview: '', draftReview: 'शादी और त्योहारों के महंगे कपड़ों के लिए एक भरोसेमंद जगह। काम में सफाई और व्यवहार में अपनापन है।', language: 'hi', rating: null, approved: false, source: '', displayOrder: 13, featured: false },
  { id: 'shreya', customerName: 'Shreya', originalReview: '', draftReview: "It's the little details that matter. The way garments are handled, finished and returned makes the experience feel personal.", language: 'en', rating: null, approved: false, source: '', displayOrder: 14, featured: false },
  { id: 'nidhi', customerName: 'Nidhi', originalReview: '', draftReview: 'I appreciate how carefully they handle delicate fabrics. The service feels thoughtful from start to finish.', language: 'en', rating: null, approved: false, source: '', displayOrder: 15, featured: false },
  { id: 'chayya', customerName: 'Chayya', originalReview: '', draftReview: 'Purani aur favourite sarees kisi ko dene mein hesitation hoti hai. Yahan kapdon ki care dekhkar kaafi tasalli mili.', language: 'hinglish', rating: null, approved: false, source: '', displayOrder: 16, featured: false },
];

export interface DisplayTestimonial {
  id: string;
  name: string;
  text: string;
  language: ReviewLanguage;
  rating: Rating | null;
  source: string;
  sample: boolean;
}

const byOrder = (a: Testimonial, b: Testimonial) => Number(b.featured) - Number(a.featured) || a.displayOrder - b.displayOrder;

// Build-time only. Production: approved records with confirmed wording. Dev: labelled draft preview.
export const getDisplayTestimonials = (dev: boolean): DisplayTestimonial[] => {
  const published = testimonials
    .filter((t) => t.approved && t.originalReview.trim())
    .sort(byOrder)
    .map((t) => ({ id: t.id, name: t.customerName, text: t.originalReview, language: t.language, rating: t.rating, source: t.source, sample: false }));
  if (published.length || !dev) return published;
  const sampleRatings: Rating[] = [5, 4, 5];
  return [...testimonials].sort(byOrder).map((t, i) => ({
    id: t.id, name: t.customerName, text: t.draftReview, language: t.language,
    rating: sampleRatings[i % sampleRatings.length], source: 'Sample', sample: true,
  }));
};
