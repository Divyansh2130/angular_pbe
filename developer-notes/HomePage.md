# Home Page Architecture

## Section Order

1. Hero
2. Categories (Quick navigation)
3. New Arrivals
4. Top Rated (If possible add a section, that more buys)
5. Deals / Discounts
6. Featured Categories (Dynamic)

---

## Data Sources

### Hero
Collection: homeHero

### New Arrivals
Collection: products
Sort: -createdAt
Limit: 8

### Top Rated
Collection: products
Filter: rating > 4
Sort: -rating
Limit: 8

### Categories
Collection: categories
Fields: name, slug, image

### Featured Category Sections
Collection: categories
Filter: showOnHome = true
Each category -> fetch 4 products