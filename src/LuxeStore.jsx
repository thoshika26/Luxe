import { useState, useEffect, useContext, createContext, useCallback, useMemo } from "react";

/* ============================================================
   LUXE — 100 Products + Load More + All Features
   ============================================================ */

const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&family=DM+Sans:wght@300;400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; }
    .fd { font-family: 'Playfair Display', Georgia, serif; }
    .fb { font-family: 'DM Sans', sans-serif; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #c9a84c; border-radius: 2px; }
    @keyframes fadeInUp   { from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none} }
    @keyframes fadeIn     { from{opacity:0}to{opacity:1} }
    @keyframes scaleIn    { from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)} }
    @keyframes slideRight { from{transform:translateX(100%)}to{transform:translateX(0)} }
    @keyframes orbPulse   { 0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.06);opacity:1} }
    @keyframes shimmer    { from{background-position:200% 0}to{background-position:-200% 0} }
    .a-fiu { animation: fadeInUp .5s ease both; }
    .a-fi  { animation: fadeIn .3s ease both; }
    .a-si  { animation: scaleIn .28s ease both; }
    .a-sr  { animation: slideRight .32s cubic-bezier(.25,.46,.45,.94) both; }
    .d1{animation-delay:.07s}.d2{animation-delay:.14s}.d3{animation-delay:.21s}.d4{animation-delay:.28s}
    .pc .ov { opacity:0; transform:translateY(8px); transition:opacity .25s,transform .25s; }
    .pc:hover .ov { opacity:1; transform:translateY(0); }
    .hg:hover { color:#c9a84c !important; }
    img { display:block; }
    .skeleton {
      background: linear-gradient(90deg,#1f1f1c 25%,#2a2a27 50%,#1f1f1c 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
  `}</style>
);

/* ── 100 PRODUCTS ─────────────────────────────────────────── */
const PRODUCTS = [
  // ── APPAREL (25) ──
  {id:1,  name:"Merino Cashmere Coat",        cat:"apparel",     price:18500,orig:null, badge:"new", rating:4.9,rev:87,  img:"https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80",clr:"#8b7355",desc:"Hand-finished in an Italian mill. Relaxed silhouette, exceptional drape."},
  {id:2,  name:"Silk Cargo Trousers",          cat:"apparel",     price:12400,orig:null, badge:null,  rating:4.7,rev:61,  img:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",clr:"#5c7a6a",desc:"Deadstock silk, zero-waste cut. A modern essential in three colorways."},
  {id:3,  name:"Linen Shirt Dress",            cat:"apparel",     price:9600, orig:12000,badge:"sale",rating:4.8,rev:98,  img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",clr:"#c4b5a0",desc:"Pre-washed Belgian linen. Gets better with every wash. Mid-length."},
  {id:4,  name:"Organic Cotton Turtleneck",    cat:"apparel",     price:6800, orig:null, badge:"new", rating:4.6,rev:43,  img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",clr:"#9e8c78",desc:"GOTS-certified organic cotton. Brushed interior for extra warmth."},
  {id:5,  name:"Tailored Linen Blazer",        cat:"apparel",     price:15200,orig:18000,badge:"sale",rating:4.8,rev:72,  img:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80",clr:"#7a6a55",desc:"Unlined, unstructured. Belgian linen that softens beautifully with wear."},
  {id:6,  name:"Merino Ribbed Cardigan",       cat:"apparel",     price:8900, orig:null, badge:"best",rating:5.0,rev:156, img:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",clr:"#8b7355",desc:"Extra-fine 17.5 micron merino. Seven buttons, relaxed fit."},
  {id:7,  name:"Wide-Leg Linen Trousers",      cat:"apparel",     price:7400, orig:null, badge:null,  rating:4.7,rev:88,  img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",clr:"#c4b5a0",desc:"Stone-washed Italian linen. High waist, wide leg, full length."},
  {id:8,  name:"Cashmere Wrap Coat",           cat:"apparel",     price:24000,orig:null, badge:"new", rating:4.9,rev:34,  img:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",clr:"#6a5a4a",desc:"100% Grade-A Mongolian cashmere. Wrap style, belted, floor-length."},
  {id:9,  name:"Silk Slip Dress",              cat:"apparel",     price:11200,orig:14000,badge:"sale",rating:4.8,rev:67,  img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",clr:"#c4b5a0",desc:"Charmeuse silk, bias cut. Adjustable straps. Dry clean only."},
  {id:10, name:"Linen Overshirt",              cat:"apparel",     price:6200, orig:null, badge:null,  rating:4.6,rev:52,  img:"https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=600&q=80",clr:"#9e8c78",desc:"Stonewashed French linen. Relaxed fit worn open or buttoned."},
  {id:11, name:"Cashmere Turtleneck",          cat:"apparel",     price:14800,orig:null, badge:"best",rating:4.9,rev:112, img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",clr:"#8b7355",desc:"Two-ply Grade-A cashmere from Inner Mongolia. Timeless and enduring."},
  {id:12, name:"Organic Linen Jumpsuit",       cat:"apparel",     price:9800, orig:null, badge:"new", rating:4.7,rev:38,  img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",clr:"#c4b5a0",desc:"GOTS-certified linen. Wide-leg, V-neck, adjustable tie waist."},
  {id:13, name:"Wool Pleated Skirt",           cat:"apparel",     price:8400, orig:10000,badge:"sale",rating:4.7,rev:59,  img:"https://images.unsplash.com/photo-1583496661160-fb5218afa9a7?w=600&q=80",clr:"#6a5a4a",desc:"Virgin wool, knife pleats, midi length. A wardrobe staple."},
  {id:14, name:"Bamboo Jersey T-Shirt",        cat:"apparel",     price:3200, orig:null, badge:null,  rating:4.5,rev:201, img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",clr:"#9e8c78",desc:"OEKO-TEX certified bamboo jersey. Incredibly soft, naturally breathable."},
  {id:15, name:"Denim Chore Coat",             cat:"apparel",     price:11600,orig:null, badge:"new", rating:4.8,rev:44,  img:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80",clr:"#5c6a7a",desc:"Selvedge denim from a Japanese mill. Four patch pockets, boxy fit."},
  {id:16, name:"Merino Polo Shirt",            cat:"apparel",     price:7200, orig:null, badge:null,  rating:4.6,rev:76,  img:"https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80",clr:"#5c7a6a",desc:"Ultra-fine 160s merino. Three-button placket, slim fit."},
  {id:17, name:"Linen Wide Trousers",          cat:"apparel",     price:8600, orig:null, badge:"best",rating:4.9,rev:93,  img:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",clr:"#c4b5a0",desc:"Enzyme-washed Italian linen. Elasticated waist, deep pockets."},
  {id:18, name:"Silk Blouse",                  cat:"apparel",     price:9200, orig:11500,badge:"sale",rating:4.8,rev:81,  img:"https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80",clr:"#c97a7a",desc:"Habotai silk, loose French tuck silhouette. Hand wash cold."},
  {id:19, name:"Wool Midi Skirt",              cat:"apparel",     price:7800, orig:null, badge:null,  rating:4.7,rev:64,  img:"https://images.unsplash.com/photo-1583496661160-fb5218afa9a7?w=600&q=80",clr:"#6a5a4a",desc:"Bouclé wool, midi length, side zip. Fully lined in silk."},
  {id:20, name:"Organic Hoodie",               cat:"apparel",     price:6400, orig:null, badge:"new", rating:4.6,rev:128, img:"https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",clr:"#9e8c78",desc:"300gsm GOTS organic cotton fleece. Oversized, dropped shoulders."},
  {id:21, name:"Linen Maxi Dress",             cat:"apparel",     price:11400,orig:14000,badge:"sale",rating:4.8,rev:57,  img:"https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600&q=80",clr:"#c4b5a0",desc:"Stonewashed linen. V-neckline, gathered waist, floor length."},
  {id:22, name:"Cashmere Joggers",             cat:"apparel",     price:16800,orig:null, badge:"new", rating:4.9,rev:29,  img:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80",clr:"#8b7355",desc:"Two-ply cashmere in a relaxed tapered fit. The ultimate comfort piece."},
  {id:23, name:"Cotton Canvas Shirt",          cat:"apparel",     price:5600, orig:null, badge:null,  rating:4.6,rev:87,  img:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",clr:"#9e8c78",desc:"Pre-washed Japanese canvas cotton. Relaxed fit, single patch pocket."},
  {id:24, name:"Wool Trench Coat",             cat:"apparel",     price:22400,orig:28000,badge:"sale",rating:4.9,rev:41,  img:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",clr:"#7a6a55",desc:"Double-faced wool from a Scottish mill. Belted, storm flap, fully lined."},
  {id:25, name:"Silk Pyjama Set",              cat:"apparel",     price:13600,orig:null, badge:"best",rating:5.0,rev:73,  img:"https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?w=600&q=80",clr:"#c4b5a0",desc:"Mulberry silk, 19mm weight. Long shirt and wide-leg trouser set."},

  // ── HOME (25) ──
  {id:26, name:"Hand-thrown Stoneware Set",    cat:"home",        price:6200, orig:null, badge:"best",rating:5.0,rev:134, img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",clr:"#7a6a55",desc:"Six-piece dining set, each piece uniquely glazed by Oaxacan artisans."},
  {id:27, name:"Brass Arch Floor Lamp",        cat:"home",        price:22000,orig:null, badge:"new", rating:4.9,rev:45,  img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",clr:"#b8962e",desc:"Solid spun brass with a hand-blown amber glass shade. Dimmable."},
  {id:28, name:"Beeswax Taper Candles",        cat:"home",        price:2200, orig:null, badge:null,  rating:4.7,rev:89,  img:"https://images.unsplash.com/photo-1603905088671-46f3d7d9b9f3?w=600&q=80",clr:"#d4c4a0",desc:"Naturally scented with clove and orange peel. Burns 12 hours each."},
  {id:29, name:"Linen Throw Blanket",          cat:"home",        price:4800, orig:6000, badge:"sale",rating:4.8,rev:112, img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80",clr:"#c4b5a0",desc:"Stone-washed French linen. Lightweight yet warm. 130×170cm."},
  {id:30, name:"Marble & Brass Tray",          cat:"home",        price:3600, orig:null, badge:null,  rating:4.6,rev:67,  img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",clr:"#b8962e",desc:"White Carrara marble base with solid brass handles. 40cm diameter."},
  {id:31, name:"Handwoven Jute Rug",           cat:"home",        price:12800,orig:null, badge:"new", rating:4.8,rev:56,  img:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80",clr:"#c4a870",desc:"Hand-loomed by Bangladeshi artisans. 160×230cm, reversible."},
  {id:32, name:"Ceramic Vase Collection",      cat:"home",        price:5400, orig:null, badge:"best",rating:4.9,rev:98,  img:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80",clr:"#9e8c78",desc:"Set of three hand-thrown vases in complementary earth tones."},
  {id:33, name:"Reclaimed Oak Serving Board",  cat:"home",        price:3200, orig:null, badge:null,  rating:4.7,rev:143, img:"https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80",clr:"#8b6914",desc:"Salvaged French oak, food-safe oil finish. Each piece is unique."},
  {id:34, name:"Linen Cushion Cover Set",      cat:"home",        price:2800, orig:null, badge:null,  rating:4.6,rev:178, img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",clr:"#c4b5a0",desc:"Set of two washed linen cushion covers. 50×50cm, zip closure."},
  {id:35, name:"Handblown Glass Carafe",       cat:"home",        price:4200, orig:null, badge:"new", rating:4.8,rev:62,  img:"https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",clr:"#8ab4c2",desc:"Mouth-blown borosilicate glass. 1.2L capacity, cork stopper."},
  {id:36, name:"Solid Oak Candle Holder",      cat:"home",        price:1800, orig:null, badge:null,  rating:4.5,rev:234, img:"https://images.unsplash.com/photo-1603905088671-46f3d7d9b9f3?w=600&q=80",clr:"#8b6914",desc:"Turned solid oak, oil finished. Holds standard taper candles."},
  {id:37, name:"Indigo Block Print Tablecloth",cat:"home",        price:5600, orig:7000, badge:"sale",rating:4.8,rev:49,  img:"https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&q=80",clr:"#5c6a7a",desc:"Hand-block printed in Rajasthan using natural indigo. 150×250cm."},
  {id:38, name:"Rattan Magazine Rack",         cat:"home",        price:2600, orig:null, badge:null,  rating:4.6,rev:91,  img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",clr:"#c4a870",desc:"Hand-woven natural rattan. Three compartments, folds flat."},
  {id:39, name:"Terracotta Plant Pots Set",    cat:"home",        price:3400, orig:null, badge:"new", rating:4.7,rev:77,  img:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80",clr:"#c97a7a",desc:"Set of three hand-thrown terracotta pots. Drainage holes included."},
  {id:40, name:"Linen Napkin Set",             cat:"home",        price:1600, orig:null, badge:null,  rating:4.5,rev:312, img:"https://images.unsplash.com/photo-1592861956120-e524fc739696?w=600&q=80",clr:"#c4b5a0",desc:"Set of six stonewashed linen napkins. 45×45cm, mitered corners."},
  {id:41, name:"Brass Wall Mirror",            cat:"home",        price:18400,orig:null, badge:"best",rating:4.9,rev:38,  img:"https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80",clr:"#b8962e",desc:"Solid brass frame, 60cm diameter. Antiqued finish, wall mounted."},
  {id:42, name:"Wabi-Sabi Ceramic Bowl",       cat:"home",        price:2400, orig:null, badge:null,  rating:4.7,rev:167, img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",clr:"#9e8c78",desc:"Large hand-thrown stoneware serving bowl. Each one unique."},
  {id:43, name:"Cotton Waffle Blanket",        cat:"home",        price:3800, orig:4800, badge:"sale",rating:4.7,rev:88,  img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80",clr:"#c4b5a0",desc:"100% organic cotton waffle weave. Machine washable, year-round weight."},
  {id:44, name:"Olive Wood Salad Servers",     cat:"home",        price:2200, orig:null, badge:null,  rating:4.6,rev:143, img:"https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80",clr:"#8b6914",desc:"Hand-carved olive wood. Food-safe oil finish. Pair of fork and spoon."},
  {id:45, name:"Woven Sea Grass Basket",       cat:"home",        price:2800, orig:null, badge:"new", rating:4.7,rev:64,  img:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80",clr:"#c4a870",desc:"Hand-woven sea grass storage basket with leather handles. 35cm diameter."},
  {id:46, name:"Linen Duvet Cover",            cat:"home",        price:8800, orig:11000,badge:"sale",rating:4.9,rev:56,  img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",clr:"#c4b5a0",desc:"Pre-washed French linen. Duvet cover with button closure. King size."},
  {id:47, name:"Hammered Copper Mug",          cat:"home",        price:1800, orig:null, badge:null,  rating:4.5,rev:201, img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",clr:"#b8762e",desc:"Hand-hammered copper, tin-lined interior. 400ml. Dishwasher safe."},
  {id:48, name:"Jute Floor Cushion",           cat:"home",        price:3600, orig:null, badge:null,  rating:4.6,rev:79,  img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",clr:"#c4a870",desc:"Handwoven jute cover, kapok fill. 60cm diameter, 15cm height."},
  {id:49, name:"Porcelain Coffee Set",         cat:"home",        price:7200, orig:9000, badge:"sale",rating:4.8,rev:91,  img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",clr:"#f0ebe3",desc:"Four cups and saucers in matte white porcelain. Kiln-fired, microwave safe."},
  {id:50, name:"Rattan Pendant Light",         cat:"home",        price:8600, orig:null, badge:"new", rating:4.8,rev:47,  img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",clr:"#c4a870",desc:"Hand-woven natural rattan shade. 40cm diameter, 3m cord included."},

  // ── BEAUTY (25) ──
  {id:51, name:"Amber Resin Perfume",          cat:"beauty",      price:8900, orig:11000,badge:"sale",rating:4.8,rev:203, img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",clr:"#b8762e",desc:"Aged oud, saffron, and Himalayan cedarwood — a warm resinous composition."},
  {id:52, name:"Cold Process Soap Bar",        cat:"beauty",      price:1850, orig:null, badge:null,  rating:4.6,rev:312, img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",clr:"#9e8c78",desc:"Olive oil base, bergamot and neroli. 8-week cure, zero synthetics."},
  {id:53, name:"Organic Rosehip Oil",          cat:"beauty",      price:3400, orig:null, badge:"new", rating:4.9,rev:267, img:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",clr:"#c97a7a",desc:"Cold-pressed Chilean rosehip. 100% pure, certified organic."},
  {id:54, name:"Jade Facial Roller Set",       cat:"beauty",      price:2800, orig:null, badge:"best",rating:4.8,rev:189, img:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80",clr:"#7a9e7e",desc:"Grade-A nephrite jade with solid brass fittings. Includes gua sha tool."},
  {id:55, name:"Neroli Body Oil",              cat:"beauty",      price:4200, orig:5000, badge:"sale",rating:4.7,rev:94,  img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80",clr:"#c4a870",desc:"Jojoba and sweet almond base with Tunisian neroli absolute."},
  {id:56, name:"Bamboo Charcoal Face Mask",    cat:"beauty",      price:1600, orig:null, badge:null,  rating:4.5,rev:421, img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",clr:"#4a4a4a",desc:"Activated bamboo charcoal, kaolin clay, and willow bark extract."},
  {id:57, name:"Rose Water Toner",             cat:"beauty",      price:2200, orig:null, badge:"new", rating:4.8,rev:178, img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&q=80",clr:"#c97a7a",desc:"Steam-distilled Bulgarian rose water. Single ingredient, nothing else."},
  {id:58, name:"Shea Butter Body Cream",       cat:"beauty",      price:2600, orig:null, badge:null,  rating:4.7,rev:256, img:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",clr:"#d4c4a0",desc:"Raw unrefined shea butter whipped with jojoba. Unscented, COSMOS certified."},
  {id:59, name:"Exfoliating Sugar Scrub",      cat:"beauty",      price:1800, orig:null, badge:null,  rating:4.5,rev:198, img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",clr:"#c4a870",desc:"Cane sugar, apricot kernel oil, and wild orange essential oil."},
  {id:60, name:"Sandalwood Shaving Soap",      cat:"beauty",      price:2400, orig:null, badge:"best",rating:4.9,rev:134, img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",clr:"#c4b5a0",desc:"Triple-milled tallow soap with Mysore sandalwood. 90g puck."},
  {id:61, name:"Hair Serum — Argan",           cat:"beauty",      price:3200, orig:4000, badge:"sale",rating:4.7,rev:167, img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80",clr:"#b8762e",desc:"Cold-pressed Moroccan argan, rosemary, and lavender. 30ml dropper."},
  {id:62, name:"Lip Balm — Calendula",         cat:"beauty",      price:800,  orig:null, badge:null,  rating:4.6,rev:489, img:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",clr:"#c4a870",desc:"Organic beeswax, calendula, and shea. Unflavoured, just pure nourishment."},
  {id:63, name:"Frankincense Face Serum",      cat:"beauty",      price:5600, orig:null, badge:"new", rating:4.9,rev:88,  img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&q=80",clr:"#c4b5a0",desc:"Boswellia resin extract in a jojoba carrier. Firms, hydrates, and restores."},
  {id:64, name:"Bergamot Eau de Cologne",      cat:"beauty",      price:6400, orig:8000, badge:"sale",rating:4.7,rev:112, img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",clr:"#8ab4c2",desc:"Calabrian bergamot, petitgrain, vetiver. Fresh and enduring. 100ml."},
  {id:65, name:"Clay Scalp Treatment",         cat:"beauty",      price:2800, orig:null, badge:null,  rating:4.6,rev:143, img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",clr:"#9e8c78",desc:"French green clay and peppermint. Detoxifies and balances the scalp."},
  {id:66, name:"Natural Deodorant Balm",       cat:"beauty",      price:1400, orig:null, badge:"new", rating:4.5,rev:367, img:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80",clr:"#c4b5a0",desc:"Beeswax, coconut oil, magnesium. No aluminium, no parabens, no bother."},
  {id:67, name:"Geranium Facial Mist",         cat:"beauty",      price:2200, orig:null, badge:null,  rating:4.7,rev:121, img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&q=80",clr:"#c97a7a",desc:"Rosewater, geranium hydrolat, and aloe vera. Set makeup or refresh skin."},
  {id:68, name:"Activated Charcoal Toothpaste",cat:"beauty",      price:1200, orig:null, badge:null,  rating:4.4,rev:278, img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",clr:"#4a4a4a",desc:"Coconut oil, bamboo charcoal, and spearmint. SLS-free, fluoride-free."},
  {id:69, name:"Vitamin C Brightening Serum",  cat:"beauty",      price:4800, orig:6000, badge:"sale",rating:4.8,rev:196, img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&q=80",clr:"#c4a870",desc:"15% L-ascorbic acid, ferulic acid, vitamin E. Stabilised formula. 30ml."},
  {id:70, name:"Lavender Pillow Mist",         cat:"beauty",      price:1600, orig:null, badge:null,  rating:4.6,rev:312, img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",clr:"#8b7a9e",desc:"Provençal lavender and cedarwood. Mist your pillow for deeper sleep."},
  {id:71, name:"Arnica Muscle Balm",           cat:"beauty",      price:2000, orig:null, badge:"best",rating:4.8,rev:167, img:"https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",clr:"#c4a870",desc:"Arnica montana, camphor, and eucalyptus. Post-workout recovery balm."},
  {id:72, name:"Retinol Night Cream",          cat:"beauty",      price:5200, orig:null, badge:"new", rating:4.9,rev:78,  img:"https://images.unsplash.com/photo-1601049676869-702ea24cfd58?w=600&q=80",clr:"#c4b5a0",desc:"0.5% encapsulated retinol with squalane and niacinamide. 50ml glass jar."},
  {id:73, name:"Mineral SPF 50 Sunscreen",     cat:"beauty",      price:3600, orig:null, badge:null,  rating:4.7,rev:234, img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",clr:"#f0ebe3",desc:"Zinc oxide, non-nano. Water-resistant, invisible finish. 60ml."},
  {id:74, name:"Hibiscus Enzyme Mask",         cat:"beauty",      price:2800, orig:3500, badge:"sale",rating:4.7,rev:89,  img:"https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",clr:"#c97a7a",desc:"Hibiscus enzymes gently resurface. Use 2×/week. All skin types."},
  {id:75, name:"Patchouli Solid Perfume",      cat:"beauty",      price:3200, orig:null, badge:null,  rating:4.6,rev:102, img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",clr:"#6a5a4a",desc:"Beeswax, jojoba, and pure patchouli oil. Travel-friendly 10g tin."},

  // ── ACCESSORIES (25) ──
  {id:76, name:"Leather Folio Wallet",         cat:"accessories", price:4800, orig:null, badge:"best",rating:4.9,rev:176, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",clr:"#8b6914",desc:"Full-grain vegetable-tanned leather. Develops a unique patina over time."},
  {id:77, name:"Woven Raffia Bag",             cat:"accessories", price:7200, orig:9000, badge:"sale",rating:4.6,rev:53,  img:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80",clr:"#c4a870",desc:"Hand-woven in Madagascar over three days. One artisan, one bag."},
  {id:78, name:"Merino Knit Beanie",           cat:"accessories", price:3100, orig:null, badge:null,  rating:4.8,rev:142, img:"https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",clr:"#6a7a8b",desc:"Extra-fine merino, ribbed construction. Machine wash cold."},
  {id:79, name:"Silk Twill Scarf",             cat:"accessories", price:6400, orig:null, badge:"new", rating:4.9,rev:67,  img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",clr:"#c17b5e",desc:"90×90cm hand-rolled silk twill. Printed with archival vegetable dyes."},
  {id:80, name:"Brass Sunglasses",             cat:"accessories", price:9800, orig:null, badge:"best",rating:4.8,rev:89,  img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",clr:"#b8962e",desc:"Hand-crafted brass frames with CR-39 polarised lenses. UV400."},
  {id:81, name:"Leather Belt",                 cat:"accessories", price:3800, orig:null, badge:null,  rating:4.7,rev:201, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",clr:"#8b6914",desc:"Full-grain bridle leather. Solid brass buckle. Available in three widths."},
  {id:82, name:"Canvas Weekend Bag",           cat:"accessories", price:8600, orig:10000,badge:"sale",rating:4.8,rev:74,  img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",clr:"#6a6458",desc:"Waxed canvas body with full-grain leather handles and base."},
  {id:83, name:"Cashmere Gloves",              cat:"accessories", price:4200, orig:null, badge:"new", rating:4.8,rev:56,  img:"https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",clr:"#8b7355",desc:"Two-ply cashmere, fully fashioned. Touchscreen-compatible fingertips."},
  {id:84, name:"Leather Card Case",            cat:"accessories", price:2400, orig:null, badge:null,  rating:4.7,rev:312, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",clr:"#8b6914",desc:"Vegetable-tanned leather. Holds 6 cards. Slim profile, 4mm thin."},
  {id:85, name:"Wooden Sunglasses",            cat:"accessories", price:7600, orig:9500, badge:"sale",rating:4.7,rev:48,  img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",clr:"#8b6914",desc:"Hand-crafted walnut frames, polarised lenses. Each pair unique grain."},
  {id:86, name:"Silk Pocket Square",           cat:"accessories", price:2800, orig:null, badge:null,  rating:4.6,rev:89,  img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",clr:"#c17b5e",desc:"30×30cm hand-rolled pure silk. Classic hand-printed pattern."},
  {id:87, name:"Leather Passport Holder",      cat:"accessories", price:3200, orig:null, badge:"new", rating:4.8,rev:134, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",clr:"#8b6914",desc:"Full-grain leather with card slots and document pocket."},
  {id:88, name:"Merino Scarf",                 cat:"accessories", price:4800, orig:6000, badge:"sale",rating:4.8,rev:98,  img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",clr:"#8b7355",desc:"Extra-fine merino, 200×35cm. Machine washable. Available in 8 colours."},
  {id:89, name:"Woven Leather Bracelet",       cat:"accessories", price:1800, orig:null, badge:null,  rating:4.5,rev:178, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",clr:"#8b6914",desc:"Braided vegetable-tanned leather with a polished brass clasp."},
  {id:90, name:"Canvas Tote Bag",              cat:"accessories", price:2800, orig:null, badge:"best",rating:4.9,rev:267, img:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80",clr:"#9e8c78",desc:"12oz natural cotton canvas with leather base and handles. Fully lined."},
  {id:91, name:"Tortoiseshell Hair Clip",      cat:"accessories", price:1600, orig:null, badge:"new", rating:4.7,rev:145, img:"https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",clr:"#8b6914",desc:"Italian acetate, handcut. Large claw clip, holds thick hair."},
  {id:92, name:"Leather Keyfob",               cat:"accessories", price:1200, orig:null, badge:null,  rating:4.6,rev:201, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",clr:"#8b6914",desc:"Vegetable-tanned leather teardrop with solid brass D-ring."},
  {id:93, name:"Alpaca Ear Warmers",           cat:"accessories", price:2600, orig:null, badge:null,  rating:4.7,rev:87,  img:"https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",clr:"#c4b5a0",desc:"Baby alpaca fleece earmuffs. Foldable stainless steel headband."},
  {id:94, name:"Cork Yoga Mat",                cat:"accessories", price:6400, orig:8000, badge:"sale",rating:4.8,rev:63,  img:"https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80",clr:"#c4a870",desc:"Natural cork surface with natural rubber base. 4mm, non-slip."},
  {id:95, name:"Handwoven Belt",               cat:"accessories", price:3200, orig:null, badge:"new", rating:4.7,rev:52,  img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",clr:"#c4a870",desc:"Hand-loomed in Guatemala using natural cotton and leather hardware."},
  {id:96, name:"Sterling Silver Ring",         cat:"accessories", price:4800, orig:null, badge:"best",rating:5.0,rev:92,  img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",clr:"#b8b8c0",desc:"Recycled sterling silver, hammered band. Handcrafted in Copenhagen."},
  {id:97, name:"Linen Sun Hat",                cat:"accessories", price:3600, orig:4500, badge:"sale",rating:4.7,rev:78,  img:"https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",clr:"#c4b5a0",desc:"Stiffened linen with a wide brim. UPF 50+ protection."},
  {id:98, name:"Leather Watch Strap",          cat:"accessories", price:2200, orig:null, badge:null,  rating:4.6,rev:167, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",clr:"#8b6914",desc:"Horween leather, 20mm lug width. Quick-release spring bars."},
  {id:99, name:"Handmade Ceramic Earrings",    cat:"accessories", price:1800, orig:null, badge:"new", rating:4.8,rev:112, img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80",clr:"#c97a7a",desc:"Hand-sculpted stoneware, gold-filled hooks. Each pair is one of a kind."},
  {id:100,name:"Recycled Cashmere Blanket",    cat:"accessories", price:9600, orig:12000,badge:"sale",rating:4.9,rev:41,  img:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80",clr:"#8b7355",desc:"Made from reclaimed cashmere fibres. 130×180cm, fringed edges."},
];

const CATS    = ["all","apparel","home","beauty","accessories"];
const SORTS   = ["newest","price-low","price-high","rating"];
const COUPONS = { "LUXE10": 10, "WELCOME20": 20, "SAVE15": 15 };
const PAGE_SIZE = 16;
const fmt = n => "₹" + n.toLocaleString("en-IN");

/* ── CONTEXT ─────────────────────────────────────────────── */
const Ctx = createContext();
const useApp = () => useContext(Ctx);

function AppProvider({ children }) {
  const [dark,       setDark]       = useState(true);
  const [cart,       setCart]       = useState([]);
  const [wish,       setWish]       = useState(new Set());
  const [user,       setUser]       = useState(null);
  const [toasts,     setToasts]     = useState([]);
  const [page,       setPage]       = useState("home");
  const [selP,       setSelP]       = useState(null);
  const [query,      setQuery]      = useState("");
  const [cat,        setCat]        = useState("all");
  const [sort,       setSort]       = useState("newest");
  const [visible,    setVisible]    = useState(PAGE_SIZE);
  const [cartOpen,   setCartOpen]   = useState(false);
  const [authOpen,   setAuthOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobOpen,    setMobOpen]    = useState(false);
  const [orders,     setOrders]     = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [coupon,     setCoupon]     = useState(null);
  const [imgErrors,  setImgErrors]  = useState(new Set());

  const toast = useCallback(msg => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  }, []);

  const addToCart = useCallback((prod, qty = 1) => {
    setCart(p => { const ex = p.find(i => i.id === prod.id); return ex ? p.map(i => i.id === prod.id ? { ...i, qty: i.qty + qty } : i) : [...p, { ...prod, qty }]; });
    toast(`${prod.name} added to cart ✦`);
  }, [toast]);

  const remCart = useCallback(id => setCart(p => p.filter(i => i.id !== id)), []);
  const updQty  = useCallback((id, d) => setCart(p => p.map(i => i.id === id ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0)), []);

  const togWish = useCallback(prod => {
    setWish(p => { const n = new Set(p); if (n.has(prod.id)) { n.delete(prod.id); toast("Removed from wishlist"); } else { n.add(prod.id); toast(`${prod.name} wishlisted ♡`); } return n; });
  }, [toast]);

  const viewProduct = useCallback(prod => {
    setSelP(prod);
    setRecentlyViewed(prev => [prod, ...prev.filter(p => p.id !== prod.id)].slice(0, 6));
  }, []);

  const login = email => { setUser({ name: email.split("@")[0], email, avatar: email[0].toUpperCase() }); setAuthOpen(false); toast(`Welcome back, ${email.split("@")[0]}! ✦`); };
  const logout = () => { setUser(null); setCoupon(null); toast("Signed out."); };

  const applyCoupon = code => {
    const u = code.toUpperCase().trim();
    if (COUPONS[u]) { setCoupon({ code: u, discount: COUPONS[u] }); toast(`✦ ${COUPONS[u]}% off applied!`); return true; }
    toast("Invalid coupon code."); return false;
  };
  const removeCoupon = () => { setCoupon(null); toast("Coupon removed."); };

  const cartSubtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);
  const cartDiscount = useMemo(() => coupon ? Math.round(cartSubtotal * coupon.discount / 100) : 0, [cartSubtotal, coupon]);
  const cartTotal    = useMemo(() => cartSubtotal - cartDiscount, [cartSubtotal, cartDiscount]);
  const cartCount    = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const placeOrder = () => {
    if (!cart.length) return;
    const o = { id: `LX${Date.now()}`.slice(0, 10), items: [...cart], subtotal: cartSubtotal, discount: cartDiscount, total: cartTotal, coupon: coupon?.code, date: new Date().toLocaleDateString(), status: "Processing" };
    setOrders(p => [o, ...p]); setCart([]); setCoupon(null); setCartOpen(false); setPage("orders"); toast("Order placed! Thank you ✦");
  };

  /* reset visible count when filter/sort/query changes */
  useEffect(() => { setVisible(PAGE_SIZE); }, [cat, sort, query]);

  const nav = useCallback(p => { setPage(p); setMobOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }, []);
  const markImgError = useCallback(id => setImgErrors(p => new Set([...p, id])), []);

  const T = useMemo(() => ({
    bg: dark ? "#0a0a08" : "#f5f0e8", bg2: dark ? "#111110" : "#ede8df",
    surface: dark ? "#1f1f1c" : "#ffffff", border: dark ? "#2e2e2a" : "#d0c9bf",
    text: dark ? "#f0ebe3" : "#1a1a18", dim: dark ? "#a89f8c" : "#5a534a",
    card: dark ? "#111110" : "#ffffff", iBg: dark ? "#1f1f1c" : "#ffffff",
    iBd: dark ? "#2e2e2a" : "#c8c0b4", iTxt: dark ? "#f0ebe3" : "#1a1a18",
  }), [dark]);

  return (
    <Ctx.Provider value={{ dark, setDark, cart, wish, user, toasts, page, nav, selP, setSelP, viewProduct, query, setQuery, cat, setCat, sort, setSort, visible, setVisible, cartOpen, setCartOpen, authOpen, setAuthOpen, searchOpen, setSearchOpen, mobOpen, setMobOpen, orders, recentlyViewed, coupon, applyCoupon, removeCoupon, addToCart, remCart, updQty, togWish, cartSubtotal, cartDiscount, cartTotal, cartCount, login, logout, placeOrder, toast, T, imgErrors, markImgError }}>
      {children}
    </Ctx.Provider>
  );
}

/* ── ICONS ───────────────────────────────────────────────── */
const I = {
  Search:  () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Cart:    () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  Heart:   ({ f }) => <svg width="18" height="18" viewBox="0 0 24 24" fill={f ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  X:       () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6 6 18M6 6l12 12"/></svg>,
  Moon:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Sun:     () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>,
  Trash:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>,
  Arrow:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
  Star:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  User:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Package: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Check:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  Menu:    () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Tag:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  Clock:   () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  ChevDown:() => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
};

const goldBtn = (ex = {}) => ({ background: "#c9a84c", color: "#0a0a08", border: "1px solid #c9a84c", borderRadius: 2, cursor: "pointer", fontFamily: "DM Sans,sans-serif", fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", transition: "all .2s", ...ex });
const iconBtn = T => ({ background: "none", border: "none", cursor: "pointer", padding: 8, color: T.dim, display: "flex", alignItems: "center", transition: "color .2s" });

/* ── PRODUCT IMAGE ───────────────────────────────────────── */
function PImg({ prod, style = {}, fs = "4rem" }) {
  const { imgErrors, markImgError } = useApp();
  const [loaded, setLoaded] = useState(false);
  const err = imgErrors.has(prod.id);
  const fallback = { apparel: "👗", home: "🏠", beauty: "✨", accessories: "👜" }[prod.cat] || "✦";
  return (
    <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg,${prod.clr}18,${prod.clr}38)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", ...style }}>
      {!err && <img src={prod.img} alt={prod.name} loading="lazy" onLoad={() => setLoaded(true)} onError={() => markImgError(prod.id)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: loaded ? 1 : 0, transition: "opacity .4s" }} />}
      {(!loaded || err) && <span style={{ fontSize: fs, userSelect: "none", zIndex: 1 }}>{fallback}</span>}
    </div>
  );
}

/* ── TOASTS ──────────────────────────────────────────────── */
function Toasts() {
  const { toasts } = useApp();
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9998, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
      {toasts.map(t => <div key={t.id} className="a-sr fb" style={{ background: "#1f1f1c", border: "1px solid #2e2e2a", borderLeft: "3px solid #c9a84c", color: "#f0ebe3", fontSize: 12, letterSpacing: "0.06em", padding: "12px 18px", borderRadius: 2, boxShadow: "0 8px 32px rgba(0,0,0,.5)", maxWidth: 290, pointerEvents: "auto" }}>{t.msg}</div>)}
    </div>
  );
}

/* ── HEADER ──────────────────────────────────────────────── */
function Header() {
  const { dark, setDark, cartCount, user, logout, setCartOpen, setAuthOpen, setSearchOpen, nav, T, mobOpen, setMobOpen, setCat } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [uMenu, setUMenu] = useState(false);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  const goShop = cat => { setCat(cat); nav("home"); setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 120); };

  return (
    <>
      <div className="fb" style={{ background: "#c9a84c", color: "#0a0a08", textAlign: "center", padding: "8px 16px", fontSize: 11, letterSpacing: "0.14em" }}>
        ✦ Use code <strong>WELCOME20</strong> for 20% off · Free shipping above ₹8,000 ✦
      </div>
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: dark ? `rgba(10,10,8,${scrolled ? .97 : .92})` : `rgba(245,240,232,${scrolled ? .97 : .92})`, borderBottom: `1px solid ${T.border}`, backdropFilter: "blur(20px)", boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,.35)" : "none", transition: "all .3s" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(16px,4vw,48px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", padding: "15px 0", gap: 16 }}>
            <nav style={{ display: "flex", gap: 24 }}>
              {[["Shop", () => goShop("all")], ["Wishlist", () => nav("wishlist")], ["About", () => nav("about")]].map(([l, a]) => (
                <button key={l} onClick={a} className="fb" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: T.dim, transition: "color .2s" }} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>{l}</button>
              ))}
            </nav>
            <button onClick={() => nav("home")} className="fd" style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.6rem", letterSpacing: "0.32em", fontStyle: "italic", fontWeight: 300, color: T.text }}><span style={{ color: "#c9a84c" }}>L</span>UXE</button>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
              <button onClick={() => setSearchOpen(true)} style={iconBtn(T)} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}><I.Search /></button>
              <button onClick={() => setDark(d => !d)} style={iconBtn(T)} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>{dark ? <I.Sun /> : <I.Moon />}</button>
              {user ? (
                <div style={{ position: "relative" }}>
                  <button onClick={() => setUMenu(o => !o)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 12px", background: "none", border: `1px solid ${uMenu ? "#c9a84c" : T.border}`, borderRadius: 2, cursor: "pointer", color: T.text }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#c9a84c", color: "#0a0a08", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{user.avatar}</span>
                    <span className="fb" style={{ fontSize: 12 }}>{user.name}</span>
                  </button>
                  {uMenu && (
                    <div className="a-si" style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: 176, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 2, boxShadow: "0 12px 40px rgba(0,0,0,.4)", zIndex: 200 }}>
                      {[{ l: "My Orders", a: () => { nav("orders"); setUMenu(false); } }, { l: "Wishlist", a: () => { nav("wishlist"); setUMenu(false); } }].map(m => (
                        <button key={m.l} onClick={m.a} className="fb" style={{ width: "100%", textAlign: "left", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 12, color: T.dim, borderBottom: `1px solid ${T.border}`, transition: "color .2s" }} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>{m.l}</button>
                      ))}
                      <button onClick={() => { logout(); setUMenu(false); }} className="fb" style={{ width: "100%", textAlign: "left", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 12, color: "#ef4444" }}>Sign Out</button>
                    </div>
                  )}
                </div>
              ) : <button onClick={() => setAuthOpen(true)} style={iconBtn(T)} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}><I.User /></button>}
              <button onClick={() => setCartOpen(true)} style={{ ...iconBtn(T), position: "relative" }} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>
                <I.Cart />
                {cartCount > 0 && <span className="a-si" style={{ position: "absolute", top: -2, right: -4, width: 17, height: 17, background: "#c9a84c", color: "#0a0a08", fontSize: 10, fontWeight: 700, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</span>}
              </button>
              <button onClick={() => setMobOpen(o => !o)} style={{ ...iconBtn(T), display: "none" }} className="ham-btn" onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}><I.Menu /></button>
              <style>{`@media(max-width:720px){nav{display:none!important;}.ham-btn{display:flex!important;}}`}</style>
            </div>
          </div>
        </div>
        {mobOpen && (
          <div className="a-fi" style={{ borderTop: `1px solid ${T.border}`, background: T.bg2, padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            {[["Shop", () => goShop("all")], ["Wishlist", () => nav("wishlist")], ["About", () => nav("about")]].map(([l, a]) => (
              <button key={l} onClick={a} className="fb" style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim }}>{l}</button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}

/* ── HERO ────────────────────────────────────────────────── */
function Hero() {
  const { nav, setCat } = useApp();
  const goShop = () => { setCat("all"); setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 100); };
  return (
    <section style={{ position: "relative", minHeight: "91vh", display: "flex", alignItems: "center", overflow: "hidden", background: "#0a0a08" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 65% 50%,#1f1508 0%,transparent 70%)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: .12, backgroundImage: "linear-gradient(#2e2e2a 1px,transparent 1px),linear-gradient(90deg,#2e2e2a 1px,transparent 1px)", backgroundSize: "80px 80px" }} />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "0 clamp(16px,4vw,48px)", width: "100%" }}>
        <div style={{ maxWidth: 620 }}>
          <div className="a-fiu fb" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, color: "#c9a84c", fontSize: 11, letterSpacing: "0.26em", textTransform: "uppercase" }}><span style={{ display: "block", width: 40, height: 1, background: "#c9a84c" }} />Spring Collection 2026</div>
          <h1 className="a-fiu d1 fd" style={{ fontSize: "clamp(2.8rem,7vw,5.2rem)", fontWeight: 300, lineHeight: 1.06, color: "#faf9f7", marginBottom: 22 }}>Where <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Craft</em><br />Meets Desire</h1>
          <p className="a-fiu d2 fb" style={{ fontSize: "clamp(.95rem,2vw,1.12rem)", fontWeight: 300, lineHeight: 1.76, color: "#a89f8c", maxWidth: 450, marginBottom: 38 }}>100 curated objects of exceptional quality — sourced from the world's finest independent artisans.</p>
          <div className="a-fiu d3" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button onClick={goShop} className="fb" style={goldBtn({ padding: "13px 28px", fontSize: 11, display: "inline-flex", alignItems: "center", gap: 8 })} onMouseEnter={e => { e.currentTarget.style.background = "#e8c87a"; e.currentTarget.style.transform = "translateY(-1px)"; }} onMouseLeave={e => { e.currentTarget.style.background = "#c9a84c"; e.currentTarget.style.transform = "none"; }}>Explore 100 Products <I.Arrow /></button>
            <button onClick={() => nav("about")} className="fb" style={{ background: "transparent", color: "#a89f8c", border: "1px solid #2e2e2a", padding: "13px 28px", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", borderRadius: 2, cursor: "pointer", transition: "all .25s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "#2e2e2a"; e.currentTarget.style.color = "#a89f8c"; }}>Our Story</button>
          </div>
        </div>
        <div className="a-fiu d4" style={{ position: "absolute", right: 0, bottom: 60, display: "flex", flexDirection: "column", gap: 22, textAlign: "right" }}>
          {[["100", "Curated Products"], ["180+", "Artisan Partners"], ["98%", "Happy Customers"]].map(([n, l]) => (
            <div key={l}><div className="fd" style={{ fontSize: "1.9rem", fontWeight: 300, color: "#c9a84c", lineHeight: 1 }}>{n}</div><div className="fb" style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#6a6458", marginTop: 4 }}>{l}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PRODUCT CARD ────────────────────────────────────────── */
function PCard({ p, i }) {
  const { addToCart, togWish, wish, viewProduct, nav, T } = useApp();
  const liked = wish.has(p.id);
  const bs = p.badge === "new" ? { background: "#c9a84c", color: "#0a0a08" } : p.badge === "sale" ? { background: "#ef4444", color: "#fff" } : { border: "1px solid rgba(201,168,76,.45)", color: "#c9a84c", background: "rgba(10,10,8,.55)" };
  return (
    <div className="pc a-fiu" style={{ background: T.card, borderRadius: 2, overflow: "hidden", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,.12)", transition: "transform .25s,box-shadow .25s", animationDelay: `${Math.min(i, 8) * .05}s` }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.015)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,.28)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.12)"; }}
      onClick={() => { viewProduct(p); nav("product"); }}>
      <div style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden" }}>
        <PImg prod={p} />
        {p.badge && <span className="fb" style={{ position: "absolute", top: 12, left: 12, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 1, fontWeight: 500, ...bs }}>{p.badge === "best" ? "Best Seller" : p.badge.charAt(0).toUpperCase() + p.badge.slice(1)}</span>}
        <button onClick={e => { e.stopPropagation(); togWish(p); }} style={{ position: "absolute", top: 10, right: 10, width: 34, height: 34, borderRadius: "50%", border: `1px solid ${liked ? "rgba(239,68,68,.4)" : T.border}`, background: liked ? "rgba(239,68,68,.1)" : "rgba(10,10,8,.5)", backdropFilter: "blur(8px)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: liked ? "#ef4444" : T.dim }}><I.Heart f={liked} /></button>
        <div className="ov" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 12 }}>
          <button onClick={e => { e.stopPropagation(); addToCart(p); }} className="fb" style={goldBtn({ width: "100%", padding: "11px 0", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 })} onMouseEnter={e => e.currentTarget.style.background = "#e8c87a"} onMouseLeave={e => e.currentTarget.style.background = "#c9a84c"}><I.Cart /> Add to Cart</button>
        </div>
      </div>
      <div style={{ padding: "14px 16px 18px" }}>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 5 }}>{p.cat}</div>
        <div className="fd" style={{ fontSize: "1rem", fontWeight: 400, color: T.text, marginBottom: 7, lineHeight: 1.3 }}>{p.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span className="fb" style={{ fontWeight: 500, color: "#c9a84c", fontSize: "0.9rem" }}>{fmt(p.price)}</span>
          {p.orig && <span className="fb" style={{ fontSize: "0.8rem", color: T.dim, textDecoration: "line-through" }}>{fmt(p.orig)}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          {[...Array(5)].map((_, j) => <span key={j} style={{ color: "#c9a84c", opacity: j < Math.round(p.rating) ? 1 : .22 }}><I.Star /></span>)}
          <span className="fb" style={{ fontSize: 10, color: T.dim, marginLeft: 2 }}>({p.rev})</span>
        </div>
      </div>
    </div>
  );
}

/* ── SHOP SECTION ────────────────────────────────────────── */
function Shop() {
  const { query, cat, setCat, sort, setSort, visible, setVisible, T } = useApp();
  const sortLabels = { newest: "Newest", "price-low": "Price ↑", "price-high": "Price ↓", rating: "Top Rated" };

  const allFiltered = useMemo(() => {
    let list = PRODUCTS.filter(p => {
      const mc = cat === "all" || p.cat === cat;
      const ms = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.cat.toLowerCase().includes(query.toLowerCase());
      return mc && ms;
    });
    if (sort === "price-low")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating")     list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, cat, sort]);

  const shown   = allFiltered.slice(0, visible);
  const hasMore = visible < allFiltered.length;

  return (
    <section id="shop" style={{ padding: "80px clamp(16px,4vw,48px)", maxWidth: 1280, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="fb" style={{ fontSize: 10, letterSpacing: "0.26em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 8 }}>The Collection</div>
          <h2 className="fd" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, color: T.text, lineHeight: 1.1 }}>The <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Edit</em></h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="fb" style={{ fontSize: 11, color: T.dim }}>Showing {shown.length} of {allFiltered.length}</span>
          <select value={sort} onChange={e => setSort(e.target.value)} className="fb" style={{ background: T.surface, border: `1px solid ${T.border}`, color: T.text, fontSize: 11, padding: "8px 12px", borderRadius: 2, cursor: "pointer", outline: "none" }}>
            {SORTS.map(s => <option key={s} value={s}>{sortLabels[s]}</option>)}
          </select>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} className="fb" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", padding: "8px 18px", borderRadius: 100, cursor: "pointer", transition: "all .2s", background: cat === c ? "#c9a84c" : "transparent", color: cat === c ? "#0a0a08" : T.dim, border: cat === c ? "1px solid #c9a84c" : `1px solid ${T.border}` }}>
            {c === "all" ? `All (${PRODUCTS.length})` : `${c.charAt(0).toUpperCase() + c.slice(1)} (${PRODUCTS.filter(p => p.cat === c).length})`}
          </button>
        ))}
      </div>

      {/* Grid */}
      {shown.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: T.dim }}>
          <div style={{ fontSize: "3rem", marginBottom: 12 }}>🔍</div>
          <p className="fb">No products match. Try a different filter.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
          {shown.map((p, i) => <PCard key={p.id} p={p} i={i} />)}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: 52 }}>
          <div className="fb" style={{ fontSize: 11, color: T.dim, marginBottom: 16 }}>{allFiltered.length - visible} more products</div>
          <button onClick={() => setVisible(v => v + PAGE_SIZE)} className="fb"
            style={{ background: "transparent", border: `1px solid ${T.border}`, color: T.text, padding: "14px 48px", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", borderRadius: 2, cursor: "pointer", transition: "all .25s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#c9a84c"; e.currentTarget.style.color = "#c9a84c"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.text; }}>
            Load More
          </button>
        </div>
      )}

      {/* All loaded */}
      {!hasMore && allFiltered.length > PAGE_SIZE && (
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <span className="fb" style={{ fontSize: 11, color: T.dim, letterSpacing: "0.14em" }}>✦ All {allFiltered.length} products shown</span>
        </div>
      )}
    </section>
  );
}

/* ── RECENTLY VIEWED ─────────────────────────────────────── */
function RecentlyViewed() {
  const { recentlyViewed, selP, T } = useApp();
  const toShow = recentlyViewed.filter(p => p.id !== selP?.id).slice(0, 4);
  if (!toShow.length) return null;
  return (
    <section style={{ padding: "0 clamp(16px,4vw,48px) 60px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
          <span style={{ color: T.dim }}><I.Clock /></span>
          <span className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: T.dim }}>Recently Viewed</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
          {toShow.map((p, i) => <PCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ── RELATED PRODUCTS ────────────────────────────────────── */
function RelatedProducts({ current }) {
  const { T } = useApp();
  const related = PRODUCTS.filter(p => p.cat === current.cat && p.id !== current.id).slice(0, 4);
  if (!related.length) return null;
  return (
    <section style={{ padding: "0 clamp(16px,4vw,48px) 20px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 48 }}>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 8 }}>You May Also Like</div>
        <h3 className="fd" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 300, color: T.text, marginBottom: 28 }}>Related <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Pieces</em></h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
          {related.map((p, i) => <PCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ── PRODUCT DETAIL ──────────────────────────────────────── */
function PDetail() {
  const { selP: p, addToCart, togWish, wish, nav, T } = useApp();
  const [qty, setQty] = useState(1);
  useEffect(() => { setQty(1); }, [p?.id]);
  if (!p) return null;
  const liked = wish.has(p.id);
  return (
    <>
      <div className="a-fi" style={{ maxWidth: 1280, margin: "0 auto", padding: "60px clamp(16px,4vw,48px) 0" }}>
        <button onClick={() => nav("home")} className="fb hg" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim, marginBottom: 36, display: "flex", alignItems: "center", gap: 8 }}>← Back to Collection</button>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 56, alignItems: "start" }}>
          <div style={{ aspectRatio: "1", borderRadius: 2, overflow: "hidden", position: "sticky", top: 100 }}><PImg prod={p} fs="10rem" /></div>
          <div className="a-fiu">
            <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 10 }}>{p.cat}</div>
            <h1 className="fd" style={{ fontSize: "clamp(1.8rem,3vw,2.8rem)", fontWeight: 300, color: T.text, marginBottom: 12, lineHeight: 1.15 }}>{p.name}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              {[...Array(5)].map((_, j) => <span key={j} style={{ color: "#c9a84c", opacity: j < Math.round(p.rating) ? 1 : .22 }}><I.Star /></span>)}
              <span className="fb" style={{ fontSize: 11, color: T.dim }}>{p.rating} · {p.rev} reviews</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
              <span className="fd" style={{ fontSize: "2rem", color: "#c9a84c" }}>{fmt(p.price)}</span>
              {p.orig && <span className="fb" style={{ color: T.dim, textDecoration: "line-through" }}>{fmt(p.orig)}</span>}
            </div>
            <p className="fb" style={{ fontSize: "1rem", color: T.dim, lineHeight: 1.75, marginBottom: 26, fontWeight: 300 }}>{p.desc}</p>
            <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 22, marginBottom: 18 }}>
              <div className="fb" style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.dim, marginBottom: 10 }}>Quantity</div>
              <div style={{ display: "flex", alignItems: "center", border: `1px solid ${T.border}`, borderRadius: 2, width: "fit-content", marginBottom: 18 }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: "none", border: "none", padding: "8px 16px", cursor: "pointer", fontSize: "1.1rem", color: T.dim }} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>−</button>
                <span className="fb" style={{ padding: "8px 16px", fontSize: 13, color: T.text, minWidth: 40, textAlign: "center" }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ background: "none", border: "none", padding: "8px 16px", cursor: "pointer", fontSize: "1.1rem", color: T.dim }} onMouseEnter={e => e.currentTarget.style.color = "#c9a84c"} onMouseLeave={e => e.currentTarget.style.color = T.dim}>+</button>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => addToCart(p, qty)} className="fb" style={goldBtn({ flex: 1, padding: "14px 0", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 })} onMouseEnter={e => { e.currentTarget.style.background = "#e8c87a"; }} onMouseLeave={e => { e.currentTarget.style.background = "#c9a84c"; }}><I.Cart /> Add to Cart</button>
                <button onClick={() => togWish(p)} style={{ padding: "14px 18px", border: `1px solid ${liked ? "rgba(239,68,68,.4)" : T.border}`, borderRadius: 2, cursor: "pointer", background: "none", color: liked ? "#ef4444" : T.dim }}><I.Heart f={liked} /></button>
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 18, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, textAlign: "center" }}>
              {[["✦", "Handcrafted"], ["♻", "Sustainable"], ["📦", "Free Returns"]].map(([ic, lb]) => (
                <div key={lb}><div style={{ fontSize: "1.3rem", marginBottom: 4 }}>{ic}</div><div className="fb" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim }}>{lb}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <RelatedProducts current={p} />
      <RecentlyViewed />
    </>
  );
}

/* ── COUPON INPUT ────────────────────────────────────────── */
function CouponInput() {
  const { coupon, applyCoupon, removeCoupon, T } = useApp();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const apply = () => { if (!code.trim()) return; setLoading(true); setTimeout(() => { applyCoupon(code); setCode(""); setLoading(false); }, 600); };
  if (coupon) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "rgba(201,168,76,.08)", border: "1px solid rgba(201,168,76,.3)", borderRadius: 2, marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ color: "#c9a84c" }}><I.Tag /></span><span className="fb" style={{ fontSize: 12, color: "#c9a84c" }}>{coupon.code} — {coupon.discount}% off applied</span></div>
      <button onClick={removeCoupon} style={{ background: "none", border: "none", cursor: "pointer", color: T.dim, display: "flex" }}><I.X /></button>
    </div>
  );
  return (
    <div style={{ display: "flex", marginBottom: 12 }}>
      <input value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="Coupon code" onKeyDown={e => e.key === "Enter" && apply()} className="fb" style={{ flex: 1, padding: "10px 14px", background: T.iBg, border: `1px solid ${T.iBd}`, borderRight: "none", borderRadius: "2px 0 0 2px", fontSize: 12, color: T.iTxt, outline: "none", letterSpacing: "0.08em" }} onFocus={e => e.target.style.borderColor = "#c9a84c"} onBlur={e => e.target.style.borderColor = T.iBd} />
      <button onClick={apply} className="fb" style={{ background: T.surface, border: `1px solid ${T.iBd}`, borderRadius: "0 2px 2px 0", padding: "10px 16px", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#c9a84c", cursor: "pointer", whiteSpace: "nowrap" }}>{loading ? "..." : "Apply"}</button>
    </div>
  );
}

/* ── CART DRAWER ─────────────────────────────────────────── */
function Cart() {
  const { cartOpen, setCartOpen, cart, remCart, updQty, cartSubtotal, cartDiscount, cartTotal, placeOrder, user, setAuthOpen, T } = useApp();
  return (
    <>
      <div onClick={() => setCartOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,.72)", backdropFilter: "blur(4px)", opacity: cartOpen ? 1 : 0, pointerEvents: cartOpen ? "auto" : "none", transition: "opacity .3s" }} />
      <aside className={cartOpen ? "a-sr" : ""} style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 201, width: "min(440px,100vw)", display: "flex", flexDirection: "column", background: T.bg2, borderLeft: `1px solid ${T.border}`, transform: cartOpen ? "translateX(0)" : "translateX(100%)", transition: cartOpen ? "none" : "transform .32s cubic-bezier(.25,.46,.45,.94)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <span className="fd" style={{ fontSize: "1.2rem", fontWeight: 300, color: T.text }}>Cart <span style={{ fontSize: 13, color: "#c9a84c", fontFamily: "DM Sans,sans-serif" }}>({cart.length})</span></span>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: T.dim, display: "flex" }}><I.X /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: T.dim }}>
              <div style={{ fontSize: "3rem", marginBottom: 12 }}>🛍</div>
              <p className="fb" style={{ fontSize: 13, marginBottom: 20 }}>Your cart is empty.</p>
              <button onClick={() => setCartOpen(false)} className="fb" style={{ border: `1px solid ${T.border}`, background: "none", color: T.dim, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 20px", borderRadius: 2, cursor: "pointer" }}>Continue Shopping</button>
            </div>
          ) : cart.map(it => (
            <div key={it.id} style={{ display: "grid", gridTemplateColumns: "70px 1fr auto", gap: 14, alignItems: "start", padding: "14px 0", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ width: 70, height: 88, borderRadius: 2, overflow: "hidden" }}><PImg prod={it} fs="2rem" /></div>
              <div>
                <div className="fd" style={{ fontSize: "0.9rem", color: T.text, marginBottom: 4, lineHeight: 1.3 }}>{it.name}</div>
                <div className="fb" style={{ fontSize: 13, color: "#c9a84c", marginBottom: 10 }}>{fmt(it.price)}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", border: `1px solid ${T.border}`, borderRadius: 2 }}>
                    <button onClick={() => updQty(it.id, -1)} style={{ background: "none", border: "none", padding: "4px 10px", cursor: "pointer", color: T.dim }}>−</button>
                    <span className="fb" style={{ padding: "4px 10px", fontSize: 12, color: T.text }}>{it.qty}</span>
                    <button onClick={() => updQty(it.id, 1)} style={{ background: "none", border: "none", padding: "4px 10px", cursor: "pointer", color: T.dim }}>+</button>
                  </div>
                  <button onClick={() => remCart(it.id)} style={{ background: "none", border: "none", cursor: "pointer", color: T.dim, display: "flex" }} onMouseEnter={e => e.currentTarget.style.color = "#ef4444"} onMouseLeave={e => e.currentTarget.style.color = T.dim}><I.Trash /></button>
                </div>
              </div>
              <span className="fb" style={{ fontSize: 13, color: "#c9a84c", fontWeight: 500 }}>{fmt(it.price * it.qty)}</span>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border}` }}>
            <CouponInput />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span className="fb" style={{ fontSize: 11, color: T.dim }}>Subtotal</span><span className="fb" style={{ fontSize: 13, color: T.text }}>{fmt(cartSubtotal)}</span></div>
            {cartDiscount > 0 && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span className="fb" style={{ fontSize: 11, color: "#4caa6a" }}>Discount</span><span className="fb" style={{ fontSize: 13, color: "#4caa6a" }}>−{fmt(cartDiscount)}</span></div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4, paddingTop: 8, borderTop: `1px solid ${T.border}` }}>
              <span className="fb" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim }}>Total</span>
              <span className="fd" style={{ fontSize: "1.6rem", color: "#c9a84c" }}>{fmt(cartTotal)}</span>
            </div>
            <p className="fb" style={{ fontSize: 10, color: T.dim, marginBottom: 14 }}>Taxes and shipping at checkout</p>
            <button onClick={() => { if (!user) { setCartOpen(false); setAuthOpen(true); } else { placeOrder(); } }} className="fb" style={goldBtn({ width: "100%", padding: 16, fontSize: 11 })} onMouseEnter={e => e.currentTarget.style.background = "#e8c87a"} onMouseLeave={e => e.currentTarget.style.background = "#c9a84c"}>
              {user ? "Proceed to Checkout →" : "Sign In to Checkout →"}
            </button>
            <div style={{ marginTop: 10, textAlign: "center" }}><span className="fb" style={{ fontSize: 10, color: T.dim }}>Codes: LUXE10 · WELCOME20 · SAVE15</span></div>
          </div>
        )}
      </aside>
    </>
  );
}

/* ── AUTH MODAL ──────────────────────────────────────────── */
function Auth() {
  const { authOpen, setAuthOpen, login, T } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  const submit = e => { e.preventDefault(); setErr(""); if (!email || !pw) { setErr("Please fill all fields."); return; } if (!email.includes("@")) { setErr("Enter a valid email."); return; } if (pw.length < 6) { setErr("Password must be at least 6 characters."); return; } login(email); };
  if (!authOpen) return null;
  const inp = { width: "100%", padding: "12px 14px", background: T.iBg, border: `1px solid ${T.iBd}`, borderRadius: 2, fontSize: 13, color: T.iTxt, outline: "none", fontFamily: "DM Sans,sans-serif" };
  const lbl = { fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", display: "block", marginBottom: 6, color: T.dim, fontFamily: "DM Sans,sans-serif" };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={() => setAuthOpen(false)} className="a-fi" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.85)", backdropFilter: "blur(10px)" }} />
      <div className="a-si" style={{ position: "relative", width: "100%", maxWidth: 420, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 2, boxShadow: "0 24px 80px rgba(0,0,0,.5)", padding: "40px 36px 36px" }}>
        <button onClick={() => setAuthOpen(false)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: T.dim, display: "flex" }}><I.X /></button>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 6 }}>{isLogin ? "Welcome Back" : "Create Account"}</div>
        <h2 className="fd" style={{ fontSize: "2rem", fontWeight: 300, color: T.text, marginBottom: 26 }}>{isLogin ? "Sign In" : "Join LUXE"}</h2>
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {!isLogin && <div><label style={lbl}>Full Name</label><input type="text" placeholder="Your name" style={inp} onFocus={e => e.target.style.borderColor = "#c9a84c"} onBlur={e => e.target.style.borderColor = T.iBd} /></div>}
          <div><label style={lbl}>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={inp} onFocus={e => e.target.style.borderColor = "#c9a84c"} onBlur={e => e.target.style.borderColor = T.iBd} /></div>
          <div><label style={lbl}>Password</label><input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" style={inp} onFocus={e => e.target.style.borderColor = "#c9a84c"} onBlur={e => e.target.style.borderColor = T.iBd} /></div>
          {err && <p className="fb" style={{ fontSize: 12, color: "#ef4444" }}>{err}</p>}
          <button type="submit" className="fb" style={goldBtn({ padding: "14px 0", fontSize: 11, marginTop: 4 })} onMouseEnter={e => e.currentTarget.style.background = "#e8c87a"} onMouseLeave={e => e.currentTarget.style.background = "#c9a84c"}>{isLogin ? "Sign In →" : "Create Account →"}</button>
        </form>
        <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${T.border}`, textAlign: "center" }}>
          <button onClick={() => { setIsLogin(l => !l); setErr(""); }} className="fb hg" style={{ background: "none", border: "none", fontSize: 12, color: T.dim, cursor: "pointer" }}>{isLogin ? "Don't have an account? Create one →" : "Already have an account? Sign in →"}</button>
        </div>
      </div>
    </div>
  );
}

/* ── SEARCH OVERLAY ──────────────────────────────────────── */
function Search() {
  const { searchOpen, setSearchOpen, query, setQuery, viewProduct, nav } = useApp();
  const results = useMemo(() => query.length > 1 ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.cat.toLowerCase().includes(query.toLowerCase())).slice(0, 8) : [], [query]);
  useEffect(() => { const h = e => { if (e.key === "Escape") { setSearchOpen(false); setQuery(""); } }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, [setSearchOpen, setQuery]);
  if (!searchOpen) return null;
  return (
    <div className="a-fi" style={{ position: "fixed", inset: 0, zIndex: 300 }}>
      <div onClick={() => { setSearchOpen(false); setQuery(""); }} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.92)", backdropFilter: "blur(10px)" }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 640, margin: "0 auto", padding: "120px 24px 0" }}>
        <div style={{ borderBottom: "2px solid rgba(201,168,76,.4)", display: "flex", alignItems: "center", gap: 16, paddingBottom: 16 }}>
          <span style={{ color: "rgba(201,168,76,.7)", display: "flex" }}><I.Search /></span>
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search 100 products…" style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontFamily: "Playfair Display,serif", fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 300, color: "#fff", caretColor: "#c9a84c" }} />
          <button onClick={() => { setSearchOpen(false); setQuery(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,.4)", display: "flex" }}><I.X /></button>
        </div>
        {results.length > 0 && (
          <div className="a-fiu" style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
            {results.map(p => (
              <button key={p.id} onClick={() => { viewProduct(p); nav("product"); setSearchOpen(false); setQuery(""); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 2, cursor: "pointer", textAlign: "left", transition: "all .2s" }} onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(201,168,76,.4)"} onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,.08)"}>
                <div style={{ width: 44, height: 44, borderRadius: 2, overflow: "hidden", flexShrink: 0 }}><PImg prod={p} fs="1.5rem" /></div>
                <div><div className="fb" style={{ color: "#fff", fontSize: 13 }}>{p.name}</div><div className="fb" style={{ color: "#c9a84c", fontSize: 11 }}>{fmt(p.price)} · {p.cat}</div></div>
              </button>
            ))}
          </div>
        )}
        {query.length > 1 && results.length === 0 && <p className="fb" style={{ color: "rgba(255,255,255,.3)", fontSize: 13, marginTop: 20 }}>No results for "{query}"</p>}
        <p className="fb" style={{ color: "rgba(255,255,255,.2)", fontSize: 11, letterSpacing: "0.12em", marginTop: 20 }}>Press ESC to close</p>
      </div>
    </div>
  );
}

/* ── WISHLIST PAGE ────────────────────────────────────────── */
function Wishlist() {
  const { wish, nav, T } = useApp();
  const items = PRODUCTS.filter(p => wish.has(p.id));
  return (
    <div className="a-fi" style={{ maxWidth: 1280, margin: "0 auto", padding: "60px clamp(16px,4vw,48px)" }}>
      <div style={{ marginBottom: 36 }}>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 8 }}>Your Selections</div>
        <h1 className="fd" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, color: T.text }}>Wish<em style={{ color: "#c9a84c", fontStyle: "italic" }}>list</em></h1>
      </div>
      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: T.dim }}>
          <div style={{ fontSize: "3rem", marginBottom: 12 }}>♡</div>
          <p className="fb" style={{ marginBottom: 20, fontSize: 14 }}>Nothing saved yet.</p>
          <button onClick={() => nav("home")} className="fb" style={{ border: "1px solid rgba(201,168,76,.35)", background: "none", color: "#c9a84c", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 24px", borderRadius: 2, cursor: "pointer" }}>Browse 100 Products</button>
        </div>
      ) : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>{items.map((p, i) => <PCard key={p.id} p={p} i={i} />)}</div>}
    </div>
  );
}

/* ── ORDERS PAGE ─────────────────────────────────────────── */
function Orders() {
  const { orders, nav, T } = useApp();
  return (
    <div className="a-fi" style={{ maxWidth: 860, margin: "0 auto", padding: "60px clamp(16px,4vw,48px)" }}>
      <div style={{ marginBottom: 36 }}>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 8 }}>Account</div>
        <h1 className="fd" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, color: T.text }}>My <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Orders</em></h1>
      </div>
      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: T.dim }}>
          <div style={{ fontSize: "3rem", marginBottom: 12 }}>📦</div>
          <p className="fb" style={{ marginBottom: 20, fontSize: 14 }}>No orders yet.</p>
          <button onClick={() => nav("home")} className="fb" style={{ border: "1px solid rgba(201,168,76,.35)", background: "none", color: "#c9a84c", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 24px", borderRadius: 2, cursor: "pointer" }}>Start Shopping</button>
        </div>
      ) : orders.map(o => (
        <div key={o.id} className="a-fiu" style={{ border: `1px solid ${T.border}`, borderRadius: 2, padding: 24, marginBottom: 12, background: T.card }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div><div className="fb" style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 2 }}>Order #{o.id}</div><div className="fb" style={{ fontSize: 11, color: T.dim }}>{o.date}</div></div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4caa6a", display: "inline-block" }} /><span className="fb" style={{ fontSize: 11, color: "#4caa6a" }}>{o.status}</span></div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>{o.items.map(it => <span key={it.id} className="fb" style={{ fontSize: 12, color: T.dim }}>{it.name} ×{it.qty}</span>)}</div>
          {o.coupon && <div className="fb" style={{ fontSize: 11, color: "#4caa6a", marginBottom: 8 }}>✦ Coupon {o.coupon} applied</div>}
          <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 12 }}>
            {o.discount > 0 && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span className="fb" style={{ fontSize: 11, color: T.dim }}>Discount</span><span className="fb" style={{ fontSize: 12, color: "#4caa6a" }}>−{fmt(o.discount)}</span></div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="fb" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim }}>Total</span><span className="fd" style={{ fontSize: "1.4rem", color: "#c9a84c" }}>{fmt(o.total)}</span></div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── ABOUT PAGE ──────────────────────────────────────────── */
function About() {
  const { T } = useApp();
  return (
    <div className="a-fi" style={{ maxWidth: 800, margin: "0 auto", padding: "80px clamp(16px,4vw,48px)", textAlign: "center" }}>
      <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 14 }}>Our Story</div>
      <h1 className="fd" style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 300, color: T.text, marginBottom: 22 }}>Craft, <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Curated</em></h1>
      <p className="fb" style={{ fontSize: "1.05rem", color: T.dim, lineHeight: 1.8, marginBottom: 18, fontWeight: 300 }}>LUXE was founded on a single belief — that the objects we live with should be made with care, sourced with integrity, and built to endure. We partner with over 180 independent artisans across 32 countries.</p>
      <p className="fb" style={{ fontSize: "1.05rem", color: T.dim, lineHeight: 1.8, fontWeight: 300 }}>Each product is personally reviewed before listing. If it doesn't meet our standard of craft and ethics, it doesn't make it onto the site. Full stop.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12, marginTop: 48 }}>
        {[["100", "Products"], ["180+", "Artisans"], ["32", "Countries"], ["98%", "Satisfaction"]].map(([n, l]) => (
          <div key={l} style={{ padding: "22px 14px", border: `1px solid ${T.border}`, borderRadius: 2, background: T.card }}>
            <div className="fd" style={{ fontSize: "1.9rem", color: "#c9a84c", fontWeight: 300 }}>{n}</div>
            <div className="fb" style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: T.dim, marginTop: 6 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── FEATURED + NEWSLETTER + FOOTER ─────────────────────── */
function Featured() {
  const { nav, T, dark } = useApp();
  return (
    <section style={{ padding: "60px clamp(16px,4vw,48px)", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", border: `1px solid ${T.border}`, borderRadius: 2, overflow: "hidden" }}>
        <div style={{ minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: dark ? "linear-gradient(135deg,#1a1508,#2a1f08)" : "linear-gradient(135deg,#ede4d0,#e0d4b8)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 40% 60%,rgba(201,168,76,.15),transparent 60%)" }} />
          <div style={{ width: 160, height: 160, borderRadius: "50%", border: "1px solid rgba(201,168,76,.2)", display: "flex", alignItems: "center", justifyContent: "center", animation: "orbPulse 4s ease-in-out infinite" }}>
            <div style={{ width: 110, height: 110, borderRadius: "50%", border: "1px solid rgba(201,168,76,.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "2.5rem", color: "#c9a84c" }}>✦</span>
            </div>
          </div>
        </div>
        <div style={{ padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "center", background: T.surface }}>
          <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 12 }}>Limited Edition</div>
          <h2 className="fd" style={{ fontSize: "clamp(1.7rem,3vw,2.5rem)", fontWeight: 300, color: T.text, lineHeight: 1.15, marginBottom: 14 }}>The <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Signature</em><br />Collection</h2>
          <p className="fb" style={{ fontSize: "0.95rem", color: T.dim, lineHeight: 1.75, marginBottom: 20, fontWeight: 300 }}>Twelve handcrafted objects, each produced in a run of fifty. True luxury measured in intention.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>{["Handmade", "Limited Run", "Certificate of Origin"].map(t => <span key={t} className="fb" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", padding: "5px 12px", border: "1px solid rgba(201,168,76,.3)", borderRadius: 100, color: "#c9a84c" }}>{t}</span>)}</div>
          <button onClick={() => nav("home")} className="fb" style={{ ...goldBtn({ alignSelf: "flex-start", padding: "13px 26px", fontSize: 11, display: "inline-flex", alignItems: "center", gap: 8 }) }} onMouseEnter={e => e.currentTarget.style.background = "#e8c87a"} onMouseLeave={e => e.currentTarget.style.background = "#c9a84c"}>Shop Collection <I.Arrow /></button>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const { toast, T } = useApp();
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  const sub = e => { e.preventDefault(); if (!email.includes("@")) { toast("Enter a valid email."); return; } setDone(true); setEmail(""); toast("✦ Subscribed!"); };
  return (
    <section style={{ borderTop: `1px solid ${T.border}`, padding: "76px clamp(16px,4vw,48px)" }}>
      <div style={{ maxWidth: 500, margin: "0 auto", textAlign: "center" }}>
        <div className="fb" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 12 }}>Stay Informed</div>
        <h2 className="fd" style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 300, color: T.text, marginBottom: 12 }}>The <em style={{ color: "#c9a84c", fontStyle: "italic" }}>Dispatch</em></h2>
        <p className="fb" style={{ fontSize: "0.95rem", color: T.dim, lineHeight: 1.7, marginBottom: 26, fontWeight: 300 }}>Twice monthly. New arrivals, maker profiles, early access. No noise.</p>
        {done ? <div className="a-fi fb" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#4caa6a", fontSize: 13 }}><I.Check /> Welcome. First dispatch arrives Friday.</div> : (
          <form onSubmit={sub} style={{ display: "flex", maxWidth: 380, margin: "0 auto" }}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ flex: 1, padding: "13px 16px", background: T.iBg, border: `1px solid ${T.iBd}`, borderRight: "none", borderRadius: "2px 0 0 2px", fontSize: 13, color: T.iTxt, outline: "none", fontFamily: "DM Sans,sans-serif" }} onFocus={e => e.target.style.borderColor = "#c9a84c"} onBlur={e => e.target.style.borderColor = T.iBd} />
            <button type="submit" className="fb" style={goldBtn({ padding: "13px 18px", fontSize: 11, borderRadius: "0 2px 2px 0", whiteSpace: "nowrap" })}>Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  const { nav, setCat, T } = useApp();
  const goCategory = cat => { setCat(cat); nav("home"); setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 120); };
  const cols = [
    { title: "Shop", links: [{ l: "All Products (100)", a: () => goCategory("all") }, { l: "Apparel (25)", a: () => goCategory("apparel") }, { l: "Home & Living (25)", a: () => goCategory("home") }, { l: "Beauty (25)", a: () => goCategory("beauty") }, { l: "Accessories (25)", a: () => goCategory("accessories") }] },
    { title: "Company", links: [{ l: "About Us", a: () => nav("about") }, { l: "Our Story", a: () => nav("about") }] },
    { title: "Account", links: [{ l: "My Orders", a: () => nav("orders") }, { l: "Wishlist", a: () => nav("wishlist") }] },
  ];
  return (
    <footer style={{ borderTop: `1px solid ${T.border}`, padding: "52px clamp(16px,4vw,48px) 28px", background: T.bg2 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 32, marginBottom: 44 }}>
          <div>
            <div className="fd" style={{ fontSize: "1.5rem", letterSpacing: "0.3em", fontStyle: "italic", fontWeight: 300, color: T.text, marginBottom: 12 }}><span style={{ color: "#c9a84c" }}>L</span>UXE</div>
            <p className="fb" style={{ fontSize: 13, color: T.dim, lineHeight: 1.7, fontWeight: 300, maxWidth: 200 }}>100 curated objects of exceptional craft from artisans worldwide.</p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div className="fb" style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#c9a84c", marginBottom: 14 }}>{col.title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(lk => <button key={lk.l} onClick={lk.a} className="fb hg" style={{ background: "none", border: "none", textAlign: "left", fontSize: 13, color: T.dim, cursor: "pointer", fontWeight: 300, padding: 0, transition: "color .2s" }}>{lk.l}</button>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span className="fb" style={{ fontSize: 11, color: T.dim }}>© 2026 LUXE. All rights reserved.</span>
          <div style={{ display: "flex", gap: 18 }}>{["Privacy", "Terms", "Cookies"].map(l => <span key={l} className="fb" style={{ fontSize: 11, color: T.dim }}>{l}</span>)}</div>
        </div>
      </div>
    </footer>
  );
}

/* ── APP ─────────────────────────────────────────────────── */
function App() {
  const { page, T } = useApp();
  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: T.text, transition: "background .3s,color .3s" }}>
      <FontStyle />
      <Header />
      <main>
        {page === "home"     && <><Hero /><Shop /><Featured /><Newsletter /></>}
        {page === "product"  && <PDetail />}
        {page === "wishlist" && <Wishlist />}
        {page === "orders"   && <Orders />}
        {page === "about"    && <About />}
      </main>
      <Footer />
      <Cart /><Auth /><Search /><Toasts />
    </div>
  );
}

export default function LuxeStore() {
  return <AppProvider><App /></AppProvider>;
}