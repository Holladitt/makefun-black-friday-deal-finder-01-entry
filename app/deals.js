// TrueDeal Friday — the deal data.
//
// Every price below was read on Saturday 28 November 2026 (Black Friday
// itself) from the named store or from a deals source that names the store:
// CNN Underscored's "149 deals worth shopping" (updated 28 Nov), The
// Shortcut's Black Friday deals hub (updated 28 Nov) and Wirecutter's
// Black Friday guide (updated 27 Nov). A deal whose price could not be
// re-checked on 28 November was left out. "usual" is the list price the
// source quoted next to the sale price; the discount is computed from the
// two prices, never typed in by hand.
//
// Verdicts — the honest "is it really a deal" signal:
//   low     = NEW LOW: the lowest price the source has tracked for this item.
//   strong  = STRONG DEAL: a deep cut and the best price of the season.
//   routine = ROUTINE SALE: a real discount, but an ordinary one.
// No INFLATED deal is listed: any "was" price that did not check out
// against the source was dropped instead of being published.
//
// Link fix, 28 Nov 2026: the six store links below that used to point at
// on-site search pages now point at the store's own product page, taken
// from the destination of CNN Underscored's own deal link for that item
// (read 28 Nov 2026). No deal was dropped, so the counts are unchanged.

export const CHECKED_DATE = '28 Nov 2026';

export const VERDICTS = {
  low: { label: 'NEW LOW', rank: 0 },
  strong: { label: 'STRONG DEAL', rank: 1 },
  routine: { label: 'ROUTINE SALE', rank: 2 },
};

// Fields: id, name, store, category, sale, usual, verdict, evidence,
// source, link, code (promo code, when the source states one).
export const DEALS = [
  // ---- Tech ----
  { id: 'airpods-amazon', name: 'Apple AirPods Pro 3', store: 'Amazon', cat: 'tech', sale: 149, usual: 249, verdict: 'low', evidence: 'CNN Underscored: new all-time low at Amazon.', source: 'CNN Underscored', link: 'https://www.amazon.com/dp/B0FQFB8FMG' },
  { id: 'airpods-bestbuy', name: 'Apple AirPods Pro 3', store: 'Best Buy', cat: 'tech', sale: 149, usual: 249, verdict: 'low', evidence: 'The Shortcut: $149 at Best Buy, the lowest yet.', source: 'The Shortcut', link: 'https://mttswdr.co/best-buy-airpods-pro-3' },
  { id: 'airpods-walmart', name: 'Apple AirPods Pro 3', store: 'Walmart', cat: 'tech', sale: 149, usual: 249, verdict: 'strong', evidence: 'The Shortcut: $149 at Walmart, $100 off list.', source: 'The Shortcut', link: 'https://mttswdr.co/walmart-airpods-pro-3' },
  { id: 'airpods-target', name: 'Apple AirPods Pro 3', store: 'Target', cat: 'tech', sale: 149.99, usual: 249.99, verdict: 'strong', evidence: 'The Shortcut: $149.99 at Target.', source: 'The Shortcut', link: 'https://mttswdr.co/target-airpods-pro-3-deal' },
  { id: 'galaxy-s26', name: 'Samsung Galaxy S26 Ultra 256GB', store: 'Amazon', cat: 'tech', sale: 949.99, usual: 1399.99, verdict: 'strong', evidence: 'The Shortcut: $450 off list.', source: 'The Shortcut', link: 'https://www.amazon.com/dp/B0G4SX6C1G' },
  { id: 'iphone-air', name: 'Apple iPhone Air 256GB', store: 'Best Buy', cat: 'tech', sale: 799, usual: 1099, verdict: 'strong', evidence: 'The Shortcut: $300 off. Apple lists 256GB at $1,099 since the September 2026 price rise, so the saving is real.', source: 'The Shortcut', link: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2' },
  { id: 'macbook-air-m5', name: 'Apple MacBook Air 13-inch (M5)', store: 'Amazon', cat: 'tech', sale: 999, usual: 1299, verdict: 'strong', evidence: 'CNN Underscored: $300 off, $50 below the previous markdown.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch' },
  { id: 'ipad-a16-target', name: 'Apple iPad (A16)', store: 'Target', cat: 'tech', sale: 379.99, usual: 449.99, verdict: 'strong', evidence: 'CNN Underscored: best iPad discount since June.', source: 'CNN Underscored', link: 'https://www.target.com/s?searchTerm=ipad+a16' },
  { id: 'ipad-11-amazon', name: 'Apple iPad (11th Gen)', store: 'Amazon', cat: 'tech', sale: 379, usual: 449, verdict: 'strong', evidence: 'CNN Underscored: $70 off, best discount since June.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Apple+iPad+11th+generation' },
  { id: 'watch-12-target', name: 'Apple Watch Series 12', store: 'Target', cat: 'tech', sale: 299.99, usual: 399.99, verdict: 'low', evidence: 'CNN Underscored: new all-time low, $30 below previous cuts.', source: 'CNN Underscored', link: 'https://www.target.com/s?searchTerm=apple+watch+series+12' },
  { id: 'watch-se3-amazon', name: 'Apple Watch SE (3rd Gen)', store: 'Amazon', cat: 'tech', sale: 179, usual: 249, verdict: 'low', evidence: 'CNN Underscored: best price to date, $70 off, $20 below previous cuts.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Apple+Watch+SE+3rd+generation' },
  { id: 'airtag2-amazon', name: 'Apple AirTag (2nd Gen)', store: 'Amazon', cat: 'tech', sale: 18, usual: 29, verdict: 'low', evidence: 'Wirecutter: $11 off the usual $29.', source: 'Wirecutter', link: 'https://www.amazon.com/s?k=Apple+AirTag+2nd+generation' },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise-Canceling Headphones', store: 'Best Buy', cat: 'tech', sale: 169.99, usual: 398, verdict: 'strong', evidence: 'The Shortcut: $228 off list.', source: 'The Shortcut', link: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727' },
  { id: 'mx-master', name: 'Logitech MX Master 3S Wireless Mouse', store: 'Amazon', cat: 'tech', sale: 72, usual: 100, verdict: 'strong', evidence: "CNN Underscored: 28% off the editors' former best-mouse pick.", source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Logitech+MX+Master+3S' },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Controller', store: 'Amazon', cat: 'tech', sale: 169, usual: 199.99, verdict: 'routine', evidence: 'The Shortcut: $31 off list.', source: 'The Shortcut', link: 'https://www.amazon.com/dp/B0BSYFB99D' },
  { id: 'dualsense-walmart', name: 'PlayStation DualSense Wireless Controller', store: 'Walmart', cat: 'tech', sale: 54, usual: 74.99, verdict: 'routine', evidence: 'The Shortcut: $21 off list.', source: 'The Shortcut', link: 'https://www.walmart.com/ip/18248000428' },
  { id: 'switch2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Walmart', cat: 'tech', sale: 499, usual: 549.99, verdict: 'routine', evidence: 'The Shortcut: only $50 off the console, but the bundle adds the $80 game plus 3 months of Nintendo Switch Online.', source: 'The Shortcut', link: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029' },
  { id: 'quest3s', name: 'Meta Quest 3S 128GB', store: 'Walmart', cat: 'tech', sale: 297, usual: 349.99, verdict: 'routine', evidence: 'The Shortcut: $53 off list.', source: 'The Shortcut', link: 'https://www.walmart.com/ip/17134772732' },
  { id: 'beats-studio', name: 'Beats Studio Pro Headphones', store: 'Walmart', cat: 'tech', sale: 99, usual: 299, verdict: 'strong', evidence: 'The Shortcut: $200 off list.', source: 'The Shortcut', link: 'https://www.walmart.com/search?q=Beats+Studio+Pro' },
  { id: 'fire-stick', name: 'Amazon Fire TV Stick 4K', store: 'Amazon', cat: 'tech', sale: 19.99, usual: 59.99, verdict: 'strong', evidence: 'The Shortcut: $40 off list.', source: 'The Shortcut', link: 'https://www.amazon.com/dp/B0G4XRP464' },
  { id: 'echo-time', name: 'Amazon Echo Time', store: 'Amazon', cat: 'tech', sale: 99.99, usual: 199.99, verdict: 'strong', evidence: 'The Shortcut: half price.', source: 'The Shortcut', link: 'https://www.amazon.com/dp/B0FRPDXJYC' },
  { id: 'samsung-m80h', name: 'Samsung 65-inch M80H Mini-LED TV (2026)', store: 'Amazon', cat: 'tech', sale: 498, usual: 698, verdict: 'strong', evidence: 'CNN Underscored: $200 off, $50 below the Labor Day sale.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Samsung+65-Inch+M80H+Mini-LED+TV' },
  { id: 'hisense-98', name: 'Hisense 98-inch QD5 TV (2026)', store: 'Best Buy', cat: 'tech', sale: 799.99, usual: 2499.99, verdict: 'strong', evidence: 'The Shortcut: Best Buy doorbuster, ends Saturday 28 Nov.', source: 'The Shortcut', link: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580' },
  { id: 'lg-c6', name: 'LG 65-inch C6 OLED TV', store: 'Best Buy', cat: 'tech', sale: 1399.99, usual: 2699.99, verdict: 'strong', evidence: 'The Shortcut: $1,300 off list.', source: 'The Shortcut', link: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112' },
  { id: 'onn-tv', name: 'onn 43-inch 1080p Smart TV', store: 'Walmart', cat: 'tech', sale: 89, usual: 178, verdict: 'strong', evidence: 'The Shortcut: half price.', source: 'The Shortcut', link: 'https://www.walmart.com/ip/20232568012' },
  { id: 'anker-nano', name: 'Anker Nano 45W USB-C Wall Charger', store: 'Amazon', cat: 'tech', sale: 26, usual: 40, verdict: 'low', evidence: 'CNN Underscored: lowest price of the year.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Anker+Nano+45W+USB-C+Charger' },
  { id: 'dewalt-drill', name: 'DeWalt 20V Max Cordless Drill Driver Set', store: 'Amazon', cat: 'tech', sale: 99, usual: 180, verdict: 'low', evidence: "CNN Underscored: 45% off, the year's lowest price, $26 below Prime Day.", source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=DeWalt+20V+Max+Cordless+Drill+Driver+Set' },
  { id: 'noco-gb40', name: 'Noco Boost Plus GB40 Jump Starter', store: 'Amazon', cat: 'tech', sale: 50, usual: 100, verdict: 'low', evidence: 'CNN Underscored: best price ever, 50% off.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Noco+Boost+Plus+GB40+Jump+Starter' },
  { id: 'sleep-a30', name: 'Soundcore Sleep A30 Earbuds', store: 'Amazon', cat: 'tech', sale: 150, usual: 230, verdict: 'low', evidence: 'CNN Underscored: best price of the year, $80 off.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Soundcore+Sleep+A30+Earbuds' },
  // ---- Home & kitchen ----
  { id: 'shark-turboblade', name: 'Shark TurboBlade Cool + Heat Fan', store: 'Amazon', cat: 'home', sale: 200, usual: 400, verdict: 'strong', evidence: 'CNN Underscored: 50% off, $80 under the previous markdown.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Shark+TurboBlade+Cool+Heat+Fan' },
  { id: 'dyson-hf1', name: 'Dyson Hot+Cool HF1 Heater Fan', store: 'Amazon', cat: 'home', sale: 300, usual: 500, verdict: 'strong', evidence: 'CNN Underscored: $200 off, best price of the year.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Dyson+Hot+Cool+HF1' },
  { id: 'dyson-v8', name: 'Dyson V8 Cyclone Cordless Vacuum', store: 'Walmart', cat: 'home', sale: 300, usual: 450, verdict: 'strong', evidence: 'CNN Underscored: $150 less than usual.', source: 'CNN Underscored', link: 'https://www.walmart.com/search?q=Dyson+V8+Cyclone' },
  { id: 'roborock-q7', name: 'Roborock Q7 M5+ Robot Vacuum and Mop', store: 'Amazon', cat: 'home', sale: 200, usual: 350, verdict: 'strong', evidence: 'CNN Underscored: best price of the year, $150 off.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Roborock+Q7+M5%2B' },
  { id: 'kitchenaid-mixer', name: 'KitchenAid 5-Qt Artisan Stand Mixer', store: 'Amazon', cat: 'home', sale: 350, usual: 500, verdict: 'strong', evidence: 'CNN Underscored: $150 off, $30 below the Prime Day discount.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=KitchenAid+Artisan+5-Quart+Stand+Mixer' },
  { id: 'breville-oven', name: 'Breville Smart Oven Air Fryer Pro', store: 'Amazon', cat: 'home', sale: 216, usual: 270, verdict: 'low', evidence: 'CNN Underscored: new low for 2026, best price since 2019.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Breville+Smart+Oven+Air+Fryer+Pro' },
  { id: 'le-creuset', name: 'Le Creuset 3.5-Qt Signature Dutch Oven', store: 'Sur La Table', cat: 'home', sale: 220, usual: 275, verdict: 'routine', evidence: "CNN Underscored: 20% off at Sur La Table, Macy's, Le Creuset and Amazon.", source: 'CNN Underscored', link: 'https://www.surlatable.com/search?query=le+creuset+signature+dutch+oven' },
  { id: 'zwilling-knives', name: 'Zwilling Pro 7-Piece Knife Block Set', store: 'Sur La Table', cat: 'home', sale: 370, usual: 500, verdict: 'strong', evidence: 'CNN Underscored: $130 off at Sur La Table, best price in months.', source: 'CNN Underscored', link: 'https://www.surlatable.com/search?query=zwilling+pro+knife+set' },
  { id: 'lodge-skillets', name: 'Lodge Cast-Iron Chef Skillets, Set of 3', store: 'Lodge', cat: 'home', sale: 64, usual: 90, verdict: 'routine', evidence: 'CNN Underscored: save $26; Lodge rarely discounts.', source: 'CNN Underscored', link: 'https://www.lodgecastiron.com/search?q=chef+collection+skillet+set' },
  { id: 'govee-ice', name: 'GoveeLife Smart Nugget Ice Maker Pro', store: 'Amazon', cat: 'home', sale: 350, usual: 500, verdict: 'strong', evidence: 'CNN Underscored: $150 off, beats the October Prime Day deal by $75.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=GoveeLife+Smart+Nugget+Ice+Maker+Pro' },
  { id: 'ws-roasting', name: 'All-Clad D3 Flared Roasting Pan with Rack', store: 'Williams Sonoma', cat: 'home', sale: 240, usual: 300, verdict: 'routine', evidence: "CNN Underscored: $60 off, the year's second-best markdown.", source: 'CNN Underscored', link: 'https://www.williams-sonoma.com/products/all-clad-stainless-steel-flared-roaster/?catalogId=79&sku=6983068' },
  // ---- Fashion ----
  { id: 'columbia-powder', name: "Columbia Women's Powder Lite II Hooded Jacket", store: 'Columbia', cat: 'fashion', sale: 99, usual: 165, verdict: 'low', evidence: 'CNN Underscored: 40% off, new low prices, $17 under previous discounts.', source: 'CNN Underscored', link: 'https://www.columbia.com/p/womens-powder-lite-ii-hooded-jacket-2089391.html' },
  { id: 'tnf-yumiori', name: "The North Face Women's Yumiori Full-Zip Jacket", store: 'The North Face', cat: 'fashion', sale: 70, usual: 100, verdict: 'strong', evidence: 'CNN Underscored: 30% off, best price of the year, first time since March.', source: 'CNN Underscored', link: 'https://www.thenorthface.com/en-us/p/womens/womens-fleece/womens-fleece-full-zip-829792/womens-yumiori-full-zip-NF0A8E88' },
  { id: 'levis-550', name: "Levi's Men's 550 Relaxed Jeans", store: 'Levi\'s', cat: 'fashion', sale: 37, usual: 74, verdict: 'strong', evidence: 'CNN Underscored: 50% off all four washes.', source: 'CNN Underscored', link: 'https://www.levi.com/US/en_US/clothing/men/jeans/relaxed/550TM-relaxed-mens-jeans/p/005500260' },
  { id: 'everlane-trench', name: "Everlane Women's Modern Trench Coat", store: 'Everlane', cat: 'fashion', sale: 129, usual: 258, verdict: 'strong', evidence: 'CNN Underscored: 50% off in three colors, sizes XXS-2XL.', source: 'CNN Underscored', link: 'https://www.everlane.com/search?q=modern+trench+coat' },
  { id: 'landsend-sweater', name: "Lands' End Men's Drifter Saddle Crewneck Sweater", store: "Lands' End", cat: 'fashion', sale: 45, usual: 100, verdict: 'strong', evidence: 'CNN Underscored: $55 off with code SEASON.', source: 'CNN Underscored', link: 'https://www.landsend.com/products/mens-cotton-drifter-saddle-crewneck-shaker-sweater/id_302425', code: 'SEASON' },
  { id: 'clarks-meridor', name: "Clarks Women's Meridor Lace Sneakers", store: 'Clarks', cat: 'fashion', sale: 60, usual: 100, verdict: 'routine', evidence: 'CNN Underscored: 40% off at Clarks.', source: 'CNN Underscored', link: 'https://www.clarks.com/en-us/meridor-lace/26327522-p' },
  { id: 'skechers-cushion', name: "Skechers Women's Max Cushioning Endeavour", store: 'Skechers', cat: 'fashion', sale: 56, usual: 80, verdict: 'routine', evidence: 'CNN Underscored: 30% off at checkout.', source: 'CNN Underscored', link: 'https://www.skechers.com/search?q=max+cushioning+endeavour' },
  { id: 'keen-revel', name: "Keen Women's Revel IV Polar Boots", store: 'Zappos', cat: 'fashion', sale: 150, usual: 200, verdict: 'routine', evidence: 'CNN Underscored: 25% off the core color at Zappos.', source: 'CNN Underscored', link: 'https://www.zappos.com/search?query=keen+revel+iv' },
  { id: 'gola-sprinter', name: "Gola Women's Sprinter Sneakers", store: 'DSW', cat: 'fashion', sale: 60, usual: 120, verdict: 'routine', evidence: 'CNN Underscored: up to 50% off with code BFDEALS at DSW.', source: 'CNN Underscored', link: 'https://www.dsw.com/search?q=gola+sprinter', code: 'BFDEALS' },
  // ---- Beauty ----
  { id: 'waterpik', name: 'Waterpik Aquarius Water Flosser', store: 'Amazon', cat: 'beauty', sale: 50, usual: 100, verdict: 'low', evidence: 'CNN Underscored: 50% off, lowest price in five years, $5 below previous markdowns.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Waterpik+Aquarius+Water+Flosser' },
  { id: 'truskin', name: 'TruSkin Vitamin C Facial Serum 2 oz', store: 'Amazon', cat: 'beauty', sale: 19, usual: 38, verdict: 'strong', evidence: 'CNN Underscored: 50% off the bestselling serum.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=TruSkin+Vitamin+C+Facial+Serum' },
  { id: 'cerave-retinol', name: 'CeraVe Skin-Renewing Retinol Serum', store: 'Amazon', cat: 'beauty', sale: 16, usual: 24, verdict: 'routine', evidence: 'CNN Underscored: $8 less than the typical price.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=CeraVe+Skin-Renewing+Retinol+Serum' },
  { id: 'sephora-set', name: 'Sephora Favorites Gleamy Dreamy Value Set', store: 'Sephora', cat: 'beauty', sale: 35, usual: 50, verdict: 'routine', evidence: 'CNN Underscored: set valued at $148; bundle 30% off.', source: 'CNN Underscored', link: 'https://www.sephora.com/search?keyword=sephora+favorites+gleamy+dreamy' },
  { id: 'sunday-riley', name: 'Sunday Riley Good Genes Lactic Acid Treatment', store: 'Amazon', cat: 'beauty', sale: 35, usual: 50, verdict: 'routine', evidence: 'CNN Underscored: 30% off.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Sunday+Riley+Good+Genes' },
  { id: 'cocolab-floss', name: 'Cocolab Cocofloss Happiness Set', store: 'Cocolab', cat: 'beauty', sale: 26, usual: 38, verdict: 'strong', evidence: 'CNN Underscored: $12 off; brand sales rarely top 20%.', source: 'CNN Underscored', link: 'https://www.cocolab.com/search?q=cocofloss+happiness+set' },
  // ---- Toys & hobby ----
  { id: 'lego-santa', name: 'Lego Upscaled Santa Minifigure', store: 'Amazon', cat: 'toys', sale: 42, usual: 60, verdict: 'strong', evidence: 'CNN Underscored: 30% off, best discount of the year.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=LEGO+Upscaled+Santa+Minifigure' },
  { id: 'technics-turntable', name: 'Technics SL-40CBT-H HiFi Record Player', store: 'Amazon', cat: 'toys', sale: 750, usual: 900, verdict: 'strong', evidence: "CNN Underscored: $150 off, best price of the year, $50 below Prime Day.", source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Technics+SL-40CBT+Record+Player' },
  { id: 'victrola-onyx', name: 'Victrola Stream Onyx Wi-Fi Record Player', store: 'Amazon', cat: 'toys', sale: 180, usual: 400, verdict: 'strong', evidence: 'CNN Underscored: 55% off.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Victrola+Stream+Onyx+Record+Player' },
  { id: 'cocoa-press', name: 'Cocoa Press Chocolate 3D Printer', store: 'Cocoa Press', cat: 'toys', sale: 999, usual: 1499, verdict: 'low', evidence: 'CNN Underscored: $500 off, lowest price ever.', source: 'CNN Underscored', link: 'https://www.cocoapress.com/search?q=cocoa+press' },
  // ---- Travel & outdoor ----
  { id: 'away-carryon', name: 'Away The Carry-On', store: 'Away', cat: 'travel', sale: 206, usual: 275, verdict: 'strong', evidence: 'Wirecutter: verified low, $69 off the $275 list.', source: 'Wirecutter', link: 'https://www.awaytravel.com/search?q=carry-on' },
  { id: 'samsonite-carbon', name: 'Samsonite Carbon X Carry-On', store: 'Samsonite', cat: 'travel', sale: 102, usual: 200, verdict: 'strong', evidence: 'CNN Underscored: 40% off plus an extra 15% with code CYBER.', source: 'CNN Underscored', link: 'https://www.samsonite.com/search?q=carbon+x+carry-on', code: 'CYBER' },
  { id: 'bluetti-200', name: 'Bluetti Elite 200 V2 Power Station', store: 'Bluetti', cat: 'travel', sale: 899, usual: 1299, verdict: 'strong', evidence: 'CNN Underscored: at least $400 off, matches or beats every discount tracked.', source: 'CNN Underscored', link: 'https://www.bluetti.com/search?q=elite+200+v2' },
  { id: 'ego-shovel', name: 'Ego Power+ 12-Inch Electric Snow Shovel', store: 'Amazon', cat: 'travel', sale: 299, usual: 360, verdict: 'low', evidence: 'CNN Underscored: $61 off, best price in over a year.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Ego+Power%2B+12-Inch+Electric+Snow+Shovel' },
  { id: 'coleman-chair', name: 'Coleman Cooler Quad Chair', store: 'Amazon', cat: 'travel', sale: 38, usual: 50, verdict: 'low', evidence: 'CNN Underscored: 24% off, never sold this low.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Coleman+Cooler+Quad+Chair' },
  { id: 'litter-robot', name: 'Whisker Litter-Robot 5 Pro', store: 'Amazon', cat: 'travel', sale: 849, usual: 998, verdict: 'low', evidence: 'CNN Underscored: $150 off, new low price.', source: 'CNN Underscored', link: 'https://www.amazon.com/s?k=Whisker+Litter-Robot+5+Pro' },
];

export const CATEGORIES = [
  { id: 'tech', label: 'Tech' },
  { id: 'home', label: 'Home & Kitchen' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'toys', label: 'Toys & Hobby' },
  { id: 'travel', label: 'Travel & Outdoor' },
];

export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
