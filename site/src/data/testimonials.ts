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
  { id: 'lalit', customerName: 'Lalit', originalReview: "What I appreciate most is the consistency. There's a certain reassurance in knowing your favourite clothes are in experienced hands.", draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 1, featured: false },
  { id: 'kaushal', customerName: 'Kaushal', originalReview: 'Professional service, reasonable pricing and genuine attention to detail. Exactly what you expect from a dependable dry cleaner.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 2, featured: false },
  { id: 'abhinav', customerName: 'Abhinav', originalReview: 'The finishing on my formal wear was particularly impressive. Everything looked crisp and beautifully presented.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 3, featured: false },
  { id: 'divyakant', customerName: 'Divyakant', originalReview: 'A refreshing combination of traditional craftsmanship and personal service. They take the time to understand what each garment needs.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 4, featured: false },
  { id: 'suhana', customerName: 'Suhana', originalReview: "I'm very particular about my embroidered outfits. Finding someone who understands delicate fabrics makes such a difference.", draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 5, featured: false },
  { id: 'sonu', customerName: 'Sonu', originalReview: 'Kapdon ki finishing bahut achhi hai aur rates bhi reasonable hain. Service se kaafi khush hoon.', draftReview: '', language: 'hinglish', rating: null, approved: true, source: '', displayOrder: 6, featured: false },
  { id: 'shubham', customerName: 'Shubham', originalReview: 'From everyday shirts to special occasion wear, the attention to detail is something I genuinely appreciate.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 7, featured: false },
  { id: 'rajat', customerName: 'Rajat', originalReview: 'Reliable service and a straightforward experience. I particularly appreciate the clarity around pricing and collection.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 8, featured: false },
  { id: 'dhruv', customerName: 'Dhruv', originalReview: 'The convenience of arranging pickup through WhatsApp makes the entire experience effortless.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 9, featured: false },
  { id: 'shivangi', customerName: 'Shivangi', originalReview: "My sarees are more than just clothes to me. It's comforting to find people who understand their sentimental value.", draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 10, featured: false },
  { id: 'manju', customerName: 'Manju', originalReview: 'मेरी सिल्क की साड़ियों की सफाई और फिनिशिंग बहुत अच्छी रही। कपड़ों का ध्यान रखने का इनका तरीका मुझे बेहद पसंद आया।', draftReview: '', language: 'hi', rating: null, approved: true, source: '', displayOrder: 11, featured: false },
  { id: 'shalini', customerName: 'Shalini', originalReview: 'The care given to delicate embroidery and traditional outfits is what makes this place stand out for me.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 12, featured: false },
  { id: 'pooja', customerName: 'Pooja', originalReview: 'शादी और त्योहारों के महंगे कपड़ों के लिए एक भरोसेमंद जगह। काम में सफाई और व्यवहार में अपनापन है।', draftReview: '', language: 'hi', rating: null, approved: true, source: '', displayOrder: 13, featured: false },
  { id: 'shreya', customerName: 'Shreya', originalReview: "It's the little details that matter. The way garments are handled, finished and returned makes the experience feel personal.", draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 14, featured: false },
  { id: 'nidhi', customerName: 'Nidhi', originalReview: 'I appreciate how carefully they handle delicate fabrics. The service feels thoughtful from start to finish.', draftReview: '', language: 'en', rating: null, approved: true, source: '', displayOrder: 15, featured: false },
  { id: 'chayya', customerName: 'Chayya', originalReview: 'Purani aur favourite sarees kisi ko dene mein hesitation hoti hai. Yahan kapdon ki care dekhkar kaafi tasalli mili.', draftReview: '', language: 'hinglish', rating: null, approved: true, source: '', displayOrder: 16, featured: false },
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
