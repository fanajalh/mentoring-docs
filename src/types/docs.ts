export type TrackId = "laravel" | "wordpress" | "figma" | "web-absen";

export type CodeLanguage = "php" | "blade" | "bash" | "env" | "sql" | "text";

export type ContentBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
    }
  | {
      type: "code";
      language: CodeLanguage;
      filename?: string;
      code: string;
      versionedCode?: Record<string, string>;
      highlightLines?: number[];
    }
  | {
      type: "callout";
      variant: "tip" | "note" | "warning";
      title: string;
      text: string;
    }
  | {
      type: "list";
      ordered?: boolean;
      items: string[];
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    }
  | {
      type: "mvc-diagram";
    }
  | {
      type: "checklist";
      storageKey: string;
      title: string;
      description?: string;
      items: {
        id: string;
        label: string;
        badge?: string;
      }[];
    }
  | {
      type: "links";
      items: {
        title: string;
        url: string;
        description: string;
        tag?: string;
      }[];
    }
  | {
      type: "downloads";
      items: {
        title: string;
        filename: string;
        version: string;
        size: string;
        source: string;
        url: string;
        note: string;
      }[];
    }
  | {
      type: "credits";
      label: string;
      authors: {
        name: string;
        role?: string;
      }[];
    }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    };

export interface DocPage {
  slug: string;
  track: TrackId;
  title: string;
  section: string;
  summary: string;
  blocks: ContentBlock[];
}

export interface NavCategory {
  id: string;
  track: TrackId;
  title: string;
  defaultOpen?: boolean;
  items: {
    slug: string;
    title: string;
  }[];
}

export interface TrackMeta {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  firstSlug: string;
  stackLabel: string;
  versionLabel: string;
  accentHex: string;
  comingSoon?: boolean;
  highlights: string[];
}
