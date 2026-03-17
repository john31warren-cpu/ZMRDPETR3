/**
 * Font and text colour options for Names & Numbers customisation.
 * Used in the editor customisations table (Names & Numbers tab).
 */

export type NamesNumbersFont = {
  name: string;
  fontFamily: string;
};

export type NamesNumbersTextColour = {
  name: string;
  hex: string;
};

/** Our fonts available for printed names and numbers. */
export const NAMES_NUMBERS_FONTS: NamesNumbersFont[] = [
  { name: "ABeeZee", fontFamily: "'ABeeZee', sans-serif" },
  { name: "Abel", fontFamily: "'Abel', sans-serif" },
  { name: "Acme", fontFamily: "'Acme', sans-serif" },
  { name: "Advent Pro", fontFamily: "'Advent Pro', sans-serif" },
  { name: "Aladin", fontFamily: "'Aladin', cursive" },
  { name: "Amatic SC", fontFamily: "'Amatic SC', cursive" },
  { name: "Atomic Age", fontFamily: "'Atomic Age', cursive" },
  { name: "Averia Libre", fontFamily: "'Averia Libre', cursive" },
  { name: "Bangers", fontFamily: "'Bangers', cursive" },
  { name: "Ceviche One", fontFamily: "'Ceviche One', cursive" },
  { name: "Courgette", fontFamily: "'Courgette', cursive" },
  { name: "Creepster", fontFamily: "'Creepster', cursive" },
  { name: "Dancing Script", fontFamily: "'Dancing Script', cursive" },
  { name: "Flamenco", fontFamily: "'Flamenco', cursive" },
  { name: "Fredoka One", fontFamily: "'Fredoka One', sans-serif" },
  { name: "Fruktur", fontFamily: "'Fruktur', serif" },
  { name: "Germania One", fontFamily: "'Germania One', cursive" },
  { name: "Gloria Hallelujah", fontFamily: "'Gloria Hallelujah', cursive" },
  { name: "Gorditas", fontFamily: "'Gorditas', cursive" },
  { name: "Graduate", fontFamily: "'Graduate', serif" },
  { name: "Henny Penny", fontFamily: "'Henny Penny', cursive" },
  { name: "Iceland", fontFamily: "'Iceland', cursive" },
  { name: "Indie Flower", fontFamily: "'Indie Flower', cursive" },
  { name: "Itim", fontFamily: "'Itim', cursive" },
  { name: "Josefin Slab", fontFamily: "'Josefin Slab', serif" },
  { name: "Kaushan Script", fontFamily: "'Kaushan Script', cursive" },
  { name: "Khula", fontFamily: "'Khula', sans-serif" },
  { name: "Knewave", fontFamily: "'Knewave', cursive" },
  { name: "Montserrat Alternates", fontFamily: "'Montserrat Alternates', sans-serif" },
  { name: "Nixie One", fontFamily: "'Nixie One', cursive" },
  { name: "Nova Mono", fontFamily: "'Nova Mono', monospace" },
  { name: "Orbitron", fontFamily: "'Orbitron', sans-serif" },
  { name: "Pathway Gothic One", fontFamily: "'Pathway Gothic One', sans-serif" },
  { name: "Poiret One", fontFamily: "'Poiret One', sans-serif" },
  { name: "PT Sans Narrow", fontFamily: "'PT Sans Narrow', sans-serif" },
  { name: "Ribeye", fontFamily: "'Ribeye', cursive" },
  { name: "Righteous", fontFamily: "'Righteous', cursive" },
  { name: "Sarina", fontFamily: "'Sarina', cursive" },
  { name: "Sigmar One", fontFamily: "'Sigmar One', sans-serif" },
  { name: "Snowburst One", fontFamily: "'Snowburst One', cursive" },
  { name: "Sorts Mill Goudy", fontFamily: "'Sorts Mill Goudy', serif" },
  { name: "Source Sans Pro", fontFamily: "'Source Sans Pro', sans-serif" },
  { name: "Underdog", fontFamily: "'Underdog', cursive" },
  { name: "Varela Round", fontFamily: "'Varela Round', sans-serif" },
];

/** Text colours available for printed names and numbers. */
export const NAMES_NUMBERS_TEXT_COLOURS: NamesNumbersTextColour[] = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Navy", hex: "#1E3A5F" },
  { name: "Red", hex: "#C41E3A" },
  { name: "Royal", hex: "#1E3A8A" },
  { name: "Sky Blue", hex: "#87CEEB" },
  { name: "Yellow", hex: "#FFD700" },
  { name: "Fuchsia", hex: "#FF00FF" },
  { name: "Metallic Gold", hex: "#B8860B" },
  { name: "Orange", hex: "#FF8C00" },
  { name: "Silver", hex: "#C0C0C0" },
  { name: "Purple", hex: "#6B2D5C" },
  { name: "Forest Green", hex: "#228B22" },
  { name: "Gold Glitter", hex: "#DAA520" },
  { name: "Fluorescent Green", hex: "#39FF14" },
  { name: "Fluorescent Pink", hex: "#FF1493" },
  { name: "Dark Green", hex: "#006400" },
  { name: "Golden Yellow", hex: "#FFDF00" },
  { name: "Grey", hex: "#808080" },
  { name: "Lilac", hex: "#C8A2C8" },
  { name: "Teal", hex: "#008080" },
  { name: "Vivid Blue", hex: "#1E90FF" },
  { name: "Light Green", hex: "#90EE90" },
  { name: "Blue Glitter", hex: "#4169E1" },
  { name: "Reflective Silver", hex: "#A8A8A8" },
  { name: "Burgundy", hex: "#722F37" },
  { name: "Apple green", hex: "#8DB600" },
  { name: "Plum", hex: "#8E4585" },
  { name: "Pastel blue", hex: "#AEC6CF" },
  { name: "Pink Glitter", hex: "#FF69B4" },
  { name: "Red Glitter", hex: "#B22222" },
  { name: "Green Glitter", hex: "#228B22" },
  { name: "Black Glitter", hex: "#2C2C2C" },
  { name: "Apricot", hex: "#FBCEB1" },
  { name: "Brown", hex: "#8B4513" },
  { name: "Pink", hex: "#FFB6C1" },
  { name: "Gold", hex: "#FFD700" },
];
