import { Fragment } from 'react';
import { parseRuby } from '../lib/grammar';

/** Text written as `漢字[かんじ]`, shown with each reading above its kanji. */
export function Ruby({ text }: { text: string }) {
  return (
    <>
      {parseRuby(text).map((part, i) =>
        part.reading ? (
          <ruby key={i}>
            {part.text}
            <rp>(</rp>
            <rt>{part.reading}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}
