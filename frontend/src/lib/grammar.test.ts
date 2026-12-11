import { describe, expect, it } from 'vitest';
import { BARE_KANJI, findGrammar, GRAMMAR, GRAMMAR_POINTS, parseRuby, plainText, withoutRuby, type GrammarPoint } from './grammar';

/** Every piece of text a point shows. */
function texts(p: GrammarPoint): string[] {
  return [
    p.title,
    p.meaning,
    ...p.explain,
    ...(p.forms ?? []).flatMap((f) => [f.label, f.ja, f.ko]),
    ...(p.tips ?? []),
    ...p.examples.flatMap((e) => [e.ja, e.ko, e.read, ...e.words.flat()]),
  ];
}

describe('parseRuby', () => {
  it('splits kanji with their readings from the kana around them', () => {
    expect(parseRuby('私[わたし]は学生[がくせい]です。')).toEqual([
      { text: '私', reading: 'わたし' },
      { text: 'は' },
      { text: '学生', reading: 'がくせい' },
      { text: 'です。' },
    ]);
    expect(parseRuby('食[た]べる')).toEqual([{ text: '食', reading: 'た' }, { text: 'べる' }]);
    expect(parseRuby('ありがとう')).toEqual([{ text: 'ありがとう' }]);
  });

  it('leaves the readings out of what is read aloud', () => {
    expect(plainText('毎朝[まいあさ]パンを食[た]べます。')).toBe('毎朝パンを食べます。');
  });
});

describe('문법', () => {
  it('has unique ids and every point filled in', () => {
    const ids = GRAMMAR_POINTS.map((e) => e.point.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(GRAMMAR.map((c) => c.id)).size).toBe(GRAMMAR.length);
    for (const { point } of GRAMMAR_POINTS) {
      expect(point.explain.length, point.id).toBeGreaterThan(0);
      expect(point.examples.length, point.id).toBeGreaterThanOrEqual(2);
      for (const e of point.examples) {
        expect(e.words.length, e.ja).toBeGreaterThan(0);
        expect(e.read, e.ja).not.toBe('');
      }
    }
  });

  it('gives every kanji a reading, written in kana', () => {
    const wrong = GRAMMAR_POINTS.flatMap(({ point }) =>
      texts(point)
        .filter((t) => BARE_KANJI.test(withoutRuby(t)) || parseRuby(t).some((p) => p.reading && !/^[ぁ-ゖァ-ヺー]+$/.test(p.reading)))
        .map((t) => `${point.id}: ${t}`),
    );
    expect(wrong).toEqual([]);
  });

  it('finds a point with the ones before and after it', () => {
    const first = findGrammar(GRAMMAR_POINTS[0].point.id)!;
    expect(first.prev).toBeUndefined();
    expect(first.next?.point.id).toBe(GRAMMAR_POINTS[1].point.id);
    expect(first.entry.chapterNo).toBe(1);
    expect(first.entry.no).toBe(1);
    expect(findGrammar(GRAMMAR_POINTS.at(-1)!.point.id)!.next).toBeUndefined();
    expect(findGrammar('nope')).toBeNull();
  });
});
