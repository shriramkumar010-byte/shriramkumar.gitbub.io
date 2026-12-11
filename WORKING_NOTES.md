# Working notes और rules

Portfolio project पर काम करते समय पहले यह file पढ़ें। Last updated: 11 Dec 2026.

## Rules

1. **Resume ही सच है।** Experience, dates, titles, skills और numbers `public/assets/resume/Shriram_Kumar_Resume.pdf` से ही लिए जाएँ। अपने मन से कोई claim या number न जोड़ें।
2. **Theme: साफ, सफेद (light), professional।** गहरा काला accent (buttons, links; नीला नहीं), Geist font। हर section का background उसके काम से जुड़ा और अलग हो। Galaxy और pink theme Shriram को पसंद नहीं आए। Emoji और skill percentage bars नहीं।
   **Single page:** सब कुछ `app/page.tsx` में, scroll करने पर navigation बदले।
3. **Mobile पर कुछ न टूटे।** हर बदलाव 320, 375, 768, 1024 और 1440px पर जाँचें।
4. **Technology: Next.js, static export।** GitHub Pages पर Node server नहीं चलता, इसलिए API routes या server actions न जोड़ें।
5. **Commit या push तभी करें जब Shriram कहें।** Push से live site बदलती है।
6. यह file public repo में है, इसलिए इसमें password, key या निजी जानकारी न लिखें।

## चलाना

| काम | Command |
|---|---|
| Computer पर देखना (तेज़) | `npm run build`, फिर `npm start`, फिर http://localhost:3000 |
| Final build | `npm run build` (नतीजा `out/` में) |
| Test (build के बाद) | `npm run typecheck` और `npm test` |

## Live करने से पहले (सिर्फ एक बार)

GitHub repo में Settings > Pages > Source को **GitHub Actions** करें, उसके बाद push करें। ऐसा न करने पर live site टूट जाएगी, क्योंकि अब main folder में `index.html` नहीं है। उसके बाद हर push पर `.github/workflows/ci-cd.yml` site को test, build, publish और release करता है (test में गलती मिले तो publish नहीं होती)।

## Project की संरचना

| जगह | क्या है |
|---|---|
| `lib/content.json` | सारा content: jobs, skills, projects, services, blog |
| `lib/data.ts` | नाम, email, phone, links |
| `app/page.tsx` | पूरा single page, सारे sections |
| `app/globals.css` | सारा design; रंग सबसे ऊपर |
| `components/Nav.tsx` | Navigation, scroll के साथ बदलने वाला highlight |
| `components/Backdrop.tsx` | हर section का background चित्र (SVG) |
| `components/ContactForm.tsx` | Contact form और उसका popup |
| `components/TechSphere.tsx` | Skills का 3D globe |
| `public/assets/` | तस्वीरें, websites के screenshots, resume PDF |
| `scripts/post-build.mjs` | पुराने links (`/about.html`) को सही section पर भेजता है |
| `legacy/` | पुरानी HTML site का backup (publish नहीं होता) |

Experience बदलनी हो तो `lib/content.json` और PDF बदलें।

## Shriram ने क्या कहा (11 Dec 2026)

- [x] Notes और rules की file, project समझना, नए resume से update
- [x] Professional design
- [x] Next.js में convert, galaxy theme, 3D, mobile responsive
- [x] असली single page और नया professional theme
- [x] Higgsfield की `higgsfield-generate` और `higgsfield-websites` skills और CLI 1.2.2 install। `higgsfield website deploy` site को तुरंत public करता है, इसलिए Shriram के कहने पर ही चलाएँ
- [x] Contact form का popup और © का अपने आप बदलने वाला साल
- [x] Galaxy हटाकर light theme और हर section का अलग background
- [x] Contact form Web3Forms से mail भेजता है; key `lib/data.ts` में है (यह public key है)
- [x] Speed: पीछे की live 3D galaxy हटाई। साइट दिखाने के लिए `npm run build` फिर `npm start`; `npm run dev` धीमा है, सिर्फ बदलाव करते समय चलाएँ
- [x] SEO: title, description, sharing image (`public/og.jpg`), sitemap, robots, Google के लिए structured data (`components/StructuredData.tsx`)। Lighthouse (local): SEO, Accessibility, Best Practices 100; mobile speed 81 से 94, desktop 100
- [x] Live किया (11 Dec 2026), CI/CD के साथ
- [x] नया resume (12 Dec 2026) लगाया। Download करने पर file का नाम उस दिन की तारीख के साथ आता है, जैसे `Shriram_Kumar_Resume_12-12-2026.pdf` (`components/ResumeLink.tsx`)
- [ ] GitHub Pages Source को GitHub Actions करना
- [ ] Google Search Console में sitemap जमा करना

## Shriram से पूछना बाकी है

1. **MBS Formulation / Accutech ERP:** नए resume में उसी समय Allifyd है, इसलिए job की जगह Allifyd लिखा है। Projects और Blog में Accutech अभी भी है।
2. **"AWS Certified DevOps Engineer":** issuer "LinkedIn Learning" लिखा है, जो AWS का official certificate नहीं है। Resume में भी नहीं है।
3. **Services page:** Kubernetes, Terraform, Flutter, React Native, WordPress और Shopify resume में नहीं हैं।
4. **Projects page:** resume का JoinCommunity project अभी नहीं जुड़ा है।
5. **Blog:** cards के पीछे पूरे लेख नहीं हैं।
6. **Project screenshots:** live websites के home page से 11 Dec 2026 को लिए गए। Websites बदलें तो दोबारा लें।
7. **हटाए गए buttons:** "Live Demo" (कहीं नहीं जाते थे) और "Source" (सिर्फ GitHub profile खोलते थे)। असली links मिलें तो `lib/content.json` में जोड़ें।
8. **srmkr.com:** नए resume में website `srmkr.com` लिखी है, पर site अभी `shriramkumar010-byte.github.io` पर है। Domain जोड़ना है तो `lib/data.ts` का `site` और GitHub Pages में custom domain बदलें।
