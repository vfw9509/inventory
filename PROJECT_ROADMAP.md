# Inventory & Canteen Management — Master Project Roadmap
**Baseline:** v2.1.0-dev (user smoke-tested). Latest packaged candidate: v2.3.2-dev; live acceptance not established. **Roadmap revision:** 2. **Pilot:** VFW Post 9509. **Date:** December 3, 2026.

## Product direction
Build a low-cost, intuitive, portable application for veterans organizations and clubs. Keep Google Sheets, Apps Script and GitHub Pages now; migrate to a dedicated API, SQL database and object storage when justified. Separate each site's data, credentials, branding and backups. No POS required; retain SkyTab for the pilot.

## Requirements and status
- Existing baseline: individual PINs, six roles, access requests, inventory operations, offline queue, reports, SkyTab imports; user reports basic smoke test passed. Comprehensive validation remains open.
- Packaged candidates through v2.3.2-dev include UI, recipe catalog, kitchen scaling, vendor contact links, copyable orders, separate vendor inventory screen and account renaming. These are release-reported features, not newly verified here. Permanent account-ID migration, last-login validation and live regression remain open. Hold v2.3.2-dev installation pending the next cumulative vendor update.
- Next: role-specific home and navigation, recipes, kitchen planning, local search, optional small admin-uploaded thumbnails, responsive layouts and measured performance improvements.
- Later: durable transaction integrity, historical trends, archive/backup automation, site configuration, migration and deployment documentation. Security fixes take priority over cosmetic work.

## Roles and recipes
| Role | Drinks/bar food | Food nights | Manage recipes |
|---|---|---|---|
| Super Administrator | Yes | Yes | Yes |
| Commander / Quartermaster / Canteen Manager | Yes | Yes | Yes |
| Bartender | Yes | No | No |
| Volunteer | No | Yes | No |
Admins see costs, pricing and mapping; staff do not. Enforce on server, not merely navigation. Admin peers cannot change one another; only Super Admin manages privileged roles, integration credentials, retention and backup settings. Permanent protected records cannot be deleted.

## Suggested implementation paths
### A — UI and recipe read/write
Keep current index.html and Code.gs deployment format initially; isolate new code by module boundaries. Introduce Home, Inventory, Scan, Recipes/Kitchen, More. Search locally, favorites and recent items, clear saving/pending/error states. Admin recipe editor supports ingredients, measured portions, yield, instructions, allergen notes, substitutions, seasonal status, optional 60–80 px displayed thumbnails. Resize images client-side, cap bytes, validate MIME and content, store private site-specific images; authorized retrieval only. No full-size images. Kitchen scales servings and tracks prep, sold, comps, leftovers and waste. No automatic deductions until mapping tests pass.

### B — Data model and API ideas (proposed, not implemented)
Use stable UUIDs and schema versions; migrate names/row references without losing history. Suggested Sheets: Recipes (id, name, category, status, currentRevision, thumbnailId); RecipeRevisions (id, recipeId, yield, instructions, allergens, createdAt, actorId); RecipeIngredients (revisionId, itemId, quantity, unit); ExternalProducts (provider, externalId, recipeId/itemId); SalesEvents (provider, externalEventId, occurredAt, quantity, revisionId); SiteSettings; Accounts; OperationJournal. Use explicit unit conversion (oz, ml, lb, each), validate positive quantities and reject incompatible units. Store recipe revision and cost snapshot with sales. Proposed actions: recipes.list, recipes.get, recipes.save, recipes.photo, kitchen.plan, sales.preview, sales.commit. Server derives role from session; reject unauthorized category and redact costs from staff responses. Use revision checks for concurrent edits.

### C — Optional POS connectors
Core sales engine accepts normalized events independent of provider. Adapter interface idea: normalize(raw) -> {provider, externalEventId, externalProductId, occurredAt, quantity, netAmount}; validate, map, preview, commit. Keep existing SkyTab path until parity tests pass; no double deductions from legacy and new mappings. Manual and CSV import first; Square, Toast, Clover and custom API later subject to access. Handle refunds, voids, duplicate imports, missing mappings and reconciliation. Never store integration secrets in frontend. Preserve historical source identifiers.

### D — Reliability and security
Review PIN rate limits, session expiry, recovery, account rename/last login, financial redaction and offline ownership. Four-digit PINs have limited entropy; use stronger authentication before broad commercial deployment. Emergency recovery must be restricted and audited. Durable operation IDs and journal state under lock; Sheets is not transactional, so design reconciliation for partial writes. Conflict checks per item; allow recount. Test replay, same-batch duplicates and simultaneous users. Item deactivation instead of deletion.

### E — Performance
Measure baseline and after each change (cold/warm load, save, search, sync). Batch sheet reads/writes, lazy-load reports, cache safe data per site/role, invalidate on updates, update only changed records. Never cache sensitive costs in persistent browser storage. Targets: local navigation <200 ms, search <300 ms, typical save 1–3 s, startup 2–5 s; not guarantees. Apps Script cold starts and quotas may limit results.

### F — History, archives and backups
Protect sales/deductions, trends, item/pricing changes permanently. Keep up to 12 months active high-volume history; protected archives in Sheets accessible to reports across years. Other eligible activity to CSV in Drive. Default login/logout 90 days, routine diagnostics 30 days, unresolved errors until resolved, daily backups retained 30 days. Capacity alerts 70/85/95%, pilot email vfwpost9509@gmail.com. Verify archive counts/checksums and restoration before removal. Super Admin only eligible archive deletion; never protected history. Keep destructive maintenance disabled until validated.

### G — Multi-site and migration
Site settings for name/logo/colors, feature flags, POS provider, notification addresses and independent data stores. Suggested future repository paths: src/ui/, src/domain/, src/api/, adapters/pos/, adapters/storage/, migrations/, tests/, docs/. These are proposed paths, not current files. Define repository interfaces for storage, export portable IDs and timestamps, migrate to SQL with tenant isolation and managed authentication. No production migration yet.

## H — Vendor management, purchasing and supplier relationships
**Status:** Approved design direction; category relationships and unlimited supplier links are planned, not implemented by this document. Suggested next cumulative release: v2.3.3-dev (version subject to release validation).

### H1 — Business rules
- A vendor may supply multiple configurable inventory categories; each category may have multiple vendors. Sysco, Walmart and Sam's Club may all supply Bar Food or Food Nights, including the same product. Category names come from site configuration, not a fixed vendor list.
- Category membership is a discovery/filtering aid, not an exclusive assignment or automatic item assignment. Selecting Bar Food does not link every Bar Food item. Removing a category must not silently remove existing item links; display those links and flag them as outside the selected categories.
- One inventory item represents the same interchangeable stock across suppliers. Maintain independent vendor product codes, ordering units, pack quantities, prices and availability. Distinct non-interchangeable products remain separate items. Never merge solely on similar names.
- Support any practical number of suppliers per item, replacing the existing four-vendor limit through a verified migration. Allow one preferred active supplier per item, plus alternatives. Preference is not exclusivity.
- Preserve inventory quantities, UPCs, recipe references, past purchase records and price history when changing supplier links. Deactivate links rather than delete historical references.

### H2 — User experience
Vendor Details: clean contact editor with name, point of contact, phone, email, website, optional separate ordering URL, account number, delivery days, deadlines, minimum orders and notes. Click phone via tel:, email via mailto:, and open validated HTTP(S) website/order links. Show supply category multi-select, assigned item count, Manage Vendor Inventory and View Purchase Order. Save contact/category edits independently from item assignment changes.

Vendor Inventory: separate screen with Back to Vendor Details, search by name/UPC/vendor code, assigned/unassigned/all filters, default view of selected supply categories and an explicit Show All Categories option. Always make existing out-of-category assignments discoverable. Group by configurable category, sort category and item names alphabetically, allow collapsible groups and bulk select/deselect (clearly distinguish visible filtered items from entire category). Show unsaved changes and save one batch. Support vendor-specific code, order unit, pack conversion, price, preferred vendor and active status. Warn on concurrent edits rather than overwrite silently.

Item editor: display all linked suppliers and allow the same relationship edits, without duplicating stock. Changes from either screen must update the same source of truth.

Purchase list: group by chosen supplier, allow reassignment to an eligible alternative, preserve required base quantity, recalculate order packs and show rounding/overage before confirmation. Copy order text per vendor with item name, vendor product code when present, quantity and ordering unit. Provide manual copy fallback, spreadsheet export, ordering URL and phone links. Do not submit orders automatically. Example: `Frozen French Fries [SYS-123]: 2 cases (30 lb/case)` (fictional code). Staff may see operational order details only as authorized; no financial values in staff payloads or exports.

### H3 — Proposed data model and code paths
| Table / sheet | Suggested fields |
|---|---|
| Vendors | vendorId, name, contact, phone, email, websiteUrl, orderUrl, accountRef, notes, active, revision |
| Categories | categoryId, name, active, sortOrder |
| VendorCategories | vendorId, categoryId, active, updatedAt |
| VendorItems | vendorItemId, vendorId, itemId, productCode, orderUnit, baseQtyPerPack, baseUnit, packPrice, currency, preferred, active, revision |
| VendorPriceHistory | priceEventId, vendorItemId, packPrice, baseQtyPerPack, effectiveAt, actorId |
| PurchaseOrderLines | orderId, itemId, vendorItemId, requiredBaseQty, orderQty, orderUnit, packSnapshot, codeSnapshot, priceSnapshot |

Use stable IDs, site isolation and unique vendor/category and vendor/item pairs. If multiple pack options from one supplier become necessary, introduce VendorItemPacks with independent IDs. Store prices and conversions as historical snapshots; do not rewrite old orders when current prices change. Compare normalized cost only for compatible units and interchangeable products. Example: $39 / 30 lb = $1.30/lb; 35 lb required with 30 lb packs means 2 packs, 60 lb ordered, 25 lb overage. These are illustrative, not actual supplier quotes.

Proposed API actions: `vendors.list`, `vendors.saveDetails`, `vendors.saveCategories`, `vendors.items.list`, `vendors.items.saveBatch`, `items.vendors.list`, `purchase.preview`, `purchase.reassign`, `purchase.export`. These are interface ideas, not existing endpoints. Suggested future paths: `src/domain/vendors/`, `src/domain/purchasing/`, `src/ui/vendors/`, `src/api/vendors/`, `adapters/storage/vendorRepository`, `migrations/vendorRelationships`, `tests/vendorRelationships`. Initially implement within current Code.gs/index.html boundaries.

Code approach: authenticate session and enforce administrator mutation permissions on server; validate IDs, positive conversions, prices and URL schemes; read relationship rows in batches; check expected revisions under lock; upsert changed relationships only; journal operations and audit changes; invalidate affected caches. Return redacted staff views. Use normalized base units and explicit pack rounding. Do not assume Sheets writes are atomic; provide reconciliation for partial writes and idempotent retry.

### H4 — Migration and rollout
1. Inspect current vendor, pricing and item schema; back up development sheet and export existing links, codes, prices and pack details.
2. Introduce stable vendor/category/item IDs and relationship tables; map legacy links without guessing ambiguous names. Preserve existing category labels and all four legacy slots.
3. Dry-run migration, report duplicates/orphans/ambiguous matches, verify counts and values, and resolve exceptions before switching reads/writes. Keep legacy data intact until acceptance and rollback are proven. Make migration repeatable without duplicate rows.
4. Implement category settings and filtered separate inventory screen; then unlimited links, pack overrides, preferred supplier and purchase reassignment. Keep existing vendor contact and order copy features working.
5. Add normalized price comparison and historical trends after migration; later consider delivery fees, minimum orders and availability in supplier recommendations. No automated purchasing without a separate approved workflow.

### H5 — Acceptance tests
- Sysco, Walmart and Sam's Club can share Bar Food and link the same item without duplicating stock; fifth supplier works after migration.
- Category selection alone creates no item links; removing a category preserves existing assignments; Show All reveals them.
- Contact edits do not overwrite item links; item editor and vendor screen agree; bulk save preserves untouched codes, prices and pack sizes; concurrent edits are detected.
- Preferred supplier uniqueness, alternative selection, correct pack rounding and historical snapshots; copied order includes correct code and quantity, omits absent code, and excludes restricted prices for staff.
- Phone/website/order links work on mobile and desktop; unsafe URLs rejected; clipboard fallback works.
- Unauthorized mutations and financial reads rejected server-side; site data remains isolated; migration rerun/retry creates no duplicates; rollback and old purchase history verified.
- Run standard inventory, recipe, offline, SkyTab and reporting regression before production. Measure vendor screen load and batch save with hundreds of items.

## Release and test standard
Every package: complete replacement files, frontend/backend versions, deployment description, changelog, installation/rollback and release-specific tests. Back up development and production separately. Regression: login roles, wrong PIN, logout, scan/search/add/edit/receive/remove/count, sheet verification, offline/retry/dedup, reports/export/purchase list, financial access, navigation/mobile and data integrity. Feature tests: recipe category authorization, scaling, images, revision history, mapping/double deductions, concurrent edits, recovery, archives and restoration as applicable. No unresolved critical/high issues before production. Verify production login, inventory and sync after release. Record timings and test evidence; distinguish simulated from live tests.

## Deployment documentation backlog
Installation, site configuration, administrator/user manuals, role matrix, regression and acceptance checklists, backup/recovery, rollback, version history. Pilot first, then isolated second-site acceptance before broader rollout.

## Environment separation, release promotion and demo (Revision 3)
Approved direction: one codebase, development/production/demo targets, Google Sheets + Apps Script + GitHub for now. Centralized public config, backend identity guard, site/environment-scoped browser storage and service workers, compatible version/schema checks, production-safe Git promotion, backups and rollback. Demo must use fictional data and isolated visitor sessions with no live external side effects. Preserve existing SkyTab as optional. See DEPLOYMENT_GUIDE.md for implementation gates, migration, detailed manual release procedure and future automation. Vendor relationships remain in next candidate scope. Status: planned, not deployed.

## v2.3.3-dev candidate status
Vendor category selection and expanded supplier assignments implemented; environment guard and centralized frontend environment setting implemented for development. Production configuration, demo isolation, supplier pack overrides, preferred suppliers and live tests remain pending. See RELEASE.txt.

## v2.3.4 development scope (not complete)
Implemented in partial candidate: existing staff configuration restrictions, strict vendor assignment category filter, last count date display. Pending: ten-category migration with explicit mapping and preservation of assignments; simplified home, count and receive modes, contextual scanning, physical count due filters and purchase-based estimates separate from recorded stock; vendor purchasing methods delivery/pickup/shopping; manual orders and purchase-list conversion; expected delivery dates and overrides; weekly/biweekly/multiple-day schedules with cutoff and holiday exceptions; admin order reminders and shared dismissal; shopping need-by dates, optional shopping dates, assignments and item overrides; incoming stock visibility; partial receipts and duplicate-safe inventory updates; no staff cost visibility; offline shopping lists; full regression and live tests. Do not automatically migrate ambiguous categories or activate scheduled notifications without configuration.

## v2.3.4 development pilot status
Implemented manual purchasing records, delivery/pickup/shopping dates, weekly/alternating-week date suggestions, staff order visibility and partial receiving. Remaining: category migration, quick count/receive redesign, purchase-list conversion, package-based ordering, automatic reminders, holiday exceptions, item-level incoming stock, shopping checklist/offline, reconciliation UI, vendor schedule rename handling and full regression. Do not release to production until validated.

## v2.3.6-dev test candidate
Implemented consolidated vendor order confirmation, category/location selectors, default work views without access restrictions, shared paper products, and confirmed incoming quantity awareness. Remaining: full category migration, configurable default mappings, streamlined count/receive, shopping checklists, automatic reminders, consumption estimates, receipt reconciliation and comprehensive regression tests.


## v2.3.6-dev
Test incoming quantity/date, partial receipt, order confirmation, original order copy after submission and in admin history, and responsive visual refresh. No production deployment.
