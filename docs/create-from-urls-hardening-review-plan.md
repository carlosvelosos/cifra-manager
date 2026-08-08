# Create From URLs Hardening Plan

## Objective

Reduce unnecessary Next.js development reloads and request noise caused by the create-from-URLs flow while preserving synchronization between:

- generated navigation data;
- sidebar menus;
- local search;
- artist pages;
- song routes; and
- deployed environments where the generated module is required.

The primary fix should minimize filesystem mutations. Changing the data-delivery architecture is out of scope unless the minimal fix cannot meet the acceptance criteria.

## Current Findings

1. The client performs one `POST /api/create-pages` request when the user confirms creation. The UI disables the button while the request is active.
2. The create API writes artist and song route files under `app/artists` and then invokes the generator once per POST.
3. `scripts/generate-artists-data.js` always includes the current timestamp in `lib/artists-data.ts` and always writes the file. Therefore, every regeneration changes the generated module even when the navigation payload is identical.
4. Existing song overwrites also call `writeFileSync` unconditionally. Rewriting identical route content can independently trigger a development reload.
5. Sidebar and floating search import `lib/artists-data.ts` directly. A real generated-module change can therefore invalidate broad client/server dependencies. This coupling is intentional for deployed availability and should not be removed as part of the first fix.
6. `/api/artists` also imports the generated module and currently advertises long-lived cache headers. Moving consumers to that endpoint without cache invalidation would make newly created songs stale, so that migration is not a safe immediate fix.
7. The reported repeated `GET /create-from-urls` messages must first be distinguished from repeated `POST /api/create-pages` calls. The former may be page refresh/HMR activity rather than repeated writes.

## Files To Review

Read these in order:

1. `app/create-from-urls/page.tsx`
   - Confirm the create action, button-disable behavior, and number of client requests.
2. `app/api/create-pages/route.ts`
   - Trace directory creation, artist-page creation, song-page writes, mutation results, and regeneration timing.
3. `scripts/generate-artists-data.js`
   - Confirm timestamp churn, output construction, and unconditional generation writes.
4. `lib/artists-data.ts`
   - Confirm the generated artifact and its current header/output format.
5. `components/ui/sidebar.tsx`
   - Confirm direct generated-data consumption.
6. `components/floating-search.tsx`
   - Confirm direct generated-data consumption in the client bundle.
7. `app/api/artists/route.ts`
   - Review cache headers before considering any consumer migration.
8. `app/api/songs/[artist]/route.ts` and `app/api/songs/global/route.ts`
   - Confirm generated-data dependencies and cache behavior.
9. `scripts/test-song-pages-integrity.js`
   - Reuse the existing route/data consistency check and extend it where useful.

## Phase 0: Establish the Actual Failure Mode

Before changing code:

1. Run the development server and capture request logs during one create operation.
2. Record method and path separately for:
   - `POST /api/create-pages`;
   - `GET /create-from-urls`;
   - requests to artist/song APIs; and
   - any Fast Refresh or asset requests.
3. Confirm whether the create request occurs once and whether the repeated GETs begin only after source files are written.
4. Record which files have changed and their modification times before and after:
   - a genuinely new song;
   - an overwrite with different content; and
   - an overwrite with identical content.

Expected result: identify whether the dominant noise comes from timestamp-only generated-file writes, identical route-file writes, or necessary route changes.

## Phase 1: Make Generated Data Writes Idempotent

### 1. Remove volatile output

Remove the `Generated on` timestamp from the generated header. The generated artifact should be determined solely by the filesystem-derived navigation payload and stable source text.

### 2. Write only when content changes

In `scripts/generate-artists-data.js`:

1. Build the complete output string in memory.
2. Read the existing output if it exists.
3. Compare the existing content with the new content.
4. Write only when the contents differ.
5. Report whether the file was written or unchanged.

Use an explicit UTF-8 encoding for both read and write operations. Preserve the current output shape so the integrity script and consumers remain compatible.

### 3. Preserve one generation attempt per meaningful request

The API may retain one regeneration decision point per POST, but it should not regenerate after a request in which no page mutation succeeded. The response should distinguish:

- pages created or changed;
- pages that failed;
- navigation data written; and
- navigation data already current.

An unchanged generator result is a successful synchronization outcome, not a regeneration failure.

## Phase 2: Make Route Writes Idempotent

Update `createSongPage` so it:

1. constructs the complete page content first;
2. reads the existing `page.tsx` when overwriting;
3. compares existing and new content; and
4. skips `writeFileSync` when they are identical.

The result/logging should distinguish `created`, `updated`, and `unchanged`. Do not suppress writes when content genuinely changes. Keep the existing behavior that refuses an existing song unless overwrite is enabled.

Artist page creation is already guarded by an existence check, but its result should be included in mutation accounting where relevant.

## Phase 3: Make Regeneration Mutation-Aware

Track whether the request caused a meaningful filesystem mutation:

- artist directory created;
- artist page created;
- song page created; or
- song page content changed.

Then:

1. regenerate navigation data only if at least one requested operation succeeded and could affect the artist/song index;
2. allow the generator to report `unchanged` when route changes do not alter the derived payload;
3. still return successful page results if navigation data was already current; and
4. avoid reporting `dataRegenerated: false` merely because no generated file write was necessary.

If all requested operations fail or are rejected because the song already exists without overwrite, skip generation and report that no navigation mutation was required.

## Phase 4: Preserve Consumer Synchronization

Do not migrate sidebar or floating search to `/api/artists` in this fix. That endpoint currently uses the same generated module and long-lived cache headers, so it does not provide immediate freshness by itself.

After the idempotent write changes, verify that:

1. a newly created route appears in the generated data after successful creation;
2. sidebar and floating search see the new data after the normal refresh/navigation boundary;
3. artist pages continue to obtain current song lists through their existing endpoint; and
4. deployed builds still contain `lib/artists-data.ts`.

Consider a separate follow-up for runtime data delivery only if there is a product requirement to update already-mounted consumers without a refresh. That follow-up must specify cache invalidation, refresh timing, loading/error states, and production behavior before implementation.

## Testing Strategy

Add focused tests or a testable helper around content generation and write decisions:

1. Same filesystem payload produces identical generated output.
2. Running generation twice does not change `lib/artists-data.ts` modification time on the second run.
3. A new artist/song changes the generated output and writes it once.
4. Overwriting a song with identical content does not rewrite `page.tsx`.
5. Overwriting a song with changed content rewrites `page.tsx`.
6. A failed or no-op create request does not regenerate navigation data.
7. Existing `npm run test:song-pages-integrity` continues to pass.
8. Build/type checks pass after the changes.

Prefer extracting pure functions for output comparison and mutation classification so these cases do not require repeatedly mutating the real application tree.

## Manual Verification

Run the dev server and verify each scenario:

1. Create one new song.
   - One create POST.
   - One necessary route mutation.
   - One generator pass.
   - Generated data contains the new route.
2. Submit an identical overwrite.
   - No identical route-file rewrite.
   - No generated-file rewrite.
   - No unnecessary broad reload.
3. Submit a changed overwrite.
   - Route file changes once.
   - Generated data remains unchanged if its derived navigation entry is unchanged.
4. Submit only existing songs without overwrite.
   - No route or generated-data writes.
   - No generator invocation is required.
5. Confirm menu, search, artist navigation, and direct song navigation remain functional.

## Acceptance Criteria

1. A single user confirmation results in at most one `POST /api/create-pages` request.
2. The generator output has no volatile timestamp.
3. `lib/artists-data.ts` is not rewritten when its content is unchanged.
4. Identical song-page content is not rewritten during overwrite.
5. Generation is skipped when no page mutation succeeds.
6. A new song is present in navigation data after successful creation.
7. Existing menu, search, artist-page, and song-route behavior remains correct.
8. The integrity check and build/type validation pass.
9. Dev logs show materially less reload noise for no-op and identical-overwrite requests.
10. No API-cache migration is required to satisfy these criteria.

## Implementation Order

1. Instrument and classify the request/reload behavior.
2. Remove generator timestamp churn.
3. Implement generator write-if-changed behavior.
4. Implement song route write-if-changed behavior.
5. Add mutation-aware regeneration and response status distinctions.
6. Add focused tests and run the integrity check/build.
7. Perform manual dev-server verification.
8. Evaluate any separate runtime consumer migration only after this plan meets the acceptance criteria.

## Risks And Safeguards

- **Stale generated data:** always regenerate after a successful new/changed route mutation; treat unchanged output as success.
- **False no-op detection:** compare the exact final file content, including line endings and encoding.
- **Partial batch failure:** regenerate from the filesystem after any successful mutation, even if other pages fail.
- **Concurrent requests:** if concurrent create requests are possible, serialize the write/regeneration section or add a filesystem/application lock before relying on snapshot consistency.
- **Production behavior:** retain the generated module and integrity check; this plan does not replace filesystem-generated data with a runtime-only API.
