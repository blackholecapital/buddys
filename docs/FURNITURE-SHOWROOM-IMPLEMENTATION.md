# Furniture Showroom implementation and QA

Furniture Showroom is the next native set in the existing Unreal Studio. Keep the current Office and Gym intact. The website is an entry point to the customer experience; moving a still image in browser CSS does not qualify the native set.

## Reuse the existing material

Use the original clothed stylized Buddy: brown hair, blue branded polo, tan trousers, belt and shoes. Preserve the outfit and silhouette. Do not substitute a generic MetaHuman or create an undressed fitting pass.

Verified repository references:

- `apps/frontend/public/buddys/images/buddy-show.PNG`: original clothed host and furniture-store environment.
- `apps/frontend/public/buddys/images/buddy-showroom-reference.png`: stage, center conversation and right product/facts panel.
- `apps/frontend/public/buddys/images/couch.PNG`: supplied Harris sectional demonstration image.
- `apps/shared/buddy-catalog.cjs`: product IDs, descriptions, specifications and image mapping.

The first two references were visually inspected and matched their committed Git blobs. The original full-body front, back, left-profile and right-profile clothed turnarounds were also located in the owner's saved files and visually verified. Keep those private reference inputs in the native handoff; no new public asset publication is included. The native Buddy mesh and compatible clip bindings remain unverified. Preserve the original character when binding or rigging.

## Native behavior

Reuse the installed walk loops and the existing native avatar, voice, motion, set-selection and launch flow. Do not author another walk cycle. The host moves two or three steps left or right while the current product exits and the next enters, stops, turns toward the item, presents it, then returns to rest. Make host/product staging transforms reusable. A pedestal can be added for small objects later; furniture is this acceptance target.

Keep the current catalog picker and typed question path usable with audio off. The selected catalog ID must drive the stage item, description and spoken or displayed facts together. Use the existing approved Buddy voice only after its binding is verified. Do not activate another service.

## Catalog limits

The current catalog contains `living-reclining-sofa` and `living-sectional`. The first photo is explicitly representative. Harris is a two-piece sectional; the source describes demo fabric. There is no verified leather match, live inventory, confirmed retail price or delivery date in this catalog. Keep demonstration prices labeled. The historical screenshot's price is not a current offer.

For “a sectional in leather,” explain that leather is unconfirmed, offer the known sectional for comparison and retain the preference for store confirmation. Never call fabric leather. Add a real leather item only after its identity, exact image, material/specs, source and public-use clearance are verified. Confirm availability and delivery through the store's existing catalog/workflow.

## Observed QA and remaining work

The existing BHC path is Deployments → Buddy's Showroom → customer demo. The old “Open live app” destination opens the operator dashboard. Direct `/buddys/#contact-form` reaches the customer experience; selecting Showroom loads the original host reference, living-room category and both product cards. Harris details show the catalog's two-piece/sectional facts and store-confirmation caveat. A typed leather question returned a catalog response, but did not establish a verified leather product or native movement.

The website change opens `/buddys/?format=showroom#contact-form` directly. The customer change in #70 keeps the regular form view available, places messages beside the original scene and adds a featured item selector. The catalog rail changes with the item. The preview image stays fixed until media arrives.

Chromium checks with fixture providers passed at 1440, 1024, 390 and 320 pixels. Change the dining selection to Carter, ask for a sectional in leather, then check that Harris appears with the fabric caveat. Verify the details, saved draft, separate consent step and video failure fallback. The combined local builds also passed desktop and phone navigation, menu and gallery checks with both browser color preferences. Review pre-existing authorization test failures separately before release.
 No native set is claimed as built or live. Native authoring, asset binding, current walk-loop inventory and native launch qualification could not run in this session. Production remains unchanged.

Before enabling a native launch, verify the original clothed mesh and all reference views, compatible existing clips, both travel directions, turn/stop/present, idle/talk, return to rest and interruption. Record the final evaluated pose and actual rendered picture. Exercise picker and text with audio off, then verified voice, on desktop and phone through the real website entry. Confirm facts and selected image stay paired, existing navigation and menus still work, and the original session releases cleanly. Record native acceptance and publication separately.
