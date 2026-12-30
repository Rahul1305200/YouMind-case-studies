# YouMind: Case Studies section and new menu

Finished design for TeamHub task 194. Four new pages, the new menu, three footer links and six links on existing pages.

The words and figures are Keith's and final. Please copy them exactly and round nothing.

| Page | File | Address on the site |
| --- | --- | --- |
| Case Studies | `index.html` | `/case-studies/` |
| US practice | `us-practice/index.html` | `/case-studies/us-practice/` |
| Company team | `company-team/index.html` | `/case-studies/company-team/` |
| Resort partners | `resort-partners/index.html` | `/case-studies/resort-partners/` |

## To apply on WordPress

1. **PDFs.** Upload the three files in `assets/pdf/` to the media library. Point every "Download the PDF" button at them. There are 6 buttons: 3 on the main page and 1 on each case study. No form.
2. **Pages.** Create the four pages with the addresses above. The three case studies are children of Case Studies. Take everything inside `<main class="cs-page">` and load `assets/case-studies.css`. The main page also needs `assets/case-studies.js` for the four topic buttons.
3. **Top of the page.** The mint area runs behind the menu (`margin-top:-99px`, and `-89px` below 1200 pixels), like the site's own hero. If the theme already adds space there, change only that value.
4. **Titles, descriptions and schema.** Take them from the `<head>` of each file. Set `datePublished` and `dateModified` to the real day. The files say 2026-12-31. If the SEO plugin already adds a breadcrumb schema, keep only one.
5. **Links between the pages** are relative here. On the site they are `/case-studies/...`.
6. **Test the four pages**, then do steps 7 to 9 at the same time.
7. **Menu, on every page.** Offerings, How it works, Case Studies, Testimonials, The Science, Resources. Offerings and The Science keep their sub-menus. Resources opens to Insights, Podcasts and Faqs; on a phone it is a heading with the three links under it. The code is in the header of each file, the styles are in `assets/site-wide.css`. **Do not switch the menu before the pages are live.**
8. **Footer.** Add Case Studies, Podcasts and Faqs under Resources. Keep every link it has now.
9. **Six links on existing pages.** The HTML is in `links-for-existing-pages.html`, the styles are in `assets/site-wide.css`. The pictures in `placement/` show each one in its place on the live page. On the home page, put it inside the section's container so it keeps the space below it.
10. **Sitemap.** Check that the four pages are in it.

## Check when it is live

- [ ] The four pages open at the addresses above
- [ ] The menu order is right on every page, on desktop and phone
- [ ] The three PDFs open without signing in to Google
- [ ] The six links work
- [ ] Google's Rich Results Test shows no errors on the four pages
- [ ] On a 390 pixel phone nothing runs off the screen

## What differs from Keith's files, on purpose

- **Header and footer** are the site's own, not the simplified ones in the design.
- **On phones** the three figures and the chart bars of the first card did not fit in the reference. They now stand one under the other. Same words, same figures.
- **The topic buttons** show one kind of case study. In the reference they jump to the card.
- **The safety line** from the design's footer stands above the site's footer, so no text is lost.
