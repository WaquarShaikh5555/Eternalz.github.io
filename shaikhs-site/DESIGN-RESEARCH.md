# Shaikh's site — design research

## Reference notes

- [Material 3 typography](https://m3.material.io/styles/typography/applying-type) separates display, title, body and label roles. This site reserves a display face for short headlines, uses a quieter body face for reading, and keeps mono labels to compact metadata.
- [Material 3 structure](https://m3.material.io/foundations/designing/structure) recommends clear information hierarchy, useful section labels, sufficient control size and recognizable focus. Navigation, links, FAQ disclosures and primary install actions are therefore semantic, keyboard reachable and visibly focused.
- [Marketing for Apps — app landing page design](https://marketingforapps.com/blog/app-landing-page-design) emphasizes an immediate value proposition, a clear primary action, credible product presentation and friction-aware install guidance. The page uses one primary APK action, explains what the APK needs, and links to the actual app documentation instead of inventing ratings or testimonials.

## Design decisions

- The main portfolio uses warm paper and evergreen. This subdomain starts from Shaikh's shipped mark and its documented palette: near-black `#090D0E`, teal `#7EB8B6`, and brass `#D0B26E`.
- The home page is a short topic directory; Focus Mode, PDF Arena, downloads, installation, Accessibility setup, privacy, terms, and FAQ each live on their own route.
- Page copy follows the app's own feature, installation, advertising, and legal documents. The privacy explanation separates on-device Focus/PDF content from account data handled by Supabase and optional ad requests handled by AdMob.
- Download variants distinguish Full from Lite: Lite does not include Focus Mode. The separate install and Accessibility guides explain the sideload route and the Android service rather than leaving a placeholder link.
- No fabricated reviews, download counts, iOS badge or claims of universal compatibility are added. The app is described as Android-only.
- The site is static and contains no analytics or form collection. Its headers restrict third-party requests to the Google Fonts stylesheet/font files.
