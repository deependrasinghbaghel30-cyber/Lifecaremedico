A placeholder logo.png (pine cross mark) has already been generated so the
site and PWA icons work out of the box. Replace it with the real client
logo, then regenerate all PWA icon sizes automatically:

  1. Replace public/images/logo.png with the real logo (square, ideally
     512x512 or larger, PNG with transparent background is fine).
  2. Run: npm run generate:icons
     (regenerates public/icons/* — 192, 512, maskable variants, apple-touch-icon, favicons)
  3. Also replace: hero.jpg, about.jpg, gallery-1.jpg … gallery-4.jpg
     (filenames must match site.config.ts exactly, lowercase)

Compress photos with tinypng.com or squoosh.app before uploading.
