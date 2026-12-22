import type { ChapterPage } from "@/types/notebook";
import { chaptersPart1 } from "./chapters-part1";
import { chaptersPart2 } from "./chapters-part2";

/**
 * All notebook chapters in logical learning order.
 * To add future handwritten pages (Chapter 9, 10, ...),
 * simply create `chapters-part3.ts` and spread it below!
 */
export const CHAPTERS: ChapterPage[] = [...chaptersPart1, ...chaptersPart2];
