/* =====================================================================
   THE 99 STORE  —  EVERYTHING AT ONE FIXED PRICE
   =====================================================================
   Every item in this file is sold at the same price. That price is set
   once in src/shop/shopConfig.ts under store99.price (right now 99).
   You never write the price here.

   HOW TO ADD AN ITEM
   Find the right category and add one line in this shape:

       ["Item name", "unit", mrp],

       name -> what the customer sees
       unit -> "per piece", "set of 4", "pack of 6" ...
       mrp  -> the cut price shown next to 99, so the saving is visible.
               Put 0 if you do not want a cut price.

   If an item cannot be sold at 99, do not put it here. Put it in
   products.ts instead, where each item has its own price.
   ===================================================================== */

import type { Product } from "./products";
import { slugify, photoPathFor } from "./products";
import { shopConfig } from "./shopConfig";

// The filter buttons for the 99 store tab, in this order.
// Allowed icon values: plastic, kitchen, decor, daily, cleaning,
// storage, toys, festive
export const categories99: { name: string; icon: string }[] = [
  { name: "Plastic Items", icon: "plastic" },
  { name: "Kitchen & Utensils", icon: "kitchen" },
  { name: "Home Decor", icon: "decor" },
  { name: "Daily Needs", icon: "daily" },
  { name: "Cleaning & Bathroom", icon: "cleaning" },
  { name: "Storage & Organisers", icon: "storage" },
  { name: "Kids & Toys", icon: "toys" },
  { name: "Festive & Gifting", icon: "festive" },
];

// [ name, unit, mrp ]
type Row99 = [string, string, number];

const CATALOGUE_99: Record<string, Row99[]> = {
  /* ============== PLASTIC ITEMS ============== */
  "Plastic Items": [
    ["Plastic Bucket 10 L", "per piece", 160],
    ["Plastic Mug 1 L", "per piece", 149],
    ["Bucket and Mug Set", "set of 2", 199],
    ["Plastic Stool", "per piece", 199],
    ["Plastic Basket Medium", "per piece", 149],
    ["Laundry Basket", "per piece", 199],
    ["Cloth Hangers", "pack of 12", 179],
    ["Air Tight Container Set", "set of 3", 199],
    ["Masala Container Set", "set of 6", 189],
    ["Plastic Dustbin 10 L", "per piece", 149],
    ["Soap Case with Lid", "pack of 3", 129],
    ["Plastic Tiffin Box", "per piece", 149],
    ["Water Bottle 1 L", "per piece", 149],
    ["Water Bottle Set", "set of 2", 199],
    ["Chopping Board", "per piece", 149],
    ["Plastic Tray", "per piece", 129],
    ["Fridge Bottle 1 L", "pack of 2", 179],
    ["Plastic Jug 1.5 L", "per piece", 149],
    ["Plastic Chair Cushion", "per piece", 149],
    ["Multipurpose Plastic Box", "set of 2", 159],
    ["Plastic Food Cover", "per piece", 129],
    ["Plastic Spice Rack", "per piece", 199],
  ],

  /* ============== KITCHEN & UTENSILS ============== */
  "Kitchen & Utensils": [
    ["Steel Glass Set", "set of 6", 199],
    ["Steel Plate", "per piece", 149],
    ["Steel Bowl (Katori) Set", "set of 6", 189],
    ["Steel Spoon Set", "set of 12", 179],
    ["Serving Spoon Set", "set of 3", 159],
    ["Steel Tea Strainer", "pack of 2", 119],
    ["Roti Box with Lid", "per piece", 179],
    ["Steel Masala Box", "per piece", 199],
    ["Steel Sieve / Chalni", "per piece", 139],
    ["Vegetable Grater", "per piece", 149],
    ["Vegetable Peeler", "pack of 2", 119],
    ["Kitchen Tongs (Chimta)", "per piece", 129],
    ["Gas Lighter", "pack of 2", 139],
    ["Small Casserole", "per piece", 199],
    ["Steel Tumbler Set", "set of 4", 179],
    ["Nonstick Spatula Set", "set of 3", 169],
    ["Tea Pot / Kettle Small", "per piece", 199],
    ["Steel Thali", "per piece", 179],
    ["Pressure Cooker Gasket and Whistle", "per set", 149],
    ["Kitchen Knife Set", "set of 3", 169],
    ["Dish Drying Rack Small", "per piece", 199],
    ["Steel Lunch Box", "per piece", 189],
    ["Measuring Cup Set", "set of 4", 139],
    ["Oil Dispenser Bottle", "per piece", 149],
  ],

  /* ============== HOME DECOR ============== */
  "Home Decor": [
    ["Wall Clock", "per piece", 249],
    ["Photo Frame", "per piece", 179],
    ["Photo Frame Collage Set", "set of 3", 229],
    ["Artificial Flower Bunch", "per piece", 149],
    ["Flower Vase", "per piece", 179],
    ["Wall Sticker Sheet", "per piece", 149],
    ["Showpiece / Idol Small", "per piece", 199],
    ["Fairy String Lights", "per piece", 169],
    ["Door Mat", "per piece", 179],
    ["Cushion Cover", "pack of 2", 199],
    ["Table Runner", "per piece", 169],
    ["Scented Candle Set", "set of 3", 159],
    ["Wall Mirror Small", "per piece", 199],
    ["Wind Chime", "per piece", 149],
    ["Artificial Plant with Pot", "per piece", 199],
    ["Table Lamp Small", "per piece", 229],
    ["Curtain Tie Back Set", "set of 2", 129],
    ["Wall Hanging", "per piece", 179],
    ["Fridge Magnet Set", "set of 6", 119],
    ["Table Clock", "per piece", 179],
  ],

  /* ============== DAILY NEEDS ============== */
  "Daily Needs": [
    ["Toothbrush", "pack of 4", 149],
    ["Comb Set", "set of 3", 119],
    ["Hair Brush", "per piece", 139],
    ["Nail Cutter Set", "set of 3", 129],
    ["Household Scissors", "per piece", 129],
    ["LED Torch", "per piece", 179],
    ["Batteries AA", "pack of 6", 149],
    ["Socks", "pack of 3", 179],
    ["Handkerchief", "pack of 6", 149],
    ["Bathroom Slippers", "per pair", 159],
    ["Lint Roller", "per piece", 129],
    ["Shoe Brush and Polish Set", "per set", 159],
    ["Safety Pins", "pack of 100", 99],
    ["Measuring Tape", "per piece", 139],
    ["Sewing Kit", "per set", 149],
    ["Mobile Charging Cable", "per piece", 179],
    ["Umbrella Small", "per piece", 199],
    ["Raincoat Poncho", "per piece", 199],
    ["Sunglasses", "per piece", 199],
    ["Wallet", "per piece", 199],
    ["Hot Water Bag", "per piece", 179],
    ["Pill Box Organiser", "per piece", 119],
  ],

  /* ============== CLEANING & BATHROOM ============== */
  "Cleaning & Bathroom": [
    ["Toilet Brush with Holder", "per piece", 169],
    ["Floor Wiper Small", "per piece", 179],
    ["Scrubber Pad", "pack of 6", 119],
    ["Steel Scrubber", "pack of 6", 109],
    ["Soap Dish", "pack of 2", 119],
    ["Bathroom Mat", "per piece", 179],
    ["Laundry Bag", "per piece", 149],
    ["Clothes Clips", "pack of 24", 119],
    ["Drain Cover", "pack of 2", 119],
    ["Cleaning Sponge", "pack of 5", 109],
    ["Microfiber Cleaning Cloth", "pack of 3", 149],
    ["Toilet Paper Holder", "per piece", 149],
    ["Shower Caddy Basket", "per piece", 179],
    ["Hand Duster / Brush", "per piece", 129],
    ["Spray Bottle 500 ml", "pack of 2", 139],
    ["Bathroom Shelf Small", "per piece", 199],
    ["Towel Hanging Hooks", "pack of 6", 139],
    ["Mop Refill Head", "per piece", 149],
  ],

  /* ============== STORAGE & ORGANISERS ============== */
  "Storage & Organisers": [
    ["Shoe Storage Box", "pack of 2", 179],
    ["Under Bed Storage Bag", "per piece", 199],
    ["Fridge Organiser Tray", "pack of 2", 169],
    ["Drawer Divider Set", "set of 4", 159],
    ["Key Holder Wall Mount", "per piece", 129],
    ["Multipurpose Storage Box", "per piece", 149],
    ["Saree / Cloth Cover", "pack of 3", 179],
    ["Hanging Wardrobe Organiser", "per piece", 199],
    ["Jewellery Organiser Box", "per piece", 189],
    ["Cutlery Holder Stand", "per piece", 159],
    ["Vegetable Storage Basket", "per piece", 179],
    ["Document Storage Pouch", "pack of 2", 139],
    ["Stackable Storage Bin", "per piece", 169],
    ["Car Seat Organiser", "per piece", 199],
  ],

  /* ============== KIDS & TOYS ============== */
  "Kids & Toys": [
    ["Jigsaw Puzzle", "per piece", 149],
    ["Rubber Play Ball", "pack of 2", 129],
    ["Colouring Book with Crayons", "per set", 149],
    ["Toy Car", "per piece", 159],
    ["Small Doll", "per piece", 179],
    ["Skipping Rope", "per piece", 129],
    ["Water Gun", "per piece", 149],
    ["Building Blocks Set", "per set", 199],
    ["Kite and Manjha Set", "per set", 139],
    ["Kids Pencil Pouch", "per piece", 119],
    ["Soft Toy Small", "per piece", 199],
    ["Board Game (Ludo / Snakes)", "per piece", 149],
    ["Kids Water Bottle", "per piece", 169],
    ["Bubble Maker", "pack of 3", 119],
    ["Kids Lunch Box", "per piece", 179],
    ["Badminton Shuttle", "pack of 6", 149],
  ],

  /* ============== FESTIVE & GIFTING ============== */
  "Festive & Gifting": [
    ["Diya Set", "set of 12", 149],
    ["Rangoli Colour Set", "per set", 139],
    ["Gift Wrapping Paper", "pack of 10", 149],
    ["Door Toran", "per piece", 179],
    ["Decorative String Lights", "per piece", 169],
    ["Pooja Thali Small", "per piece", 199],
    ["Agarbatti and Dhoop Pack", "per pack", 129],
    ["Gift Box with Ribbon", "pack of 3", 159],
    ["Artificial Flower Garland", "per piece", 149],
    ["Party Balloons", "pack of 50", 119],
    ["Birthday Decoration Set", "per set", 179],
    ["Greeting Card Set", "pack of 10", 129],
    ["Paper Lantern", "pack of 2", 149],
    ["Festive Candle Stand", "per piece", 179],
  ],
};

/* ---------------------------------------------------------------
   Turns the tables above into the product list. Every item gets
   the one fixed price from shopConfig. Nothing to change here.
   --------------------------------------------------------------- */
export const products99: Product[] = Object.entries(CATALOGUE_99).flatMap(
  ([category, rows]) =>
    rows.map(([name, unit, mrp]) => {
      const id = `99--${slugify(category)}--${slugify(name)}`;
      return {
        id,
        store: "99" as const,
        name,
        category,
        price: shopConfig.store99.price,
        mrp: mrp > shopConfig.store99.price ? mrp : undefined,
        unit,
        image: photoPathFor(id),
        inStock: true,
      };
    })
);

export const total99Count = products99.length;
