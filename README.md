# Prati lako

Jednostavna aplikacija za praćenje prehrane, kalorija i posta (HTML, radi u pregledniku).

- Katalog artikala (slika, barkod, Open Food Facts, prepoznavanje etikete)
- Unos obroka i dnevni zbroj kcal / makronutrijenata
- Kalendar unosa
- Praćenje posta (12:12 – 24:0)
- Upitnik za cilj (Mifflin-St Jeor) i preporučeni kcal

Podaci se čuvaju lokalno u pregledniku (localStorage).

## Rad bez interneta

- Aplikacija se instalira na početni zaslon i radi offline (service worker `sw.js`).
- **Slikaj tablicu**: tekst nutritivnih vrijednosti čita se na samom uređaju (Tesseract OCR, hrvatski + engleski, `vendor/ocr`).
- **Barkod bez interneta**: barkod se spremi uz artikl, a kad se uređaj spoji na internet, artikl se automatski poveže s bazom Open Food Facts (naziv, proizvođač, slika, sastojci i vrijednosti koje nedostaju). Vrijednosti očitane s etikete se ne prepisuju.

Biblioteke trećih strana: tesseract.js (Apache-2.0), @zxing/library (Apache-2.0).

## Pokretanje

Otvori `index.html` u pregledniku ili:

```sh
python3 -m http.server 8080
```
