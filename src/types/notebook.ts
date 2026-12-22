export type FontMode = "notebook" | "clean" | "hand";

export type NodeColor =
  | "yellow"
  | "blue"
  | "green"
  | "rose"
  | "purple"
  | "orange"
  | "slate";

export type NodeShape = "box" | "pill" | "ellipse" | "diamond";

export interface MindMapNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // center X in viewBox (0..820)
  y: number; // center Y in viewBox (0..height)
  w: number;
  h: number;
  shape?: NodeShape;
  color: NodeColor;
  isLtr?: boolean;
  details: string;
  extraTip?: string;
  yaml?: string;
}

export interface MindMapEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  bidirectional?: boolean;
  curveOffset?: number; // bends the edge gracefully
}

export interface MindMapData {
  title: string;
  subtitle: string;
  height: number;
  nodes: MindMapNode[];
  edges: MindMapEdge[];
}

export interface HandwrittenNoteItem {
  term: string;
  arabicNote: string;
  highlight?: "yellow" | "mint" | "rose" | "sky";
  subItems?: string[];
  tag?: string;
}

export interface DeepDiveItem {
  title: string;
  explanation: string;
  yamlSnippet?: string;
  warning?: string;
}

export interface StackExample {
  title: string;
  stackLabel: string;
  scenario: string;
  stepsSummary: string[];
  yaml: string;
}

export interface InterviewQuestion {
  question: string;
  level: "Junior" | "Mid" | "Senior / Trap";
  shortAnswer: string;
  keyPoints: string[];
}

export interface ChapterPage {
  id: string;
  pageNumber: number;
  sheetRef: string; // e.g. "ورقة 1 — وش"
  tabLabel: string;
  tabColor: string;
  tabTextColor: string;
  badge: string;
  title: string;
  subtitle: string;
  penHighlightQuote: string;
  /** 100% of the user's exact handwritten notes preserved here */
  myNotes: HandwrittenNoteItem[];
  stickyWarning?: {
    title: string;
    body: string;
  };
  /** Extra technical depth clearly separated */
  deepDives: DeepDiveItem[];
  /** Interactive Excalidraw-style SVG Mind Map */
  mindMap: MindMapData;
  /** Optional secondary visual SVG diagram */
  extraDiagram?: MindMapData;
  /** Real-world Frontend vs Backend comparison */
  frontendExample: StackExample;
  backendExample: StackExample;
  /** Interview questions & model answers */
  interviewQuestions: InterviewQuestion[];
}
