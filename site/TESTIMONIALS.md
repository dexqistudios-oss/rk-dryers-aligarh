# Managing Testimonials

All testimonials live in `src/data/testimonials.ts`. Nothing is published until you approve it.

## Approve a testimonial
1. Confirm the wording and star rating with the customer.
2. Paste their confirmed words into `originalReview` (you can start from `draftReview`).
3. Set `rating` to the rating they actually gave, from 1 to 5 (for example `rating: 4`). Use `null` if they gave no rating; no stars will be shown.
4. Set `source` to where the review was given, for example `'In store'` or `'WhatsApp'`. Do not write "Google" unless it really is a Google review.
5. Set `approved: true`.
6. Run `npm run build` and publish.

A record is shown only if `approved` is `true` **and** `originalReview` is filled in.

## Edit
Change `originalReview` and rebuild. `draftReview` is never shown on the live site.

## Reorder
Lower `displayOrder` numbers appear first. Records with `featured: true` appear before all others.

## Remove
Set `approved: false`, or delete the record.

## Notes
- If no testimonial is approved, the whole section is hidden on the live site.
- The development preview (`npm run dev`) shows all drafts with **sample** star ratings and a clear
  "Development preview" label so the layout can be reviewed. These never appear in `npm run build` output.
- No review/rating structured data (aggregateRating) is generated.
