# Product mockup images (editor)

One subfolder per product. Folder name = **product slug** (same as in the catalog).

Example: `fruit-of-the-loom-premium-polo/`

## File naming

Inside each product folder, **PNG files** (WebP planned for later), named:

**`{colorSlug}_{view}.png`**

- **colorSlug:** lowercase, spaces replaced by underscore (e.g. `heather_grey`, `bottle_green`).
- **view:** exactly one of: `front`, `back`, `left`, `right`.

Examples: `red_front.png`, `red_back.png`, `red_left.png`, `red_right.png`, `heather_grey_front.png`, `bottle_green_back.png`, `navy_left.png`.

Each color has 4 files: `*_front.png`, `*_back.png`, `*_left.png`, `*_right.png`.

## Product: fruit-of-the-loom-premium-polo

8 colors × 4 views = **32 files**. Use these color slugs:

| Color slug     | Example files                                      |
|----------------|----------------------------------------------------|
| white          | white_front.png, white_back.png, white_left.png, white_right.png |
| black          | black_front.png, …                                 |
| red            | red_front.png, …                                   |
| navy           | navy_front.png, …                                  |
| burgundy       | burgundy_front.png, …                              |
| heather_grey   | heather_grey_front.png, …                          |
| bottle_green   | bottle_green_front.png, …                          |
| sunflower      | sunflower_front.png, …                             |

Place all 32 PNGs in: **public/editor/mockups/fruit-of-the-loom-premium-polo/**

See `fruit-of-the-loom-premium-polo/UPLOAD.md` for detailed upload instructions.

No mixing between products; each product has its own folder.
