/**
 * A real image or video of your work. Put the file in src/assets/work/ (a sub-folder per case is tidy)
 * and write its path relative to that folder, e.g. 'banking-contact/cover.png'.
 */
export interface MediaItem {
  src: string;
  /** Describe what the image shows, for screen readers and search engines. */
  alt: string;
  /** Optional still image shown before a video loads. */
  poster?: string;
  caption?: string;
  /** Cover only: background colour of the composition, so the card around it is seamless. */
  bg?: string;
  /** Cover only: the image is a finished composition, shown edge to edge in the card. Use {lang} in src for per-language files. */
  bleed?: boolean;
  /** Wide strips of screens: on phones the image keeps a readable size and scrolls sideways. */
  scroll?: boolean;
}

export type MetaKey = 'workflow' | 'role' | 'client' | 'year' | 'duration' | 'team' | 'platform' | 'status';

export interface Section {
  /** Section title. */
  h: string;
  /** Small label above the title (e.g. "Approach"). */
  k?: string;
  p?: string[];
  list?: string[];
  /** Cards in a grid: title + text. */
  cards?: { t: string; d: string }[];
  /** Numbered steps. */
  steps?: { t: string; d: string }[];
  /** Large figures. */
  stats?: { v: string; l: string }[];
  /** Name of a visual in components/Visual.astro. */
  visual?: string;
  /** Caption under the visual. */
  cap?: string;
  /** Real images or videos for this section. When present they replace the recreated visual. */
  media?: MediaItem[];
  /** The job to be done, shown as a highlighted block. */
  quote?: string;
  /** The KPI this section moves, shown as a short line. */
  kpi?: string;
  /** A simple table: header labels and rows of cells. */
  table?: { head: string[]; rows: string[][] };
}

export interface CaseText {
  /** Short name for the work grid. */
  short: string;
  /** Category shown next to the short name. */
  cat: string;
  /** One-line outcome under the card on the home page. */
  hook?: string;
  title: string;
  subtitle: string;
  card: string;
  tags: string[];
  meta: [MetaKey, string][];
  summary?: { problem: string; role: string; decision: string; result: string };
  metrics?: { v: string; l: string }[];
  /** Small note under the cover, e.g. when the interface has been recreated. */
  coverNote?: string;
  sections: Section[];
  reflection?: string;
}

export interface CaseStudy {
  slug: string;
  order: number;
  group: 'featured' | 'more' | 'play';
  /** Recreated visual used on cards and in the case header (until a real image is added). */
  cover: string;
  /** Real cover image or video. When present it replaces `cover` on the card and in the case header. */
  coverMedia?: MediaItem;
  /** Image for link previews (LinkedIn, Slack…), 1200×630. Defaults to the site image. */
  ogImage?: string;
  anonymized: boolean;
  en: CaseText;
  es: CaseText;
}
