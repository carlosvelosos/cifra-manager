import { dedupeCreatePageRequests } from "./domain";
import type { CreationResult, CreatePageRequest, Log, NavigationGenerator, PageRepository } from "./contracts";

export interface CreatePagesDependencies {
  repository: Pick<PageRepository, "createPage">;
  navigation: NavigationGenerator;
}

export interface CreatePagesOutcome {
  results: CreationResult[];
  duplicatesRemoved: number;
  navigationDataStatus: "written" | "unchanged" | "skipped" | "failed";
  navigationDataMutated: boolean;
  dataRegenError?: string;
}

export async function createPages(
  pages: CreatePageRequest[],
  dependencies: CreatePagesDependencies,
  log: Log = () => undefined,
): Promise<CreatePagesOutcome> {
  const { dedupedPages, duplicatesRemoved } = dedupeCreatePageRequests(pages);
  const results: CreationResult[] = [];
  let mutations = 0;
  for (let index = 0; index < dedupedPages.length; index += 1) {
    const page = dedupedPages[index];
    log(`CREATE ${index + 1}/${dedupedPages.length}: ${page.artist} - ${page.song}`);
    const result = await dependencies.repository.createPage(page, (message) => log(`STEP ${index + 1}/${dedupedPages.length}: ${message}`));
    results.push(result);
    if (result.success && (result.status === "created" || result.status === "updated" || result.artistDirectoryCreated || result.artistPageCreated)) mutations += 1;
    log(`RESULT ${index + 1}/${dedupedPages.length}: success=${result.success}${result.status ? ` status=${result.status}` : ""}${result.error ? ` error=${result.error}` : ""}`, result);
  }
  if (!mutations) {
    log("REGEN: skipped because no page mutation succeeded in this request");
    return { results, duplicatesRemoved, navigationDataStatus: "skipped", navigationDataMutated: false };
  }
  try {
    const regeneration = await dependencies.navigation.regenerate();
    return { results, duplicatesRemoved, navigationDataStatus: regeneration.status, navigationDataMutated: regeneration.status === "written" };
  } catch (error) {
    const dataRegenError = error instanceof Error ? error.message : "Unknown regeneration failure";
    log(`REGEN: failed error=${dataRegenError}`);
    return { results, duplicatesRemoved, navigationDataStatus: "failed", navigationDataMutated: false, dataRegenError };
  }
}
