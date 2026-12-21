PUT YOUR PRODUCT PHOTOS IN THIS FOLDER
======================================

1. Name each photo file exactly as listed in  product-photo-list.csv
   (that file is in the main folder of this project, open it in Excel).

   Example:
     item  : A4 Copier Paper 75 GSM
     file  : printing-paper--a4-copier-paper-75-gsm.jpg
     place : public/image/products/printing-paper--a4-copier-paper-75-gsm.jpg

2. Open  src/shop/shopConfig.ts  and change
        usePhotoFolder: false
   to
        usePhotoFolder: true

3. Done. Every item that has a photo file shows the photo. Every item
   that does not yet have one keeps its colour tile, so you can add
   photos a few at a time.

PHOTO TIPS
----------
- Square pictures work best, about 800 x 800 pixels.
- Keep each file under 200 KB or the site gets slow on mobile.
- Plain white background looks cleanest next to the dark design.
- Use .jpg files. If you want .png or .webp instead, change
  photoExtension in src/shop/shopConfig.ts.

WHERE TO GET THE PHOTOS
-----------------------
- Your own camera on a white sheet of paper is enough.
- Ask your suppliers or distributors for their product photos and
  for written permission to use them.
- Do not copy photos from Amazon, Flipkart or other shops. Those
  belong to someone else and using them can get the site taken down.
