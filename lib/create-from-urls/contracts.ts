export type ProcessedUrlStatus = "success" | "error" | "exists";

export interface ProcessedUrl {
  url: string;
  status: ProcessedUrlStatus;
  artist?: string;
  artistSlug?: string;
  song?: string;
  songSlug?: string;
  content?: string;
  error?: string;
  artistExists?: boolean;
  songExists?: boolean;
  artistPath?: string;
  songPath?: string;
  aliasResolved?: boolean;
  originalSlug?: string;
  suggestions?: string[];
}

export interface CreatePageRequest {
  artist: string;
  artistSlug: string;
  song: string;
  songSlug: string;
  content: string;
  url: string;
  overwrite?: boolean;
}

export interface CreationResult {
  artist: string;
  song: string;
  success: boolean;
  status?: "created" | "updated" | "unchanged";
  artistDirectoryCreated?: boolean;
  artistPageCreated?: boolean;
  error?: string;
}

export interface ProcessedTarget {
  resolvedSlug: string;
  aliasResolved: boolean;
  artistExists: boolean;
  songExists: boolean;
  suggestions: string[];
  artistPath?: string;
  songPath?: string;
}

export interface PageRepository {
  inspect(artistSlug: string, songSlug: string): ProcessedTarget;
  createPage(request: CreatePageRequest, log?: (message: string) => void): Promise<CreationResult>;
}

export interface NavigationGenerator {
  regenerate(): Promise<{ status: "written" | "unchanged" }>;
}

export type Log = (message: string, details?: unknown) => void;
