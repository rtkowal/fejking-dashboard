import type { Review } from '../../types';

const link = 'text-primary underline';

/** The most corrected names of the year, by number of corrections. */
export default function NamesTab({ review }: { review: Review }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-primary text-balance">{review.names_title}</h2>
      <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-3xl">{review.names_intro}</p>
      <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-3xl">{review.names_limits}</p>
      <p className="text-sm text-slate-600 mt-2 mb-4 leading-relaxed max-w-3xl">{review.names_note}</p>
      <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100 max-w-4xl">
        {review.names.map((p) => (
          <details key={p.name} className="px-4 sm:px-5">
            <summary className="py-3 text-sm cursor-pointer">
              <span className="inline-block w-8 font-bold text-accent-dark tabular-nums">{p.place}.</span>
              <span className="font-medium text-slate-900">{p.name}</span>
              {p.handle && <span className="text-slate-500"> {p.handle}</span>}
              <span className="text-slate-600">, liczba sprostowań: {p.claims.length}</span>
            </summary>
            <ul className="pb-4 space-y-2">
              {p.claims.map((c) => (
                <li key={c.url + c.text} className="text-sm text-slate-700 leading-relaxed break-words">
                  {c.text}{' '}
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {c.by}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
