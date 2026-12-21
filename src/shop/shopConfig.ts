/* =====================================================================
   SHOP SETTINGS  —  CHANGE EVERYTHING FOR YOUR SHOP IN THIS ONE FILE
   =====================================================================
   1. whatsappNumber   -> your WhatsApp number for orders  (REQUIRED)
   2. orderEmail       -> your email for orders
   3. web3FormsKey     -> free key so orders reach your email for sure
   4. gst / delivery   -> turn on only if you charge them
   ===================================================================== */

export const shopConfig = {
  /* ------------------------------------------------------------------
     1) WHATSAPP NUMBER for orders.
     This is the first number from your website footer (9031128889),
     with 91 in front for India.
     Your second footer number is 7979823929. To use that one instead,
     put "917979823929" here.
     ------------------------------------------------------------------ */
  whatsappNumber: "919031128889",

  /* ------------------------------------------------------------------
     2) EMAIL that should receive the orders.
     ------------------------------------------------------------------ */
  orderEmail: "theanshu415@gmail.com",

  /* ------------------------------------------------------------------
     3) WEB3FORMS ACCESS KEY  (free, no card needed)
     Why: a plain "mailto" link only opens the customer's mail app. Many
     phones have no mail app set up, so the order never reaches you.
     With this key the order is emailed to you the moment the customer
     clicks, so no order is lost.

     How to get it (2 minutes):
       - open  https://web3forms.com
       - put in your email, press "Create Access Key"
       - the key comes to your email, paste it below

     Leave it empty and the site falls back to opening the mail app.

     NOTE: on the free plan Web3Forms only accepts the order when it is
     sent from a real browser. Sending it from a server or a script is
     refused with "This method is not allowed. Use our API in client
     side". Our site sends it from the customer's browser, which is
     exactly what they allow, so this is fine. Just remember it if you
     ever move the sending to a server later.
     ------------------------------------------------------------------ */
  web3FormsKey: "94e9efaf-38e7-4e43-9156-ca6808ddd907",

  /* ------------------------------------------------------------------
     4) MONEY SETTINGS
     Both are OFF right now because you did not tell me your numbers.
     Turn on only what you actually charge.
     ------------------------------------------------------------------ */

  // GST. Set enabled: true and your rate, e.g. 12 or 18.
  gst: {
    enabled: false,
    percent: 18,
    // true  = your prices already include GST (only shown for information)
    // false = GST is added on top of the total
    includedInPrice: false,
  },

  // Delivery charge.
  delivery: {
    enabled: false,
    charge: 50,          // rupees
    freeAbove: 1000,     // free delivery when order is above this. 0 = never free
  },

  // Smallest order you will accept. 0 = no limit.
  minimumOrderValue: 0,

  /* ------------------------------------------------------------------
     5) TEXT SHOWN ON THE SHOP PAGE
     ------------------------------------------------------------------ */
  shopName: "Utashvi Stationery Store",
  shopTagline:
    "Every stationery item a government or private office needs. Order on WhatsApp, delivered within 24 hours.",

  // The 24 hour promise. It is shown on the home page, on every product
  // card, in the cart and in the order message. Change the number here
  // and it changes everywhere.
  deliveryPromiseHours: 24,
  deliveryPromiseShort: "Delivered in 24 hours",
  deliveryPromiseLong:
    "Order today, get it tomorrow. We deliver every item within 24 hours across the city.",

  // Line for your government and bulk buyers.
  bulkNote:
    "Supplying government departments, schools and private offices. GST invoice, rate list and bulk quotation on request.",

  /* ------------------------------------------------------------------
     5a) PRODUCT PHOTOS
     Put your photos in the folder  public/image/products/
     and name each file after the item id, for example:
         public/image/products/printing-paper--a4-copier-paper-75-gsm.jpg

     The full list of file names is in  product-photo-list.csv
     in the main folder of this project.

     Then change false to true on the next line and every photo you
     have added shows up. Items with no photo keep their colour tile,
     so you can add photos a few at a time.
     ------------------------------------------------------------------ */
  usePhotoFolder: false,
  photoFolder: "/image/products",
  photoExtension: ".jpg",

  /* ------------------------------------------------------------------
     6) THE 99 STORE (the second tab)
     Every item in that tab is sold at one fixed price.
     ------------------------------------------------------------------ */
  store99: {
    // The one price for everything in the 99 store.
    price: 99,
    name: "\u20B999 Store",
    tagline:
      "Plastic items, utensils, home decor and daily needs. Everything at one price.",
  },

  // Shown to the customer after the order is placed.
  payNote: "We will confirm your order on WhatsApp and share the payment and delivery details.",
};

export const currency = (amount: number) =>
  "₹" + Math.round(amount).toLocaleString("en-IN");
