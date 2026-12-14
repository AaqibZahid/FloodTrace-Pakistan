# FloodTrace Pakistan / Agaahi

Originally built as a hackathon proof of concept, FloodTrace Pakistan / Agaahi is now being refined after the event. It explores modeled floods and practice response decisions in Pakistan, connecting **modeled hazard → affected location → fictional incident → reviewed priority → simulated response**.


The current dark command dashboard, Agaahi risk grids, copilot and data pipelines are preserved. The entry and rescue exercise extend that interface.

## Try the demonstration

Use Node 24.14 or newer; the allocation gates require Node 24. Run `npm install` and `npm run dev -- --host 127.0.0.1 --port 4173`, then open `http://127.0.0.1:4173`.

- `/` opens the welcome screen without initializing the globe.
- `/map` opens the existing map dashboard. Choose **Scenario**, launch a scenario and use playback or the timeline.
- `/rescue` opens an independent practice exercise. From the map it shares the active scenario and resource pool; returning preserves the map URL and running simulation.
- Existing root URLs with query parameters or a shared hash continue to open the map. Embedded views remain map entries.

Use fictional information in reports. Reports, priorities and assignments are kept in the current tab; reloading resets the exercise. No practice action contacts NDMA, Rescue 1122 or another responder. Unknown locations can be triaged, but require verified coordinates before simulated dispatch. The separate legacy registry service remains in the codebase; the practice report form does not use it.

The welcome and rescue screens extend the current map dashboard’s dark neutral surfaces, restrained borders, typography and controls. Operations starts collapsed. Population and resource entities are created only when enabled. Navigation buttons adjust around the inspected map point and respect camera input and distance limits. Basemap state comes from the map controller, including provider availability and fallback.

## Scope and validation

Modeled hazard → affected location → fictional incident → reviewed priority → simulated response. This is an interactive proof of concept, not validated forecasting or operational emergency infrastructure. Reports remain in the current tab. No practice action contacts real responders. Unknown locations require verified coordinates before simulated dispatch.

Optional remote AI is disabled without explicitly configured credentials; local planning remains available. The historical provider credential was removed from current source. Its owner should revoke it; history has not been rewritten.

The existing Agaahi intelligence system remains available through Risk Intel and Copilot. Pipeline documentation is in [pipeline/agahi/README.md](pipeline/agahi/README.md); provenance and limitations remain in [DATA_SOURCES.md](DATA_SOURCES.md) and the intelligence panels. Risk scores and resource/travel estimates require independent evaluation before operational use.

## Verification

The existing DISPLAY ▸ **Draw** control adds map annotations for review. Areas and routes follow the ground; use Clear to remove annotations.

Use `npm run build`, `npm test`, `npm run check:boundaries` and the focused browser scripts under `scripts/qa-*.mjs`. Run the development server first. Browser fixture checks isolate external providers and do not measure live tile availability or forecast accuracy.
