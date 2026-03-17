# Audit: Polo Mockupy a Placements

Vygenerováno: `pnpm audit-mockups`

## 1. Opravené mapování barev (toColorSlug)

Barvy s lomítkem (např. "Black/Purple", "Dark Grey/Silver") jsou nyní převáděny na slug s podtržítkem:
- `Black/Purple` → `black_purple`
- `Black/Lime` → `black_lime`
- `Dark Grey/Silver` → `dark_grey_silver`
- `Navy/White` → `navy_white`

## 2. Chybějící mockupy

| Produkt | Slug | Barva | Chybějící view(s) |
|---------|------|-------|-------------------|
| Fruit Of The Loom Premium 100% Cotton Pique Polo | fruit-of-the-loom-premium-100-cotton-pique-polo | Athletic Heather | front, back, left, right |
| Pro RTX Polo Shirt | pro-rtx-polo-shirt | Sapphire Blue | front, back, left, right |
| Pro RTX Polo Shirt | pro-rtx-polo-shirt | Sky Blue | front, back, left, right |
| Pro RTX Polo Shirt | pro-rtx-polo-shirt | Turquoise | front, back, left, right |
| Uneek Polo Shirt Classic Pique | uneek-polo-shirt-classic-pique | Orange | back |
| Uneek Polo Shirt Classic Pique | uneek-polo-shirt-classic-pique | Sky Blue | front, back, left, right |
| Uneek Polo Shirt Classic Pique | uneek-polo-shirt-classic-pique | Sapphire Blue | front, back, left, right |
| Uneek Polo Shirt Ladies | uneek-polo-shirt-ladies | Maroon | right |
| Premier Women's Coolchecker Plus Pique Polo Shirt | premier-womens-coolchecker-plus-pique-polo-shirt | Dark Grey | right |

## 3. Placements

**Všechny polo produkty (18) mají placements.**

Produkty s placements z `lib/editor/placements/polos.ts`:
- fruit-of-the-loom-premium-100-cotton-pique-polo
- fruit-of-the-loom-mens-polycotton-polo-shirt
- fruit-of-the-loom-long-sleeve-pique-polo-shirt
- pro-rtx-polo-shirt
- pro-rtx-long-sleeve-polo
- regatta-mens-pro-50-50-pique-polo-shirt
- russell-ladies-pique-polo
- russell-pique-polo-shirt
- russell-polo-sweatshirt
- uneek-long-sleeve-pique-polo
- uneek-polo-shirt-classic-pique
- uneek-polo-shirt-jersey
- uneek-polo-shirt-ladies
- premier-contrast-coolchecker-polo-shirt
- premier-coolchecker-pique-polo
- premier-coolchecker-stud-pique-polo-shirt
- premier-ladies-coolchecker-pique-polo
- premier-womens-coolchecker-plus-pique-polo-shirt

**Produkty bez placements:** žádné

## 4. Fallback pro chybějící mockupy

Implementováno v:
- `components/editor/editor-product-preview.tsx` – při chybě načtení mockupu se zkusí barva "white"
- `components/editor/editor-build-wizard.tsx` – stejná logika; při selhání obou se zobrazí product.imageUrl

Tok: mockup pro barvu → (onError) mockup white → (onError) "Mockup not found" / product image
