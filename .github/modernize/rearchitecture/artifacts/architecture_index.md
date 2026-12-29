# Architecture Index

## Implementation Guide

**This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.**

### Global artifacts
- `unit_graph.yaml`
  - who reads: all implementation workers
  - use for: unit boundaries, entry points, exported signatures, dynamic entry points, dependencies, shared references
  - how to consume: find the assigned unit by name and follow the source anchors and shared_refs; source anchors are evidence, not rewrite targets
- `wire_contracts.yaml`
  - who reads: workers touching authentication or navigation
  - use for: SDK and route contracts plus semantic warnings
  - how to consume: filter rows where unit equals the assigned unit
- `shared_modules.yaml`
  - who reads: all implementation workers
  - use for: cross-unit shared code and migration strategies
  - how to consume: filter rows where used_by_units includes the assigned unit; no shared modules are currently recorded
- `cross_unit_state.yaml`
  - who reads: all implementation workers
  - use for: implicit state flows between units
  - how to consume: filter flows where writer.unit or reader.unit equals the assigned unit; no flows are currently recorded
- `project-structure.md`
  - who reads: implementation and planning workers
  - use for: project shape, functional areas, layers, and entry points
- `tech-stack.md`
  - who reads: implementation and planning workers
  - use for: existing framework, dependency, runtime, and compiler facts

### Unit: home-page
- external trigger: page at GET /
- must read:
  - `units/home-page/behavior.yaml` — use for navigation side effects, visible modal branches, and transaction/concurrency state
  - `units/home-page/bindings.yaml` — use for Next.js route and Link navigation wiring
  - `units/home-page/unit_decomposition.yaml` — use for advisory split candidates only; do not treat commit:false as a target decision
- relevant global rows:
  - `wire_contracts.yaml` rows where unit is home-page
  - `shared_modules.yaml` rows where used_by_units includes home-page
  - `cross_unit_state.yaml` flows where writer.unit or reader.unit is home-page
- before DONE report: exact artifacts_read; implemented_must_preserve items; unresolved_or_deferred links/routes; verification build and route evidence

### Unit: login-page
- external trigger: page at GET /login
- must read:
  - `units/login-page/behavior.yaml` — use for auth side effects, success/error branches, and async behavior
  - `units/login-page/bindings.yaml` — use for Supabase browser wiring and required runtime configuration
  - `units/login-page/unit_decomposition.yaml` — use for advisory split candidates only; do not treat commit:false as a target decision
- relevant global rows:
  - `wire_contracts.yaml` rows where unit is login-page
  - `shared_modules.yaml` rows where used_by_units includes login-page
  - `cross_unit_state.yaml` flows where writer.unit or reader.unit is login-page
- before DONE report: exact artifacts_read; implemented_must_preserve items; unresolved_or_deferred Supabase/environment contracts; verification build and login-flow evidence
