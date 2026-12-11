import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BackIcon } from '../components/Icons';
import { Ruby } from '../components/Ruby';
import { SpeakButton } from '../components/SpeakButton';
import { findGrammar, plainText, type GrammarEntry, type GrammarExample } from '../lib/grammar';

/** One grammar point: 문법 설명, 만드는 법, 주의할 점, then each example with its 독해. */
export default function GrammarPoint() {
  const found = findGrammar(useParams().id);
  const id = found?.entry.point.id;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!found) return <Navigate to="/grammar" replace />;

  const { entry, prev, next } = found;
  const { point, chapter, chapterNo, no } = entry;

  return (
    <div className="page page--narrow">
      <header className="page-header">
        <div>
          <Link to="/grammar" className="back-link">
            <BackIcon />
            문법
          </Link>
          <p className="muted small">
            {chapterNo}장 {chapter.title} · {chapterNo}-{no}
          </p>
          <h1 className="grammar-title">
            <Ruby text={point.title} />
          </h1>
          <p className="grammar-meaning">
            <Ruby text={point.meaning} />
          </p>
        </div>
      </header>

      <section className="grammar-section" aria-labelledby="grammar-explain">
        <h2 id="grammar-explain" className="section-title">
          문법 설명
        </h2>
        <div className="card grammar-prose">
          {point.explain.map((p, i) => (
            <p key={i}>
              <Ruby text={p} />
            </p>
          ))}
        </div>
      </section>

      {point.forms && (
        <section className="grammar-section" aria-labelledby="grammar-forms">
          <h2 id="grammar-forms" className="section-title">
            만드는 법
          </h2>
          <div className="card pattern-card">
            <table className="pattern-table grammar-forms">
              <tbody>
                {point.forms.map((f) => (
                  <tr key={f.label + f.ja}>
                    <th scope="row" className="muted small">
                      <Ruby text={f.label} />
                    </th>
                    <td>
                      <span lang="ja" className="grammar-form-ja">
                        <Ruby text={f.ja} />
                      </span>
                      <span className="muted small">{f.ko}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {point.tips && (
        <section className="grammar-section" aria-labelledby="grammar-tips">
          <h2 id="grammar-tips" className="section-title">
            주의할 점
          </h2>
          <ul className="card grammar-prose grammar-tips">
            {point.tips.map((t, i) => (
              <li key={i}>
                <Ruby text={t} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grammar-section" aria-labelledby="grammar-examples">
        <h2 id="grammar-examples" className="section-title">
          예문
        </h2>
        <ol className="grammar-examples">
          {point.examples.map((e, i) => (
            <Example key={e.ja} example={e} number={i + 1} />
          ))}
        </ol>
      </section>

      <nav className="grammar-pager" aria-label="이전·다음 문법">
        {prev ? <PagerLink entry={prev} label="이전" /> : <span />}
        {next ? <PagerLink entry={next} label="다음" /> : <span />}
      </nav>
    </div>
  );
}

function Example({ example, number }: { example: GrammarExample; number: number }) {
  return (
    <li className="card grammar-example">
      <div className="grammar-example-head">
        <span className="grammar-no">예문 {number}</span>
        <SpeakButton text={plainText(example.ja)} />
      </div>
      <p lang="ja" className="grammar-example-ja">
        <Ruby text={example.ja} />
      </p>
      <p className="grammar-example-ko">{example.ko}</p>

      <div className="grammar-reading">
        <h3 className="grammar-reading-title">독해</h3>
        <ul className="grammar-words">
          {example.words.map(([ja, ko], i) => (
            <li key={i} className="grammar-word">
              <span lang="ja" className="grammar-word-ja">
                <Ruby text={ja} />
              </span>
              <span className="grammar-word-ko">
                <Ruby text={ko} />
              </span>
            </li>
          ))}
        </ul>
        <p className="grammar-read">
          <Ruby text={example.read} />
        </p>
      </div>
    </li>
  );
}

function PagerLink({ entry, label }: { entry: GrammarEntry; label: string }) {
  return (
    <Link to={`/grammar/${entry.point.id}`} className={`card grammar-pager-link grammar-pager-link--${label === '이전' ? 'prev' : 'next'}`}>
      <span className="muted small">
        {label} · {entry.chapterNo}-{entry.no}
      </span>
      <span className="grammar-pager-title">
        <Ruby text={entry.point.title} />
      </span>
    </Link>
  );
}
