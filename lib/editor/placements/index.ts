/**
 * Placements data per product – sloučené ze všech kategorií.
 *
 * Jak přidat nový produkt:
 * 1. Zkopíruj placementsTemplate níže
 * 2. Nahraď "product-slug" slugem produktu (musí odpovídat products/, content/products/, editoru)
 * 3. Doplň hodnoty pro každou pozici (positionCode z C2O) pro každý view
 * 4. Přidej objekt do příslušného souboru (polos.ts, aprons.ts, …) nebo vytvoř novou kategorii
 */

import type { PlacementsDataMap, ProductPlacements } from "./types";
import { polosPlacements } from "./polos";
import { apronsPlacements } from "./aprons";
import { tshirtsPlacements } from "./tshirts";

/** Sloučení dat ze všech kategorií */
export const MOCKUP_PLACEMENTS_DATA: PlacementsDataMap = {
  ...polosPlacements,
  ...apronsPlacements,
  ...tshirtsPlacements,
};

/** Šablona pro nový produkt – zkopíruj a doplň hodnoty */
export const placementsTemplate = {
  "product-slug": {
    front: {
      "1": {
        xPercent: 0,
        yPercent: 0,
        widthPercent: 0.2,
        heightPercent: 0.2,
      },
      // Další position codes...
    },
    back: {},
    left: {},
    right: {},
  } satisfies ProductPlacements,
};
