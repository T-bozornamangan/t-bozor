# Ilovani telefon va kompyuterga o'rnatish

Bu papkadagi fayllar — dasturning ilova (PWA) ko'rinishi.
Telefonda alohida belgi bilan ochiladi, brauzer paneli ko'rinmaydi,
internet uzilsa ham ishlaydi.

## Nima kerak

Fayllar internetda `https://` manzilda turishi shart.
Kompyuterdagi fayldan (file://) ilova qilib o'rnatib bo'lmaydi.
Eng oson va bepul yo'l — GitHub Pages.

## 1-usul: GitHub Pages (bepul)

1. github.com da hisob oching (bepul).
2. **New repository** → nomi masalan `ombor`, **Public** → Create.
3. **Add file → Upload files** → shu papkadagi hamma faylni tashlang:
   - index.html
   - manifest.json
   - sw.js
   - icon-192.png
   - icon-512.png
   - icon-maskable.png
4. **Commit changes**.
5. **Settings → Pages** → Source: **Deploy from a branch**,
   Branch: **main**, papka: **/ (root)** → Save.
6. 1-2 daqiqadan keyin havola chiqadi:
   `https://foydalanuvchi.github.io/ombor/`

## 2-usul: boshqa hosting

Netlify (netlify.com) — papkani sudrab tashlasangiz kifoya.
Yoki o'z domeningiz bo'lsa, fayllarni oddiy papkaga qo'yish yetarli.

## Telefonga o'rnatish

**Android (Chrome):** havolani oching → yuqoridagi
"Ilovani o'rnatish" tugmasi yoki menyu (⋮) → "Add to Home screen".

**iPhone (Safari):** havolani oching → pastdagi "Ulashish" belgisi →
"Add to Home Screen".

**Kompyuter (Chrome/Edge):** manzil qatorining o'ng chetidagi
o'rnatish belgisi yoki menyu → "Install".

## Muhim

- Har bir qurilmada "Sinxron" bo'limiga bir xil Apps Script havolasini
  qo'ying — shundagina ma'lumot umumiy bo'ladi.
- GitHub Pages havolasi ochiq: havolani bilgan odam dasturni ocha oladi,
  lekin sizning ma'lumotingizni ko'rmaydi (u sinxron havolasi orqali keladi).
  Sinxron havolasini faqat o'z xodimlaringizga bering.
- Dasturni yangilaganda fayllarni qayta yuklang; ilova o'zi yangilanadi
  (ba'zan ikki marta ochib yopish kerak bo'ladi).
