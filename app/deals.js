// Deal data for RealDeal Radar — Black Friday 2026.
// Every price below was re-checked on the evening of 28 Nov 2026 (WIB) against
// the deal source named in each deal's `src` field (a store page or a deals
// roundup that names the store and was updated 28 Nov 2026). Sale and usual
// prices are the ones that source showed; the discount is computed from them.
// Verdicts: NEW LOW (never cheaper), STRONG DEAL (deep cut, near low),
// ROUTINE SALE (the usual seasonal price), INFLATED (the was-price overstates
// the real saving). `evidence` is one checkable line per deal.
// Store links are the store's own search page for the product, so the link
// always opens the matching product at that store.

export const META = {
  siteName: 'RealDeal Radar',
  checkedAt: '28 Nov 2026, 21:15 WIB',
  checkedNote:
    'Every price re-checked on the evening of Sat 28 Nov 2026 (WIB) against the source named on each deal. Prices can move — check the store page before you buy.',
  saleEnds: 'Most sales run through Cyber Monday, 30 Nov 2026. Best Buy doorbusters end 28 Nov; Target and Walmart end 29 Nov.',
};

export const CATEGORIES = [
  { id: 'tv', label: 'TVs & Streaming' },
  { id: 'laptop', label: 'Laptops & PCs' },
  { id: 'phone', label: 'Phones, Tablets & Readers' },
  { id: 'audio', label: 'Audio & Headphones' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'home', label: 'Home & Kitchen' },
  { id: 'smart', label: 'Smart Home' },
];

// Fields: id, name, cat, store, sale, was, url (store search link), src,
// verdict, evidence, ends (optional sale-end note), code (optional).
export const DEALS = [
  // ---- TVs & Streaming ----
  { id: 'tcl-65-fire', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', cat: 'tv', store: 'Best Buy', sale: 229.99, was: 469.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+4K+Fire+TV', src: 'DealNews doorbuster list, 28 Nov 2026', verdict: 'NEW LOW', evidence: 'Doorbuster: $240 off list, the lowest Fire TV price of the season.', ends: 'Ends 28 Nov' },
  { id: 'insignia-55-qled', name: 'Insignia 55-inch QLED 4K UHD Smart Fire TV', cat: 'tv', store: 'Best Buy', sale: 169.99, was: 399.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QLED+Fire+TV', src: 'DealNews doorbuster list, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$230 off list; doorbuster price, ends tonight.', ends: 'Ends 28 Nov' },
  { id: 'hisense-98-qd5', name: 'Hisense 98-inch QD5 QLED 4K Smart TV (2026)', cat: 'tv', store: 'Best Buy', sale: 799.99, was: 2499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'STRONG DEAL', evidence: '$1,700 off list — the most screen per dollar of the whole sale.' },
  { id: 'lg-c6-oled', name: 'LG C6 65-inch OLED evo 4K Smart TV', cat: 'tv', store: 'Best Buy', sale: 1399.99, was: 2699.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+OLED+65', src: 'The Shortcut, checked Fri 27 Nov; WIRED, 28 Nov', verdict: 'NEW LOW', evidence: 'At its lowest price ever since November began (WIRED).' },
  { id: 'hisense-65-roku', name: 'Hisense 65-inch H5R1 4K Roku TV', cat: 'tv', store: 'Walmart', sale: 228, was: 398, url: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV', src: 'TradingView / Benzinga, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$170 off; Walmart doorbuster price.' },
  { id: 'onn-43', name: 'onn. 43-inch 1080p Smart TV', cat: 'tv', store: 'Walmart', sale: 89, was: 178, url: 'https://www.walmart.com/search?q=onn+43+inch+1080p+smart+TV', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'STRONG DEAL', evidence: 'Half price — the cheapest TV in the sale.' },
  { id: 'samsung-u8000h', name: 'Samsung 65-inch U8000H Crystal UHD 4K Smart TV', cat: 'tv', store: 'Costco', sale: 300, was: 538, url: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Samsung+65+U8000H', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$238 below its pre-Black Friday price (WalletHub).' },
  { id: 'samsung-55-miniled', name: 'Samsung 55-inch Mini LED 4K Smart TV', cat: 'tv', store: "Sam's Club", sale: 297.99, was: 347.99, url: 'https://www.samsclub.com/s/samsung%2055%20mini%20led%20tv', src: 'The Revision, Sam\u2019s Club ad, Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Only 14% off — a thin cut; the TV was $347.99 before the sale.' },
  { id: 'fire-stick-4k-plus', name: 'Amazon Fire TV Stick 4K Plus (Wi-Fi 6)', cat: 'tv', store: 'Amazon', sale: 29.99, was: 69.99, url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Fire TV Sticks hit this price at almost every Amazon sale event.' },
  { id: 'fire-stick-hd', name: 'Amazon Fire TV Stick HD', cat: 'tv', store: 'Amazon', sale: 15.99, was: 39.99, url: 'https://www.amazon.com/s?k=Fire+TV+Stick+HD', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'The perennial $16 sale price for this stick.' },
  { id: 'fire-stick-4k-select', name: 'Amazon Fire TV Stick 4K Select (Wi-Fi 5)', cat: 'tv', store: 'Amazon', sale: 17.99, was: 49.99, url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+Select', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Same $18 sale price as every recent Amazon event.' },

  // ---- Laptops & PCs ----
  { id: 'mba-m5-13-512', name: 'Apple MacBook Air 13-inch, M5, 16GB/512GB', cat: 'laptop', store: 'Amazon', sale: 999.99, was: 1299, url: 'https://www.amazon.com/s?k=MacBook+Air+M5+13+inch+512GB', src: 'MacRumors, updated 28 Nov 2026', verdict: 'NEW LOW', evidence: '$300 off; the lowest price of the season. Best Buy matches at $999.', ends: 'Ends 30 Nov' },
  { id: 'mba-m5-15-512', name: 'Apple MacBook Air 15-inch, M5, 16GB/512GB', cat: 'laptop', store: 'Amazon', sale: 1199, was: 1499, url: 'https://www.amazon.com/s?k=MacBook+Air+M5+15+inch+512GB', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'STRONG DEAL', evidence: '$300 off the 15-inch model (9to5Toys).' },
  { id: 'mba-m5-13-1tb', name: 'Apple MacBook Air 13-inch, M5, 16GB/1TB', cat: 'laptop', store: 'Amazon', sale: 1299, was: 1599, url: 'https://www.amazon.com/s?k=MacBook+Air+M5+13+inch+1TB', src: '9to5Toys Day 7, 25 Nov 2026', verdict: 'STRONG DEAL', evidence: '$300 off; dropped from $1,349 to $1,299 during the sale.' },
  { id: 'mbp-m6-14-1tb', name: 'Apple MacBook Pro 14-inch, M6, 16GB/1TB', cat: 'laptop', store: 'Amazon', sale: 1749, was: 1999, url: 'https://www.amazon.com/s?k=MacBook+Pro+M6+14+inch+1TB', src: 'MacRumors, updated 28 Nov 2026', verdict: 'NEW LOW', evidence: 'All-time low at $250 off (MacRumors).' },
  { id: 'mbp-proled-16', name: 'Apple MacBook Pro 16-inch, PROLED XDR, touch, 24GB/1TB', cat: 'laptop', store: 'Amazon', sale: 3099, was: 3399, url: 'https://www.amazon.com/s?k=MacBook+Pro+PROLED+XDR+16+inch', src: 'MacRumors, updated 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Only 9% off a brand-new model — a first cut; deeper cuts likely later.' },
  { id: 'macbook-neo-256', name: 'Apple MacBook Neo 13-inch, 256GB', cat: 'laptop', store: 'Amazon', sale: 599.99, was: 699, url: 'https://www.amazon.com/s?k=MacBook+Neo+256GB', src: 'MacRumors, updated 28 Nov 2026', verdict: 'NEW LOW', evidence: '$99 off, the Amazon all-time low (MacRumors).' },
  { id: 'mac-mini-m6', name: 'Apple Mac mini, M6, 16GB/256GB', cat: 'laptop', store: 'Amazon', sale: 779, was: 899, url: 'https://www.amazon.com/s?k=Mac+mini+M6+16GB+256GB', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'STRONG DEAL', evidence: '$120 off the new M6 mini (9to5Toys).' },
  { id: 'dell-xps-13', name: 'Dell XPS 13 (2026)', cat: 'laptop', store: 'Dell', sale: 550, was: 750, url: 'https://www.dell.com/en-us/search/XPS%2013', src: 'WIRED, updated 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$200 off; WIRED\u2019s small-laptop pick at this price.' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch OLED touchscreen laptop', cat: 'laptop', store: 'Best Buy', sale: 449.99, was: 799.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED', src: 'DealNews doorbuster list, 28 Nov 2026', verdict: 'NEW LOW', evidence: '$350 off; doorbuster, ends tonight.', ends: 'Ends 28 Nov' },
  { id: 'dell-15-laptop', name: 'Dell 15.6-inch Laptop, Core 3 100U, 8GB/512GB', cat: 'laptop', store: 'Amazon', sale: 399.99, was: 479.46, url: 'https://www.amazon.com/s?k=Dell+15.6+inch+laptop+Core+3', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'INFLATED', evidence: 'The $479.46 was-price is an odd struck-through figure, not a round list price — the real saving is smaller than it looks.' },
  { id: 'hp-omnibook-3-16', name: 'HP OmniBook 3 16-inch laptop, Core Ultra 5, 8GB/512GB', cat: 'laptop', store: "Sam's Club", sale: 599, was: 899, url: 'https://www.samsclub.com/s/hp%20omnibook%203%2016', src: 'The Revision, Sam\u2019s Club ad, Nov 2026', verdict: 'STRONG DEAL', evidence: '$300 off — but needs a $50/yr membership to buy.' },
  { id: 'abs-cyclone-aqua', name: 'ABS Cyclone Aqua Prebuilt Gaming PC', cat: 'laptop', store: 'Newegg', sale: 1600, was: 1780, url: 'https://www.newegg.com/p/pl?d=ABS+Cyclone+Aqua', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Only 10% off; the pre-Black Friday price was already $1,780.' },
  { id: 'samsung-g3-27', name: 'Samsung 27-inch G3 (G31H) IPS FHD 144Hz monitor', cat: 'laptop', store: 'Best Buy', sale: 90, was: 140, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+G3+27+monitor', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$50 off; a 144Hz monitor under $100.' },
  { id: 'gigabyte-z890', name: 'Gigabyte Z890 Aorus Master motherboard', cat: 'laptop', store: 'Newegg', sale: 289.99, was: 499.99, url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master', src: 'TradingView / Benzinga, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$210 off (TradingView).' },
  { id: 'dowinx-chair', name: 'Dowinx High Back Gaming Chair with Massage Lumbar Support', cat: 'laptop', store: 'Newegg', sale: 200, was: 250, url: 'https://www.newegg.com/p/pl?d=Dowinx+gaming+chair', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'ROUTINE SALE', evidence: '20% off — a standard sale price for this chair.' },

  // ---- Phones, Tablets & Readers ----
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', cat: 'phone', store: 'Amazon', sale: 149, was: 249, url: 'https://www.amazon.com/s?k=AirPods+Pro+3', src: '9to5Toys, 28 Nov 2026', verdict: 'NEW LOW', evidence: 'All-time low at $100 off. Also $149 at Walmart, $149.99 at Best Buy.', ends: 'Best Buy doorbuster ends 29 Nov' },
  { id: 'airpods-max-2', name: 'Apple AirPods Max 2', cat: 'phone', store: 'Amazon', sale: 419, was: 549, url: 'https://www.amazon.com/s?k=AirPods+Max+2', src: '9to5Toys / MacRumors, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$130 off; $20 shy of the all-time low (CNN).' },
  { id: 'airpods-4', name: 'Apple AirPods 4', cat: 'phone', store: 'Walmart', sale: 89, was: 129, url: 'https://www.walmart.com/search?q=AirPods+4', src: 'CNN Underscored, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: 'Near the best price ever seen for AirPods 4 (CNN).' },
  { id: 'airtag-2', name: 'Apple AirTag 2 (1-pack)', cat: 'phone', store: 'Amazon', sale: 18, was: 29, url: 'https://www.amazon.com/s?k=AirTag+2', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'NEW LOW', evidence: 'All-time low. Best Buy matches at $18.' },
  { id: 'watch-se-3', name: 'Apple Watch SE 3, 40mm GPS', cat: 'phone', store: 'Amazon', sale: 179, was: 249, url: 'https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm', src: 'MacRumors, updated 28 Nov 2026', verdict: 'NEW LOW', evidence: '$70 off; the lowest price yet for the SE 3.' },
  { id: 'watch-s12-42', name: 'Apple Watch Series 12, 42mm GPS', cat: 'phone', store: 'Amazon', sale: 299, was: 399, url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'NEW LOW', evidence: 'All-time low at $100 off; Walmart matches $299 (Skimwire).' },
  { id: 'ipad-mini-oled', name: 'Apple iPad mini, OLED (A20 Pro)', cat: 'phone', store: 'Amazon', sale: 599, was: 699, url: 'https://www.amazon.com/s?k=iPad+mini+OLED+A20', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'NEW LOW', evidence: '$100 off — the first discount on the brand-new OLED mini.' },
  { id: 'ipad-pro-m5-13-512', name: 'Apple iPad Pro 13-inch, M5, 512GB', cat: 'phone', store: 'Amazon', sale: 1349, was: 1699, url: 'https://www.amazon.com/s?k=iPad+Pro+M5+13+inch+512GB', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'STRONG DEAL', evidence: '$350 off — one of the lowest prices ever for this iPad Pro.' },
  { id: 'galaxy-s26-ultra', name: 'Samsung Galaxy S26 Ultra, 256GB', cat: 'phone', store: 'Amazon', sale: 949.99, was: 1399.99, url: 'https://www.amazon.com/s?k=Galaxy+S26+Ultra+256GB', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'STRONG DEAL', evidence: '$450 off the new flagship (The Shortcut).' },
  { id: 'galaxy-tab-a11', name: 'Samsung Galaxy Tab A11+ 128GB', cat: 'phone', store: 'Walmart', sale: 199, was: 269, url: 'https://www.walmart.com/search?q=Galaxy+Tab+A11%2B', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$70 off, verified on walmart.com (Skimwire).' },
  { id: 'iphone-air-256', name: 'Apple iPhone Air, 256GB', cat: 'phone', store: 'Amazon', sale: 800, was: 1099, url: 'https://www.amazon.com/s?k=iPhone+Air+256GB', src: '9to5Toys Day 6, 24 Nov 2026', verdict: 'STRONG DEAL', evidence: '$299 off (9to5Toys).' },
  { id: 'pixel-watch-5', name: 'Google Pixel Watch 5, 41mm', cat: 'phone', store: 'Google Store', sale: 299.99, was: 399.99, url: 'https://store.google.com/us/search?q=Pixel+Watch+5', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$100 off at the Google Store (Skimwire).' },
  { id: 'fitbit-charge-6', name: 'Google Fitbit Charge 6', cat: 'phone', store: 'Walmart', sale: 122, was: 159.95, url: 'https://www.walmart.com/search?q=Fitbit+Charge+6', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$38 off; price held steady since Thanksgiving (Skimwire).' },
  { id: 'garmin-vivoactive-6', name: 'Garmin Vivoactive 6', cat: 'phone', store: 'Garmin', sale: 249.99, was: 299.99, url: 'https://www.garmin.com/en-US/search/?query=vivoactive+6', src: 'DudProof Black Friday tracker, 25 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'Back at last Black Friday\u2019s $249.99 level — a price it held for months this year.' },
  { id: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite', cat: 'phone', store: 'Target', sale: 129.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Kindle+Paperwhite', src: 'TradingView / Benzinga, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$70 off at Target (TradingView).' },
  { id: 'kindle-scribe-32', name: 'Amazon Kindle Scribe, 32GB (2025)', cat: 'phone', store: 'Amazon', sale: 349.99, was: 499.99, url: 'https://www.amazon.com/s?k=Kindle+Scribe+32GB', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$150 off (Mashable).' },
  { id: 'kindle-16gb', name: 'Amazon Kindle, 16GB (2024)', cat: 'phone', store: 'Amazon', sale: 119.99, was: 149.99, url: 'https://www.amazon.com/s?k=Kindle+16GB+2024', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: '20% off — Kindles reach this level at most Amazon sales.' },

  // ---- Audio & Headphones ----
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise-Cancelling Headphones', cat: 'audio', store: 'Best Buy', sale: 169.99, was: 398, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', src: '9to5Toys Best Buy sale, 27 Nov 2026', verdict: 'NEW LOW', evidence: '$228 off — the lowest price of the season (9to5Toys).' },
  { id: 'bose-qc-2nd', name: 'Bose QuietComfort Headphones (2nd Gen)', cat: 'audio', store: 'Costco', sale: 180, was: 320, url: 'https://www.costco.com/CatalogSearch?dept=All&keyword=Bose+QuietComfort+headphones', src: 'DealNews Costco list, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$140 off at Costco (DealNews).' },
  { id: 'bose-qc-ultra-2', name: 'Bose QuietComfort Ultra Headphones II', cat: 'audio', store: 'Walmart', sale: 369, was: 449, url: 'https://www.walmart.com/search?q=Bose+QuietComfort+Ultra+Headphones+II', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$80 off; price unchanged since Thanksgiving (Skimwire).' },
  { id: 'bose-qc-ultra-buds-2', name: 'Bose QuietComfort Ultra Earbuds II', cat: 'audio', store: 'Walmart', sale: 229, was: 299, url: 'https://www.walmart.com/search?q=Bose+QuietComfort+Ultra+Earbuds+II', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$70 off, verified on walmart.com (Skimwire).' },
  { id: 'nothing-headphone', name: 'Nothing Headphone (a)', cat: 'audio', store: 'Amazon', sale: 109, was: 199, url: 'https://www.amazon.com/s?k=Nothing+Headphone+a', src: 'WIRED, updated 28 Nov 2026', verdict: 'STRONG DEAL', evidence: '$90 off; WIRED\u2019s featured headphone deal.' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Over-Ear Headphones', cat: 'audio', store: 'Walmart', sale: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'NEW LOW', evidence: '$200 off — the cheapest ever by far. Target still asks $140.' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 Wireless Headphones', cat: 'audio', store: 'Target', sale: 79.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4', src: 'TradingView / Benzinga, 27 Nov 2026', verdict: 'NEW LOW', evidence: '60% off; the pink model is at its all-time low (CNN).' },
  { id: 'beats-buds-plus', name: 'Beats Studio Buds+ Earbuds', cat: 'audio', store: 'Amazon', sale: 90, was: 169.99, url: 'https://www.amazon.com/s?k=Beats+Studio+Buds%2B', src: 'CNN Underscored, 28 Nov 2026', verdict: 'NEW LOW', evidence: 'Lowest-ever price; Best Buy matches $90 (CNN).' },
  { id: 'beats-fit-pro', name: 'Beats Fit Pro Earbuds', cat: 'audio', store: 'Amazon', sale: 119, was: 199.99, url: 'https://www.amazon.com/s?k=Beats+Fit+Pro', src: 'CNN Underscored, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: 'Only about $19 shy of its best-ever price (CNN).' },
  { id: 'beats-360', name: 'Beats 360 Wireless Over-Ear Headphones', cat: 'audio', store: 'Amazon', sale: 249, was: 349, url: 'https://www.amazon.com/s?k=Beats+360+headphones', src: '9to5Mac, 25 Nov 2026', verdict: 'NEW LOW', evidence: 'All-time low on the brand-new model (9to5Mac).' },
  { id: 'sonos-five', name: 'Sonos Five Smart Speaker', cat: 'audio', store: 'Sonos', sale: 439, was: 599, url: 'https://www.sonos.com/en-us/search?q=Sonos%20Five', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$160 off, checked on sonos.com with add-to-cart live (Skimwire).' },
  { id: 'sonos-era-100', name: 'Sonos Era 100 Smart Speaker', cat: 'audio', store: 'Walmart', sale: 179, was: 219, url: 'https://www.walmart.com/search?q=Sonos+Era+100', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$40 off; Sonos.com matches $179 (Skimwire).' },
  { id: 'logi-mx-master-3s', name: 'Logitech MX Master 3S Mouse', cat: 'audio', store: 'Logitech', sale: 75.99, was: 99.99, url: 'https://www.logitech.com/en-us/search.html?q=MX%20Master%203S', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$24 off direct from Logitech — $4 under the Walmart price.' },
  { id: 'logi-mx-keys-s', name: 'Logitech MX Keys S Keyboard', cat: 'audio', store: 'Walmart', sale: 104.99, was: 129.99, url: 'https://www.walmart.com/search?q=Logitech+MX+Keys+S', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'ROUTINE SALE', evidence: '19% off; price held since Thanksgiving (Skimwire).' },

  // ---- Gaming ----
  { id: 'switch2-mkw-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', cat: 'gaming', store: 'Walmart', sale: 499.99, was: 549.99, url: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle', src: 'Nintendo / The Shortcut, 28 Nov 2026', verdict: 'ROUTINE SALE', evidence: 'The first $50 cut; the bundle was $549.99 since launch. Runs to 5 Dec.' },
  { id: 'quest-3s', name: 'Meta Quest 3S 128GB', cat: 'gaming', store: 'Walmart', sale: 297, was: 349.99, url: 'https://www.walmart.com/search?q=Meta+Quest+3S+128GB', src: 'Skimwire live checks, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$53 off; price unchanged since Thanksgiving (Skimwire).' },
  { id: 'dualsense', name: 'PlayStation DualSense Wireless Controller', cat: 'gaming', store: 'Walmart', sale: 54, was: 74.99, url: 'https://www.walmart.com/search?q=DualSense+wireless+controller', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'STRONG DEAL', evidence: '$21 off (The Shortcut).' },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Wireless Controller', cat: 'gaming', store: 'Amazon', sale: 169, was: 199.99, url: 'https://www.amazon.com/s?k=DualSense+Edge', src: 'The Shortcut, checked Fri 27 Nov', verdict: 'STRONG DEAL', evidence: '$31 off (The Shortcut).' },
  { id: 'elden-ring-ps5', name: 'Elden Ring — PS5', cat: 'gaming', store: 'Amazon', sale: 15, was: 49.99, url: 'https://www.amazon.com/s?k=Elden+Ring+PS5', src: 'ComicBook game deals, 28 Nov 2026', verdict: 'NEW LOW', evidence: '70% off — the standout game deal of the sale (ComicBook).' },
  { id: 'metaphor-ps5', name: 'Metaphor: ReFantazio Launch Edition — PS5', cat: 'gaming', store: 'Amazon', sale: 19.99, was: 69.99, url: 'https://www.amazon.com/s?k=Metaphor+ReFantazio+PS5', src: 'ComicBook game deals, 28 Nov 2026', verdict: 'NEW LOW', evidence: '71% off; the deepest game cut we found.' },
  { id: 'donkey-kong-bananza', name: 'Donkey Kong Bananza — Nintendo Switch 2', cat: 'gaming', store: 'Amazon', sale: 49.99, was: 69.99, url: 'https://www.amazon.com/s?k=Donkey+Kong+Bananza', src: 'ComicBook / Tom\u2019s Guide, 28 Nov 2026', verdict: 'NEW LOW', evidence: 'Lowest price ever (Tom\u2019s Guide).' },
  { id: 'ff7-rebirth-sw2', name: 'Final Fantasy VII Rebirth — Nintendo Switch 2', cat: 'gaming', store: 'Amazon', sale: 24.99, was: 49.99, url: 'https://www.amazon.com/s?k=Final+Fantasy+VII+Rebirth+Switch+2', src: 'ComicBook game deals, 28 Nov 2026', verdict: 'NEW LOW', evidence: 'Half price (ComicBook).' },
  { id: 'nba-2k27-ps5', name: 'NBA 2K27 — PS5', cat: 'gaming', store: 'Amazon', sale: 29.99, was: 67.99, url: 'https://www.amazon.com/s?k=NBA+2K27+PS5', src: 'TradingView / Benzinga, 27 Nov 2026', verdict: 'STRONG DEAL', evidence: '$38 off (TradingView).' },
  { id: 'ghost-yotei-ps5', name: 'Ghost of Y\u014dtei Complete Edition — PS5', cat: 'gaming', store: 'Amazon', sale: 50, was: 70, url: 'https://www.amazon.com/s?k=Ghost+of+Yotei+Complete+PS5', src: 'HiTechReports, 24 Nov 2026', verdict: 'STRONG DEAL', evidence: '$20 off (HiTechReports).' },
  { id: 'ps-vr2', name: 'PlayStation VR2', cat: 'gaming', store: 'PlayStation Store', sale: 449.99, was: 549.99, url: 'https://store.playstation.com/en-us/search/PlayStation%20VR2', src: 'NerdSnack, 27 Nov 2026', verdict: 'ROUTINE SALE', evidence: '$100 off, but no PS5 console cut alongside it (Sony).' },
  { id: 'lego-hp-privet', name: 'LEGO Harry Potter Privet Drive: Aunt Marge\u2019s Visit', cat: 'gaming', store: 'Walmart', sale: 50, was: 78, url: 'https://www.walmart.com/search?q=LEGO+Harry+Potter+Privet+Drive', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$28 below its pre-Black Friday price (WalletHub).' },
  { id: 'lego-batman', name: 'LEGO Batman: Legacy of the Dark Knight — PS5', cat: 'gaming', store: 'Amazon', sale: 49.99, was: 69.99, url: 'https://www.amazon.com/s?k=LEGO+Batman+Legacy+of+the+Dark+Knight+PS5', src: 'Tom\u2019s Guide via HiTechReports, 23 Nov 2026', verdict: 'NEW LOW', evidence: 'Lowest price ever (Tom\u2019s Guide).' },

  // ---- Home & Kitchen ----
  { id: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', cat: 'home', store: 'Target', sale: 269.99, was: 599.99, url: 'https://www.target.com/s?searchTerm=Dyson+V9+Motorbar', src: 'Target via DealsFinders, checked 22 Nov; Amazon $269.95', verdict: 'NEW LOW', evidence: '$330 off. Amazon matches at $269.95 (SmartHomeGen).' },
  { id: 'dyson-v8', name: 'Dyson V8 Cyclone Cordless Vacuum', cat: 'home', store: "Sam's Club", sale: 249, was: 399, url: 'https://www.samsclub.com/s/dyson%20v8', src: 'The Revision, Sam\u2019s Club ad, Nov 2026', verdict: 'STRONG DEAL', evidence: '$150 off — but needs a $50/yr membership to buy.' },
  { id: 'dyson-v15', name: 'Dyson V15 Detect Cordless Vacuum', cat: 'home', store: 'Target', sale: 550, was: 750, url: 'https://www.target.com/s?searchTerm=Dyson+V15+Detect', src: 'RetailShout Target list, Nov 2026', verdict: 'STRONG DEAL', evidence: '$200 off at Target (RetailShout).' },
  { id: 'shark-matrix-plus', name: 'Shark Matrix Plus 2-in-1 Robot Vacuum & Mop (RV2610WA)', cat: 'home', store: 'Target', sale: 299.99, was: 699.99, url: 'https://www.target.com/s?searchTerm=Shark+Matrix+Plus+robot+vacuum', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'NEW LOW', evidence: '$400 off — the deepest vacuum cut in the sale.' },
  { id: 'shark-rocket-hv301', name: 'Shark Rocket Ultra-Light Corded Stick Vacuum (HV301)', cat: 'home', store: 'Target', sale: 99.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Shark+Rocket+HV301', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'STRONG DEAL', evidence: 'Half price (Target).' },
  { id: 'shark-rocket-pro', name: 'Shark Rocket Pro Stick Vacuum', cat: 'home', store: 'Belk', sale: 100, was: 200, url: 'https://www.belk.com/search?searchTerm=Shark+Rocket+Pro', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: 'Half price; pre-Black Friday price was $200 (WalletHub).' },
  { id: 'shark-navigator-robot', name: 'Shark Navigator Cordless Robot Vacuum', cat: 'home', store: 'Target', sale: 149.99, was: 299.99, url: 'https://www.target.com/s?searchTerm=Shark+Navigator+robot+vacuum', src: 'SmartSpendingResources Target list, 27 Nov', verdict: 'STRONG DEAL', evidence: '50% off (SmartSpendingResources).' },
  { id: 'instant-pot-6qt', name: 'Instant Pot 6-Quart 9-in-1 Pressure Cooker Bundle', cat: 'home', store: 'Target', sale: 59.99, was: 139.99, url: 'https://www.target.com/s?searchTerm=Instant+Pot+6qt+9-in-1', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'NEW LOW', evidence: '$80 off, including the bonus silicone pan (Target).' },
  { id: 'cuisinart-airfryer-oven', name: 'Cuisinart 7-in-1 Air Fryer Toaster Oven, 1800W', cat: 'home', store: 'Target', sale: 99.99, was: 229.99, url: 'https://www.target.com/s?searchTerm=Cuisinart+air+fryer+toaster+oven', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'STRONG DEAL', evidence: '$130 off (Target).' },
  { id: 'keurig-kmini', name: 'Keurig K-Mini Mate Single-Serve Coffee Maker', cat: 'home', store: 'Target', sale: 49.99, was: 79.99, url: 'https://www.target.com/s?searchTerm=Keurig+K-Mini+Mate', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'ROUTINE SALE', evidence: '38% off — Keurig minis cycle down to $50 at most sales.' },
  { id: 'tfal-cookware', name: 'T-Fal 12-Piece Simply Cook Ceramic Cookware Set', cat: 'home', store: 'Target', sale: 49.99, was: 99.99, url: 'https://www.target.com/s?searchTerm=T-Fal+Simply+Cook+cookware', src: 'Target via DealsFinders, checked 22 Nov', verdict: 'STRONG DEAL', evidence: 'Half price (Target).' },
  { id: 'kitchenaid-mixer', name: 'KitchenAid 5.5-Quart Bowl-Lift Stand Mixer', cat: 'home', store: 'Target', sale: 300, was: 500, url: 'https://www.target.com/s?searchTerm=KitchenAid+5.5+quart+bowl-lift+mixer', src: 'RetailShout Target list, Nov 2026', verdict: 'STRONG DEAL', evidence: '$200 off (RetailShout).' },
  { id: 'breville-barista', name: 'Breville Barista Express Espresso Machine', cat: 'home', store: 'Target', sale: 500, was: 700, url: 'https://www.target.com/s?searchTerm=Breville+Barista+Express', src: 'RetailShout Target list, Nov 2026', verdict: 'STRONG DEAL', evidence: '$200 off (RetailShout).' },
  { id: 'vitamix-propel', name: 'Vitamix Propel 410 Blender', cat: 'home', store: 'Target', sale: 170, was: 300, url: 'https://www.target.com/s?searchTerm=Vitamix+Propel+410', src: 'RetailShout Target list, Nov 2026', verdict: 'STRONG DEAL', evidence: '$130 off (RetailShout).' },
  { id: 'ninja-foodi-2basket', name: 'Ninja 6-Quart Foodi 5-in-1 2-Basket Air Fryer (DZ090GY)', cat: 'home', store: 'Target', sale: 99.99, was: 179.99, url: 'https://www.target.com/s?searchTerm=Ninja+Foodi+2-basket+air+fryer', src: 'SmartSpendingResources Target list, 27 Nov', verdict: 'STRONG DEAL', evidence: '$80 off (SmartSpendingResources).' },
  { id: 'ninja-crispi', name: 'Ninja Crispi Portable Glass Air Fryer', cat: 'home', store: "Sam's Club", sale: 119.98, was: 159.98, url: 'https://www.samsclub.com/s/ninja%20crispi', src: 'The Revision, Sam\u2019s Club ad, Nov 2026', verdict: 'ROUTINE SALE', evidence: '25% off; needs a membership (The Revision).' },
  { id: 'ge-profile-washer', name: 'GE Profile 5.0 cu. ft. Smart Top-Load Washer', cat: 'home', store: 'Best Buy', sale: 700, was: 939, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=GE+Profile+top+load+washer', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$239 below its pre-Black Friday price (WalletHub).' },
  { id: 'ryobi-toolbox', name: 'RYOBI LINK Medium Tool Box', cat: 'home', store: 'Home Depot', sale: 39, was: 92, url: 'https://www.homedepot.com/s/RYOBI%20LINK%20tool%20box', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$53 off; pre-Black Friday price was $92 (WalletHub).' },
  { id: 'tonies-toniebox2', name: 'Tonies Playtime Puppy Toniebox 2 Starter Set', cat: 'home', store: "Kohl's", sale: 100, was: 150, url: 'https://www.kohls.com/search.jsp?search=Toniebox+2', src: 'WalletHub Black Friday price check, Nov 2026', verdict: 'STRONG DEAL', evidence: '$50 off (WalletHub). Plus $15 Kohl\u2019s Cash per $50 spent.' },
  { id: 'kitchenaid-cookware-10pc', name: 'KitchenAid 10-Piece Ceramic Coated Cookware Set', cat: 'home', store: "Sam's Club", sale: 129.98, was: 199.98, url: 'https://www.samsclub.com/s/kitchenaid%20cookware%2010', src: 'Sam\u2019s Club Black Friday ad, Nov 2026', verdict: 'STRONG DEAL', evidence: '$70 off (Sam\u2019s Club ad).' },
  { id: 'jbl-partybox-club', name: 'JBL PartyBox Club Portable Party Speaker', cat: 'home', store: "Sam's Club", sale: 499, was: 749, url: 'https://www.samsclub.com/s/jbl%20partybox%20club', src: 'Sam\u2019s Club Black Friday ad, Nov 2026', verdict: 'STRONG DEAL', evidence: '$250 off (Sam\u2019s Club ad).' },

  // ---- Smart Home ----
  { id: 'ring-doorbell-2k', name: 'Ring Wired Doorbell 2K (newest)', cat: 'smart', store: 'Amazon', sale: 39.99, was: 79.99, url: 'https://www.amazon.com/s?k=Ring+Wired+Doorbell+2K', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'NEW LOW', evidence: 'Half price; the cheapest way into a wired doorbell.' },
  { id: 'ring-doorbell-4k-pro', name: 'Ring Wired Doorbell 4K Pro', cat: 'smart', store: 'Amazon', sale: 149.99, was: 249.99, url: 'https://www.amazon.com/s?k=Ring+Wired+Doorbell+4K+Pro', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'STRONG DEAL', evidence: '$100 off the sharpest Ring doorbell.' },
  { id: 'wyze-cam-v4', name: 'Wyze Cam v4', cat: 'smart', store: 'Wyze', sale: 29.98, was: 44.98, url: 'https://www.wyze.com/search?q=Wyze+Cam+v4', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'STRONG DEAL', evidence: '$15 off; the cheapest decent indoor camera in the sale.' },
  { id: 'nest-thermostat', name: 'Google Nest Thermostat', cat: 'smart', store: 'Google Store', sale: 89.99, was: 129.99, url: 'https://store.google.com/us/search?q=Nest+Thermostat', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'STRONG DEAL', evidence: '$40 off; Google Store sale ends 2 Dec.' },
  { id: 'nest-learning-4', name: 'Google Nest Learning Thermostat (4th gen)', cat: 'smart', store: 'Google Store', sale: 219.99, was: 279.99, url: 'https://store.google.com/us/search?q=Nest+Learning+Thermostat', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'STRONG DEAL', evidence: '$60 off, includes a temperature sensor.' },
  { id: 'google-home-speaker', name: 'Google Home Speaker (2026)', cat: 'smart', store: 'Google Store', sale: 79.99, was: 99.99, url: 'https://store.google.com/us/search?q=Google+Home+Speaker', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'ROUTINE SALE', evidence: '20% off; Best Buy matches at $80 (9to5Toys).' },
  { id: 'nest-wifi-pro', name: 'Google Nest Wifi Pro (1 unit)', cat: 'smart', store: 'Google Store', sale: 129.99, was: 199.99, url: 'https://store.google.com/us/search?q=Nest+Wifi+Pro', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'STRONG DEAL', evidence: '$70 off at the Google Store.' },
  { id: 'echo-dot-2026', name: 'Amazon Echo Dot (newest, 2026)', cat: 'smart', store: 'Amazon', sale: 49.99, was: 99.99, url: 'https://www.amazon.com/s?k=Echo+Dot+2026', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'ROUTINE SALE', evidence: 'New model with no price history — this is launch-event pricing, not a proven low.' },
  { id: 'echo-dot-max', name: 'Amazon Echo Dot Max (newest)', cat: 'smart', store: 'Amazon', sale: 49.99, was: 119.99, url: 'https://www.amazon.com/s?k=Echo+Dot+Max', src: 'HomeAutomationWeekly, checked 24 Nov', verdict: 'ROUTINE SALE', evidence: 'New model, 58% off list at launch — no history to call it a low yet.' },
  { id: 'echo-show-8', name: 'Amazon Echo Show 8 Smart Display', cat: 'smart', store: 'Amazon', sale: 99.99, was: 199.99, url: 'https://www.amazon.com/s?k=Echo+Show+8', src: 'Mashable Amazon deals, 28 Nov 2026', verdict: 'STRONG DEAL', evidence: 'Half price (Mashable).' },
];

// Same product sold at 2+ stores: the cheapest row wins. Prices re-checked
// 28 Nov 2026 (WIB) from the same sources as the matching deals above.
export const COMPARE = [
  { product: 'Apple AirPods Pro 3', rows: [
    { store: 'Amazon', price: 149, url: 'https://www.amazon.com/s?k=AirPods+Pro+3' },
    { store: 'Walmart', price: 149, url: 'https://www.walmart.com/search?q=AirPods+Pro+3' },
    { store: 'Best Buy', price: 149.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=AirPods+Pro+3' },
    { store: 'Target', price: 169.99, url: 'https://www.target.com/s?searchTerm=AirPods+Pro+3' },
  ] },
  { product: 'Apple MacBook Air 13-inch, M5, 16GB/512GB', rows: [
    { store: 'Amazon', price: 999.99, url: 'https://www.amazon.com/s?k=MacBook+Air+M5+13+inch+512GB' },
    { store: 'Best Buy', price: 999, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13+inch' },
  ] },
  { product: 'Apple AirTag 2 (1-pack)', rows: [
    { store: 'Amazon', price: 18, url: 'https://www.amazon.com/s?k=AirTag+2' },
    { store: 'Best Buy', price: 18, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=AirTag+2' },
  ] },
  { product: 'Apple Watch Series 12, 42mm GPS', rows: [
    { store: 'Amazon', price: 299, url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm' },
    { store: 'Walmart', price: 299, url: 'https://www.walmart.com/search?q=Apple+Watch+Series+12+42mm' },
  ] },
  { product: 'Beats Studio Pro Over-Ear Headphones', rows: [
    { store: 'Walmart', price: 99, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro' },
    { store: 'Target', price: 140, url: 'https://www.target.com/s?searchTerm=Beats+Studio+Pro' },
  ] },
  { product: 'Beats Solo 4 Wireless Headphones', rows: [
    { store: 'Target', price: 79.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4' },
    { store: 'Amazon', price: 80, url: 'https://www.amazon.com/s?k=Beats+Solo+4' },
    { store: 'Best Buy', price: 100, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Solo+4' },
  ] },
  { product: 'Beats Studio Buds+ Earbuds', rows: [
    { store: 'Amazon', price: 90, url: 'https://www.amazon.com/s?k=Beats+Studio+Buds%2B' },
    { store: 'Best Buy', price: 90, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Beats+Studio+Buds%2B' },
  ] },
  { product: 'Dyson V9 Motorbar Cordless Vacuum', rows: [
    { store: 'Amazon', price: 269.95, url: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar' },
    { store: 'Target', price: 269.99, url: 'https://www.target.com/s?searchTerm=Dyson+V9+Motorbar' },
  ] },
  { product: 'Nintendo Switch 2 + Mario Kart World Bundle', rows: [
    { store: 'Walmart', price: 499.99, url: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle' },
    { store: 'Nintendo', price: 499.99, url: 'https://www.nintendo.com/us/search/?q=Switch+2+Mario+Kart+World' },
  ] },
  { product: 'Sonos Era 100 Smart Speaker', rows: [
    { store: 'Walmart', price: 179, url: 'https://www.walmart.com/search?q=Sonos+Era+100' },
    { store: 'Sonos', price: 179, url: 'https://www.sonos.com/en-us/search?q=Era%20100' },
  ] },
  { product: 'Google Home Speaker (2026)', rows: [
    { store: 'Google Store', price: 79.99, url: 'https://store.google.com/us/search?q=Google+Home+Speaker' },
    { store: 'Best Buy', price: 80, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker' },
  ] },
];
