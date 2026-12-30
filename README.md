# YouMind: Case Studies section and new menu

Finished design for TeamHub task 194. Four new pages, the new menu, three footer links and six links on existing pages.

The words and figures are Keith's and final. Please copy them exactly and round nothing. The look is YouMind's own: the site's widgets, photos and icons.

**Keith should see the four pages before they go live**, because his check says "match the design" and the look is now the site's, not the one in his pictures.

| Page | File | Address on the site |
| --- | --- | --- |
| Case Studies | `index.html` | `/case-studies/` |
| US practice | `us-practice/index.html` | `/case-studies/us-practice/` |
| Company team | `company-team/index.html` | `/case-studies/company-team/` |
| Resort partners | `resort-partners/index.html` | `/case-studies/resort-partners/` |

## To apply on WordPress

1. **PDFs.** Upload the three files in `assets/pdf/` to the media library. Point every "Download the PDF" button at them. There are 6 buttons: 3 on the main page and 1 on each case study. No form.
2. **Pages.** Create the four pages with the addresses above. The three case studies are children of Case Studies. Take everything inside `<main class="csx-page">`, keep that class around it, and load `assets/case-studies.css` on all four. The main page also needs `assets/case-studies.js` for the four topic buttons.
3. **Widgets.** Where the site has the widget, use it: Split Hero, Plan Cards, Metrics Block, FAQ and CTA Band. A comment in the HTML names each one. The sections with `csx-` classes have no widget; paste them as HTML. The pictures and icons are in `assets/images/`: upload them and change the paths.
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

- **The look** is the site's own: its widgets, colors, photos and icons. The words, the figures and the lengths of the chart bars are his.
- **Labels in capitals** ("JUNE", "MOST USED") are shown in normal case, like the rest of the site.
- **The order** is his. In three places two neighbors swapped sides: a status label and its title, the chart and its text on Company team, and the link and the two figures on Resort partners.
- **The FAQ** opens with a click, like the site's own. In the reference all answers are open.
- **The topic buttons** show one kind of case study. In the reference they jump to the card.
- **Header and footer** are the site's own, not the simplified ones in the design. The safety line from his footer stands at the end of each page.
