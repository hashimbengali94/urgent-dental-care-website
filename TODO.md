# Urgent Dental Care Website - TODO

## Priority 1: Immediate (Before Go-Live)

### Connect Custom Domain
1. Go to your Vercel project dashboard
2. Settings > Domains
3. Add `urgentdentalcare.us`
4. Update your domain registrar's DNS to point to Vercel (they'll show you the records)

### Set Up Resend (Form Emails)
1. Sign up at https://resend.com (free tier: 100 emails/day)
2. Create an API key
3. In Vercel: Settings > Environment Variables > Add `RESEND_API_KEY`
4. Redeploy the project

### Replace OG Image
- The current `public/og-image.svg` is a placeholder
- Create a real 1200x630px PNG image with practice branding
- Save it as `public/og-image.png`
- This image appears when the site is shared on Facebook, Twitter, etc.

## Priority 2: SEO Setup (First Week)

### Google Business Profile (MOST IMPORTANT FOR "NEAR ME" RANKINGS)
1. Go to https://business.google.com
2. Claim or create your business listing
3. Add: business name, address, phone, hours, services, photos
4. Respond to every Google review
5. Post updates weekly (photos, offers, news)

### Google Search Console
1. Go to https://search.google.com/search-console
2. Add property: `urgentdentalcare.us`
3. Verify ownership (use the HTML meta tag method)
4. Get the verification code
5. In `index.html`, uncomment the google-site-verification meta tag and add your code
6. Submit your sitemap: `https://urgentdentalcare.us/sitemap.xml`

### Google Analytics (GA4)
1. Go to https://analytics.google.com
2. Create a new GA4 property for `urgentdentalcare.us`
3. Get your Measurement ID (starts with `G-`)
4. In `index.html`, uncomment the Google Analytics script block
5. Replace `G-XXXXXXXXXX` with your actual Measurement ID
6. Redeploy

## Priority 3: Ongoing SEO (First Month)

### Get Reviews
- Ask every happy patient to leave a Google review
- Ideal keywords in reviews: "emergency dentist", "Warrenton", "same day"
- Respond to every review (positive and negative)
- Goal: 20+ reviews in the first 3 months

### Build Backlinks (Get Listed On)
- [ ] Yelp (https://biz.yelp.com)
- [ ] Healthgrades (https://update.healthgrades.com)
- [ ] Zocdoc (https://www.zocdoc.com/join)
- [ ] WebMD (https://doctor.webmd.com)
- [ ] BBB (https://www.bbb.org)
- [ ] Warrenton Chamber of Commerce
- [ ] Fauquier County business directory
- [ ] DentistDirectory.com
- [ ] 1-800-Dentist

### Add Real Photos
- Dr. Ahmad headshot (replace the "AA" placeholder on About page)
- Office exterior
- Reception/waiting area
- Treatment rooms
- Staff photos

### Write More Blog Posts (Monthly)
Ideas for high-traffic keywords:
- "How much does emergency dental care cost?"
- "What to do if your tooth breaks at night"
- "Does Medicaid cover dental emergencies in Virginia?"
- "Weekend dentist in Warrenton VA"
- "Dental anxiety tips: how to overcome fear of the dentist"

## Priority 4: Advanced (After 3 Months)

### Add More Location Pages
- Centreville, VA
- Bealeton, VA
- Nokesville, VA
- Marshall, VA
- The Plains, VA
- Catlett, VA

### Consider Google Ads
- Target: "emergency dentist Warrenton VA", "dentist near me"
- Budget: Start with $10-20/day
- This gives immediate visibility while organic rankings build
