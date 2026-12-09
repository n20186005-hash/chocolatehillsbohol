# #349 old topic routing: review before restoring

Baseline main 99a601d25e3a8f16b9a89db74eb3fab24095ba4d. Astro server mode ignores getStaticPaths in src/pages/[slug]/index.astro; the branch experiment at 5cf7f83 looked up topics by slug and produced local responses for all six. It also makes all 32 existing topic routes visible, so that experiment must not be shipped without review. The branch restores the original dynamic route to isolate the new static-named pages from that behavior. Production blank-page root cause and binding still require deployment evidence.

Shared risk: TopicPage.astro lines 18 and 67 uses the Chocolate Hills aboutImage for every destination and assigns topic.h1 as its alt; BaseHead supplies Chocolate Hills geo coordinates and social image. Restoring pages as written presents a hills photograph and coordinates as each different place. Each page has three FAQ answers, below the current six-per-language requirement. All six are English-only.

- chocolate-hills-adventure-park: claims ₱100, about 1 km, and that visitors can walk; independently verify entrance, route, prices and activity restrictions with operator.
- man-made-forest-bohol: recommends roadside photo stops without confirming a safe legal stopping place; verify traffic safety and current access before reinstatement.
- baclayon-church-history: says founded in 1727; NHCP says first mission 1596, present coral church 1727 (https://philhistoricsites.nhcp.gov.ph/registry_database/simbahan-ng-baclayon/). Museum availability and route/distance also need current confirmation.
- tarsier-conservation-area: H1 calls it Philippine Tarsier Sanctuary but locates it in Loboc; official geopark identifies Philippine Tarsier Sanctuary in Corella (https://tourism.bohol.gov.ph/bohol-island-unesco-global-geopark/). The Loboc attraction is a separate entity. The stated ₱60 and funding claim lack current source. Avoid combining them.
- loboc-ecotourism-adventure-park: claims zipline, proximity to cruise embarkation and family suitability; check operator, actual meeting location, current operation and age/health restrictions.
- danao-adventure-park-guide: claims Plunge, ziplines, rappelling and caving; verify present operator, ride availability, safety and eligibility before recommending them.

Restore route separately only after all affected topics, including the other 26, are reviewed or gated. Neither the six nor any language copy count as new attractions. New-page entry, maps, images, SEO, desktop/mobile and deployment remain separate acceptance checks.
