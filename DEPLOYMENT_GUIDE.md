# VFW Post 9509 — v2.4.0 production rollout

**Do not copy the development spreadsheet or its properties.** This release uses the existing production bound Apps Script, existing deployment URL and existing data. Do not run setup or development initialization.

1. Pause inventory activity on all devices. Confirm queues are empty again and backups are current. Record current Apps Script deployment version and existing trigger names/schedules. Avoid the scheduled SkyTab import window.
2. In the original production Apps Script, replace Code.gs with this package's Code.gs and save. Do not deploy yet. Reload the original spreadsheet and choose Inventory Admin > Initialize production accounts. Confirm the live sheet and enter a new four-digit Post administrator PIN (not a shared legacy PIN). This updates only Staff rows and login/environment properties. Do not share the PIN in chat. Review Staff roles/active statuses; unknown legacy managers and invalid/shared PIN accounts are disabled for review. Chris Hodgdon/ChrisH is Quartermaster, Billy/Tyler Canteen Manager, Don/DonC Bartender. Other existing staff retain staff/kitchen mapping. Existing explicitly named roles are preserved unless the listed name mapping applies. Development accounts and recipes are not copied.
3. Deploy > Manage deployments > edit existing web app > New version. Description: v2.4.0 — Production inventory, individual accounts, recipes, purchasing and vendor management. Preserve URL, execute as owner, existing access settings. Existing trigger functions remain; do not reinstall triggers blindly.
4. Publish ONLY index.html and sw.js to GitHub main, preferably in one commit. Keep manifest/icons and other assets. Do not upload Code.gs, backups, or migration tests to GitHub. Wait for Pages deployment, hard refresh. Verify v2.4.0 and no development banner.
5. Before reopening, sign in as VFW Post 9509, review roles and activate/reset disabled accounts as appropriate. Verify a staff login, inventory totals against backup, historical sales and SkyTab last import status, vendor data, purchasing, recipes, receiving/counting and offline sync on one device. Check existing triggers and next scheduled import. New recipe catalog starts empty unless already populated in production; no development test data is transferred. Do not force reimport a sales day. Resume only after checks pass.

## Rollback
If failure occurs before new transactions: pause activity; restore prior Apps Script deployment version and original Code.gs source; restore original Staff tab contents from fresh backup (including original PINs/roles; remove added Account ID column if needed); restore original frontend and sw.js from GitHub backup; remove only newly introduced production login/environment properties if reverting permanently, and retain all pre-existing SkyTab properties. Hard refresh and verify original login. Do not replace the entire live spreadsheet. If any new transactions or sales imports occurred, reconcile them before rollback; never restore old inventory quantities blindly. Old frontend cannot authenticate against new backend and vice versa, so keep the outage window short.

## Validation limits
Local syntax checks, seven schedule/date assertions and ten simulated migration assertions passed. Core Items, Sales, legacy Recipes and Log column definitions match the uploaded production backend. Production Google services, actual staff rows, trigger execution, live migration and browser behavior have not been tested here. Archive deletion and automated maintenance remain disabled pending validation. No production changes were made by the assistant.

# v2.4.2 release changes
- Includes v2.4.1 quick receive and environment-specific header.
- Manual receiving input searches exact normalized single and package UPCs first, then case-insensitive product-name words. Multiple matches require selection.
- Name matches default to the preferred purchase package, which can be changed before confirmation. No stock changes on search. Unknown numeric codes use existing barcode setup. Unknown names remain search text.
- Existing delivery drafts still require batch Save; standalone receipts use existing sync queue.
- No account initialization or schema migration required for existing v2.4 installations.
- Test development first; production remains unchanged until deployment. Replace Code.gs and index.html; production also replace sw.js. Redeploy existing Apps Script URL. Verify matching versions, no pending transactions before updating, and retain backups.
