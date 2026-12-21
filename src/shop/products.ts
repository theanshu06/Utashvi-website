/* =====================================================================
   PRODUCT LIST  —  THE WHOLE CATALOGUE LIVES IN THIS ONE FILE
   =====================================================================
   HOW TO ADD AN ITEM
   Find the right category below and add one line in this shape:

       ["Item name", "unit", price, mrp],

       name  -> what the customer sees
       unit  -> "per piece", "pack of 10", "ream of 500 sheets" ...
       price -> what the customer pays, in rupees
       mrp   -> the cut price shown next to it. Put 0 for no cut price.

   TO REMOVE AN ITEM: delete its line.
   TO CHANGE A PRICE: change the number. Nothing else needs touching.

   ---------------------------------------------------------------------
   !! IMPORTANT ABOUT THE PRICES !!
   These prices are sensible market rates, not your rates. You buy after
   the order comes in, so check every price against your supplier before
   you put this site live. A wrong price here is a loss on every order.
   ===================================================================== */

import { shopConfig } from "./shopConfig";

export type StoreId = "stationery" | "99";

export type Product = {
  id: string;
  store: StoreId;
  name: string;
  category: string;
  price: number;
  mrp?: number;
  unit: string;
  image: string;
  inStock: boolean;
  description?: string;
};

// The filter buttons on the shop page, in this order.
// "icon" only decides the small picture. Allowed values:
// paper, notebook, pen, folder, office, printer, computer, cleaning,
// school, furniture
export const categories: { name: string; icon: string }[] = [
  { name: "Printing Paper", icon: "paper" },
  { name: "Notebooks & Registers", icon: "notebook" },
  { name: "Pens & Writing", icon: "pen" },
  { name: "Files & Folders", icon: "folder" },
  { name: "Desk & Office Essentials", icon: "office" },
  { name: "Printer & Toner Supplies", icon: "printer" },
  { name: "Computer & IT Accessories", icon: "computer" },
  { name: "Housekeeping & Pantry", icon: "cleaning" },
  { name: "School & Art Supplies", icon: "school" },
  { name: "Office Furniture", icon: "furniture" },
];

// [ name, unit, price, mrp ]
type Row = [string, string, number, number];

const CATALOGUE: Record<string, Row[]> = {
  /* ============== PRINTING PAPER ============== */
  "Printing Paper": [
    ["A4 Copier Paper 75 GSM", "ream of 500 sheets", 285, 340],
    ["A4 Copier Paper 70 GSM", "ream of 500 sheets", 255, 300],
    ["A4 Copier Paper 80 GSM", "ream of 500 sheets", 310, 360],
    ["A4 Paper Full Box", "box of 5 reams", 1390, 1600],
    ["A3 Copier Paper 75 GSM", "ream of 500 sheets", 575, 650],
    ["Legal / FS Size Paper 75 GSM", "ream of 500 sheets", 330, 0],
    ["Letterhead Printing Paper 100 GSM", "pack of 100 sheets", 220, 0],
    ["Executive Bond Paper A4", "pack of 100 sheets", 180, 0],
    ["Glossy Photo Paper A4 180 GSM", "pack of 50 sheets", 320, 400],
    ["Sticker Paper A4", "pack of 50 sheets", 260, 0],
    ["Carbon Paper", "pack of 100 sheets", 180, 0],
    ["Tracing Paper Roll", "per roll", 240, 0],
    ["White Chart Paper", "pack of 10 sheets", 90, 0],
    ["Graph Paper Sheets", "pack of 50 sheets", 120, 0],
    ["Ruled Writing Pad A4", "pad of 100 sheets", 110, 0],
    ["Thermal Paper Roll 79 mm", "pack of 10 rolls", 420, 0],
    ["Dot Matrix Continuous Paper 15x12", "box", 950, 0],
    ["Cartridge Drawing Paper", "pack of 25 sheets", 150, 0],
  ],

  /* ============== NOTEBOOKS & REGISTERS ============== */
  "Notebooks & Registers": [
    ["Single Line Notebook 172 Pages", "per piece", 45, 60],
    ["Single Line Notebook 376 Pages", "per piece", 95, 120],
    ["Spiral Notebook A5", "per piece", 70, 90],
    ["Spiral Notebook A4", "per piece", 110, 140],
    ["Hard Bound Register 200 Pages", "per piece", 110, 0],
    ["Hard Bound Register 300 Pages", "per piece", 150, 0],
    ["Hard Bound Register 500 Pages", "per piece", 230, 280],
    ["Dispatch Register", "per piece", 180, 0],
    ["Inward Outward Register", "per piece", 185, 0],
    ["Attendance Register", "per piece", 165, 0],
    ["Peon Book / Movement Book", "per piece", 95, 0],
    ["Visitor Register", "per piece", 190, 0],
    ["Stock Register", "per piece", 210, 0],
    ["Cash Book Register", "per piece", 240, 0],
    ["Log Book", "per piece", 150, 0],
    ["Muster Roll Register", "per piece", 200, 0],
    ["Note Pad A5", "pack of 5", 120, 0],
    ["Sticky Notes 3x3 inch", "pad of 100 sheets", 40, 55],
    ["Sticky Note Cube", "per piece", 110, 0],
    ["Flag Sticky Markers", "pack of 5 colours", 75, 0],
    ["Office Diary A5", "per piece", 220, 280],
    ["Executive Diary A4", "per piece", 350, 450],
    ["Table Calendar", "per piece", 180, 0],
    ["Wall Calendar", "per piece", 150, 0],
    ["Memo Pad", "pack of 10", 150, 0],
  ],

  /* ============== PENS & WRITING ============== */
  "Pens & Writing": [
    ["Ball Pen Blue", "pack of 10", 50, 65],
    ["Ball Pen Black", "pack of 10", 50, 65],
    ["Ball Pen Red", "pack of 10", 50, 65],
    ["Gel Pen Blue", "pack of 10", 90, 0],
    ["Gel Pen Black", "pack of 10", 90, 0],
    ["Roller Ball Pen", "pack of 5", 150, 0],
    ["Fountain Pen with Ink", "per piece", 180, 0],
    ["Fountain Pen Ink Bottle", "per piece", 60, 0],
    ["Ball Pen Refill Blue", "pack of 10", 40, 0],
    ["Gel Pen Refill", "pack of 10", 60, 0],
    ["Signature Pen Premium", "per piece", 450, 600],
    ["HB Pencil with Eraser Tip", "pack of 10", 50, 0],
    ["Mechanical Pencil 0.5 mm", "per piece", 45, 0],
    ["Pencil Lead Refill 0.5 mm", "pack of 3 tubes", 60, 0],
    ["Non Dust Eraser", "pack of 10", 50, 0],
    ["Sharpener with Container", "pack of 5", 75, 0],
    ["Permanent Marker Black", "pack of 5", 120, 0],
    ["Permanent Marker Colour Set", "set of 4 colours", 140, 0],
    ["Whiteboard Marker Set", "set of 4 colours", 160, 200],
    ["Whiteboard Marker Refill Ink", "per piece", 80, 0],
    ["Highlighter Pen Set", "set of 5 colours", 135, 0],
    ["OHP / CD Marker", "pack of 2", 90, 0],
    ["Correction Pen", "pack of 5", 125, 0],
    ["Correction Tape", "pack of 3", 135, 0],
    ["Pen Stand", "per piece", 120, 160],
  ],

  /* ============== FILES & FOLDERS ============== */
  "Files & Folders": [
    ["Box File A4 with Clip", "per piece", 95, 120],
    ["Box File Legal Size", "per piece", 110, 0],
    ["Ring Binder File 2D", "per piece", 110, 0],
    ["Ring Binder File 4D", "per piece", 145, 0],
    ["Lever Arch File", "per piece", 165, 0],
    ["Spring File Folder", "pack of 10", 180, 0],
    ["Clip File Folder", "pack of 10", 160, 0],
    ["Clear Sheet Protector A4", "pack of 100", 130, 0],
    ["Display Book 20 Pockets", "per piece", 140, 0],
    ["Display Book 40 Pockets", "per piece", 210, 0],
    ["L Folder Transparent", "pack of 10", 85, 0],
    ["Expanding File 12 Pockets", "per piece", 240, 300],
    ["Document Bag with Zip", "per piece", 160, 0],
    ["Visiting Card Holder File", "per piece", 120, 0],
    ["Cloth Lined File Cover", "pack of 10", 150, 0],
    ["File Tags", "pack of 100", 70, 0],
    ["Index Divider Set", "set of 10", 90, 0],
    ["Suspension File", "pack of 10", 320, 0],
    ["File Rack 5 Compartment", "per piece", 650, 800],
  ],

  /* ============== DESK & OFFICE ESSENTIALS ============== */
  "Desk & Office Essentials": [
    ["Stapler 24/6 with 1000 Pins", "per set", 175, 225],
    ["Heavy Duty Stapler 23/13", "per piece", 450, 0],
    ["Staple Pins 24/6", "box of 1000", 20, 0],
    ["Staple Pins 23/13", "box of 1000", 60, 0],
    ["Pin Remover", "per piece", 40, 0],
    ["Paper Clips 33 mm", "box of 100", 35, 0],
    ["Binder Clips 19 mm", "box of 12", 45, 0],
    ["Binder Clips 32 mm", "box of 12", 75, 0],
    ["U Pins / Gem Clips", "per box", 30, 0],
    ["Rubber Bands", "pack of 500 g", 180, 0],
    ["Punching Machine 2 Hole", "per piece", 220, 280],
    ["Heavy Duty Punching Machine", "per piece", 650, 0],
    ["Office Scissors 8 inch", "per piece", 95, 0],
    ["Paper Cutter with Blade", "per piece", 85, 0],
    ["Cutter Blade Refill", "pack of 10", 60, 0],
    ["Glue Stick 15 g", "pack of 5", 125, 0],
    ["Liquid Gum 100 ml", "per piece", 55, 0],
    ["White Adhesive 200 g", "per piece", 90, 0],
    ["Cello Tape 1 inch", "pack of 6 rolls", 140, 0],
    ["Brown Packing Tape 2 inch", "pack of 6 rolls", 210, 0],
    ["Double Sided Tape", "pack of 3", 120, 0],
    ["Masking Tape", "pack of 4", 150, 0],
    ["Tape Dispenser", "per piece", 180, 0],
    ["Steel Scale 12 inch", "pack of 5", 70, 0],
    ["Calculator 12 Digit", "per piece", 420, 520],
    ["Stamp Pad Blue", "per piece", 55, 0],
    ["Stamp Pad Ink Bottle", "per piece", 50, 0],
    ["Rubber Stamp (made to order)", "per piece", 250, 0],
    ["Self Inking Stamp", "per piece", 450, 0],
    ["Name Plate (made to order)", "per piece", 380, 0],
    ["ID Card Holder with Lanyard", "pack of 10", 220, 0],
    ["Desk Organiser with Pen Stand", "per piece", 320, 420],
    ["Magazine / Paper Tray", "per piece", 320, 0],
    ["Waste Paper Bin", "per piece", 180, 0],
    ["Notice Board 2x3 feet", "per piece", 980, 1200],
    ["White Board 2x3 feet", "per piece", 1250, 1500],
    ["Whiteboard Duster", "per piece", 60, 0],
    ["Whiteboard Cleaning Spray", "per piece", 180, 0],
    ["White Envelope A4", "pack of 50", 160, 0],
    ["Cloth Brown Envelope", "pack of 50", 230, 0],
    ["Window Envelope", "pack of 100", 290, 0],
    ["Courier Bag", "pack of 100", 340, 0],
    ["Lamination Pouch A4", "pack of 100", 380, 0],
    ["Spiral Binding Comb", "pack of 25", 220, 0],
    ["Binding Cover Sheet", "pack of 100", 260, 0],
    ["Table Mat / Desk Pad", "per piece", 280, 0],
    ["Door Name Board", "per piece", 320, 0],
  ],

  /* ============== PRINTER & TONER SUPPLIES ============== */
  "Printer & Toner Supplies": [
    ["Laser Toner Cartridge (Black)", "per piece", 1850, 0],
    ["Laser Toner Cartridge (Colour Set)", "set of 4", 6400, 7200],
    ["Inkjet Cartridge Black", "per piece", 750, 0],
    ["Inkjet Cartridge Colour", "per piece", 950, 0],
    ["Ink Tank Refill Bottles", "set of 4 colours", 1150, 1400],
    ["Dot Matrix Ribbon Cartridge", "per piece", 320, 0],
    ["Printer Drum Unit", "per piece", 2400, 0],
    ["USB Printer Cable", "per piece", 220, 0],
    ["Laminating Machine A4", "per piece", 3200, 3800],
    ["Spiral Binding Machine", "per piece", 4500, 0],
    ["Paper Shredder", "per piece", 6500, 7800],
    ["Printer Cleaning Kit", "per piece", 280, 0],
  ],

  /* ============== COMPUTER & IT ACCESSORIES ============== */
  "Computer & IT Accessories": [
    ["USB Keyboard", "per piece", 450, 600],
    ["Wireless Keyboard and Mouse Set", "per set", 1150, 1400],
    ["Optical Mouse USB", "per piece", 280, 350],
    ["Mouse Pad", "per piece", 90, 0],
    ["Pen Drive 32 GB", "per piece", 420, 0],
    ["Pen Drive 64 GB", "per piece", 650, 0],
    ["External Hard Disk 1 TB", "per piece", 4200, 4800],
    ["Blank DVD-R", "pack of 50", 750, 0],
    ["Laptop Bag", "per piece", 850, 1100],
    ["Extension Board 4 Socket", "per piece", 450, 0],
    ["Surge Protector Power Strip", "per piece", 780, 0],
    ["HDMI Cable 1.5 m", "per piece", 320, 0],
    ["LAN Cable Cat 6", "per metre", 25, 0],
    ["HD Webcam", "per piece", 1250, 0],
    ["Headset with Mic", "per piece", 650, 0],
    ["UPS 600 VA", "per piece", 2900, 3400],
    ["Laptop Stand", "per piece", 680, 0],
    ["Screen Cleaning Kit", "per piece", 180, 0],
    ["AA Batteries", "pack of 10", 220, 0],
    ["AAA Batteries", "pack of 10", 210, 0],
  ],

  /* ============== HOUSEKEEPING & PANTRY ============== */
  "Housekeeping & Pantry": [
    ["Toilet Paper Roll", "pack of 10", 320, 0],
    ["Tissue Paper Box", "pack of 5", 250, 0],
    ["Hand Wash Refill 750 ml", "per piece", 180, 0],
    ["Hand Sanitizer 500 ml", "per piece", 220, 0],
    ["Floor Cleaner 1 L", "per piece", 190, 0],
    ["Glass Cleaner 500 ml", "per piece", 150, 0],
    ["Phenyl 5 L", "per piece", 380, 0],
    ["Detergent Powder 1 kg", "per piece", 120, 0],
    ["Soft Broom", "per piece", 140, 0],
    ["Floor Wiper", "per piece", 220, 0],
    ["Mop with Bucket", "per set", 650, 0],
    ["Dustbin 20 L with Lid", "per piece", 420, 0],
    ["Garbage Bags Large", "pack of 30", 180, 0],
    ["Duster Cloth", "pack of 10", 150, 0],
    ["Scrub Pad", "pack of 6", 90, 0],
    ["Air Freshener", "per piece", 220, 0],
    ["Naphthalene Balls", "pack of 500 g", 150, 0],
    ["Tea Bags", "box of 100", 380, 0],
    ["Coffee Jar 200 g", "per piece", 420, 0],
    ["Sugar Sachets", "box of 100", 180, 0],
    ["Paper Cups 150 ml", "pack of 100", 160, 0],
    ["Disposable Water Glass", "pack of 100", 140, 0],
    ["Disposable Plates", "pack of 50", 190, 0],
    ["First Aid Box", "per piece", 650, 0],
  ],

  /* ============== SCHOOL & ART SUPPLIES ============== */
  "School & Art Supplies": [
    ["Geometry Box Set", "per set", 150, 199],
    ["Colour Pencils", "pack of 24", 120, 0],
    ["Wax Crayons", "pack of 24", 90, 0],
    ["Oil Pastels", "pack of 25", 180, 0],
    ["Sketch Pens", "pack of 12", 110, 0],
    ["Water Colour Set", "set of 12", 160, 0],
    ["Poster Colour Set", "set of 12", 290, 0],
    ["Drawing Book A4", "per piece", 85, 0],
    ["Scrap Book", "per piece", 140, 0],
    ["Colour Chart Paper", "pack of 10", 120, 0],
    ["Craft Paper Sheets", "pack of 50", 160, 0],
    ["Glitter Pen Set", "set of 10", 180, 0],
    ["School Bag", "per piece", 750, 950],
    ["Steel Lunch Box", "per piece", 450, 0],
    ["Water Bottle 1 L", "per piece", 320, 400],
    ["White Chalk", "box of 100", 90, 0],
    ["Colour Chalk", "box of 100", 120, 0],
    ["Blackboard Duster", "per piece", 70, 0],
    ["Exam Pad with Clip", "per piece", 160, 0],
    ["School Diary", "per piece", 150, 0],
  ],

  /* ============== OFFICE FURNITURE ============== */
  "Office Furniture": [
    ["Staff Office Chair", "per piece", 3800, 4500],
    ["Executive Revolving Chair", "per piece", 7500, 9000],
    ["Visitor Chair", "per piece", 2400, 0],
    ["Office Table 4x2 feet", "per piece", 6500, 0],
    ["Computer Table", "per piece", 4800, 5500],
    ["Steel Almirah", "per piece", 12500, 14000],
    ["Filing Cabinet 4 Drawer", "per piece", 9500, 0],
    ["Steel Storage Rack", "per piece", 5600, 0],
    ["Conference Table 8 Seater", "per piece", 24000, 0],
    ["Reception Desk", "per piece", 18500, 0],
    ["Pedestal Drawer Unit", "per piece", 4200, 0],
    ["Book Shelf", "per piece", 5800, 0],
  ],
};

/* ---------------------------------------------------------------
   Everything below turns the tables above into the product list.
   You do not need to change anything here.
   --------------------------------------------------------------- */

/* Where to look for an item's photo. Returns "" until you switch
   usePhotoFolder on in shopConfig.ts, and then a card with no photo
   file quietly falls back to its colour tile. */
export const photoPathFor = (id: string): string =>
  shopConfig.usePhotoFolder
    ? `${shopConfig.photoFolder}/${id}${shopConfig.photoExtension}`
    : "";

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const products: Product[] = Object.entries(CATALOGUE).flatMap(
  ([category, rows]) =>
    rows.map(([name, unit, price, mrp]) => {
      const id = `${slugify(category)}--${slugify(name)}`;
      return {
        id,
        store: "stationery" as const,
        name,
        category,
        price,
        mrp: mrp > 0 ? mrp : undefined,
        unit,
        image: photoPathFor(id),
        inStock: true,
      };
    })
);

export const totalProductCount = products.length;
