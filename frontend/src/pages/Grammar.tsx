import { Link } from 'react-router-dom';
import { Ruby } from '../components/Ruby';
import { GRAMMAR, GRAMMAR_POINTS } from '../lib/grammar';

/** 문법: the table of contents, chapter by chapter. Each point opens on its own page. */
export default function Grammar() {
  return (
    <div className="page page--narrow">
      <header className="page-header">
        <div>
          <h1>문법</h1>
          <p className="muted small">
            N5 기초 문법 {GRAMMAR.length}장 · {GRAMMAR_POINTS.length}항목. 1장부터 차례로 읽으면 돼요.
          </p>
        </div>
      </header>

      {GRAMMAR.map((chapter, c) => (
        <section key={chapter.id} className="grammar-chapter" aria-labelledby={`grammar-${chapter.id}`}>
          <h2 id={`grammar-${chapter.id}`} className="section-title">
            {c + 1}. {chapter.title}
          </h2>
          <p className="muted small grammar-chapter-summary">
            <Ruby text={chapter.summary} />
          </p>
          <ol className="grammar-toc">
            {chapter.points.map((point, p) => (
              <li key={point.id}>
                <Link to={`/grammar/${point.id}`} className="card grammar-toc-row">
                  <span className="grammar-no">
                    {c + 1}-{p + 1}
                  </span>
                  <span className="grammar-toc-text">
                    <span lang="ja" className="grammar-toc-title">
                      <Ruby text={point.title} />
                    </span>
                    <span className="muted small">
                      <Ruby text={point.meaning} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
