/**
 * 문법: N5 grammar in chapters. Japanese anywhere in the text carries its furigana as `漢字[かんじ]`, so every
 * kanji shows its reading above it; `parseRuby` splits such text for display.
 */
import { CH1 } from '../data/grammar/ch1';
import { CH2 } from '../data/grammar/ch2';
import { CH3 } from '../data/grammar/ch3';
import { CH4 } from '../data/grammar/ch4';
import { CH5 } from '../data/grammar/ch5';
import { CH6 } from '../data/grammar/ch6';
import { CH7 } from '../data/grammar/ch7';
import { CH8 } from '../data/grammar/ch8';

export interface GrammarExample {
  /** The sentence, with furigana. */
  ja: string;
  ko: string;
  /** 독해: the sentence piece by piece, each piece with what it means. */
  words: [ja: string, ko: string][];
  /** 독해 설명: how the sentence is put together and read. */
  read: string;
}

export interface GrammarForm {
  label: string;
  ja: string;
  ko: string;
}

export interface GrammarPoint {
  id: string;
  /** The pattern itself, e.g. AはBです. */
  title: string;
  /** What it means, in a few words of Korean. */
  meaning: string;
  /** 문법 설명, one paragraph per entry. */
  explain: string[];
  /** 만드는 법: a table of the forms, where the point has them. */
  forms?: GrammarForm[];
  /** 주의할 점. */
  tips?: string[];
  examples: GrammarExample[];
}

export interface GrammarChapter {
  id: string;
  title: string;
  summary: string;
  points: GrammarPoint[];
}

export const GRAMMAR: GrammarChapter[] = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];

export interface GrammarEntry {
  point: GrammarPoint;
  chapter: GrammarChapter;
  /** 1-based chapter number. */
  chapterNo: number;
  /** 1-based number of the point within its chapter. */
  no: number;
}

/** Every point in order, with where it sits. */
export const GRAMMAR_POINTS: GrammarEntry[] = GRAMMAR.flatMap((chapter, c) =>
  chapter.points.map((point, p) => ({ point, chapter, chapterNo: c + 1, no: p + 1 })),
);

export function findGrammar(id: string | undefined): { entry: GrammarEntry; prev?: GrammarEntry; next?: GrammarEntry } | null {
  const i = GRAMMAR_POINTS.findIndex((e) => e.point.id === id);
  if (i < 0) return null;
  return { entry: GRAMMAR_POINTS[i], prev: GRAMMAR_POINTS[i - 1], next: GRAMMAR_POINTS[i + 1] };
}

const KANJI = '\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff々〆ヶ';
const RUBY = new RegExp(`([${KANJI}]+)\\[([^\\]]+)\\]`, 'g');
/** A kanji with no reading after it. */
export const BARE_KANJI = new RegExp(`[${KANJI}]`);

export interface RubyPart {
  text: string;
  reading?: string;
}

/** `私[わたし]は学生[がくせい]です` → 私(わたし) は 学生(がくせい) です. */
export function parseRuby(text: string): RubyPart[] {
  const parts: RubyPart[] = [];
  let last = 0;
  for (const m of text.matchAll(RUBY)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], reading: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** The text as written, without the readings: what the voice reads aloud. */
export function plainText(text: string): string {
  return text.replace(RUBY, '$1');
}

/** The text with the readings left out, checked for kanji that have none. */
export function withoutRuby(text: string): string {
  return text.replace(RUBY, '');
}
