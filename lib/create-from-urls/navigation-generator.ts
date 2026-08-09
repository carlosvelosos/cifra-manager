import { createRequire } from "node:module";
import type { NavigationGenerator } from "./contracts";

const require = createRequire(import.meta.url);

export function createArtistsDataGenerator(): NavigationGenerator {
  return {
    async regenerate() {
      const { generateArtistsData } = require("../../scripts/generate-artists-data");
      const result = await generateArtistsData() as { status: "written" | "unchanged" };
      return { status: result.status };
    },
  };
}
