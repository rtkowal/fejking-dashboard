import ProfileAvatar from '../common/ProfileAvatar';
import type { Review } from '../../types';

type Name = Review['names'][number];

const link = 'text-primary underline';
const SHOWN = 3;

function Claims({ claims }: { claims: Name['claims'] }) {
  return (
    <ul className="mt-2 space-y-2 list-disc pl-5 marker:text-slate-400">
      {claims.map((c) => (
        <li key={c.url + c.text} className="text-sm text-slate-700 leading-relaxed break-words">
          {c.text}{' '}
          <span className="text-slate-600">
            Sprostowanie:{' '}
            <a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>
              {c.by}
            </a>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Person({ person }: { person: Name }) {
  const { place, name, handle, claims } = person;
  const account = handle?.replace('@', '');
  const rest = claims.slice(SHOWN);
  return (
    <li className="bg-white rounded-lg border border-slate-200 p-4 sm:p-5 flex gap-4">
      <span className="text-2xl font-bold text-accent-dark tabular-nums w-8 shrink-0">{place}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <ProfileAvatar url={`https://unavatar.io/x/${account}`} handle={handle ?? name} size={44} />
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-900 text-pretty">{name}</h3>
            <p className="text-sm text-slate-500 break-words">
              {handle && (
                <>
                  <a href={`https://x.com/${account}`} target="_blank" rel="noopener noreferrer" className={link}>
                    {handle}
                  </a>
                  .{' '}
                </>
              )}
              Liczba sprostowań: {claims.length}.
            </p>
          </div>
        </div>
        <p className="text-sm font-semibold text-slate-900 mt-3">Fałszywe lub wprowadzające w błąd informacje:</p>
        <Claims claims={claims.slice(0, SHOWN)} />
        {rest.length > 0 && (
          <details className="mt-3">
            <summary className="text-sm font-medium text-primary cursor-pointer">Pokaż pozostałe ({rest.length})</summary>
            <Claims claims={rest} />
          </details>
        )}
      </div>
    </li>
  );
}

/** The most corrected names of the year, by number of corrections. */
export default function NamesTab({ review }: { review: Review }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-primary text-balance">{review.names_title}</h2>
      <p className="text-sm text-slate-700 mt-2 mb-4 leading-relaxed max-w-3xl">{review.names_intro}</p>
      <ol className="space-y-4 max-w-5xl">
        {review.names.map((p) => (
          <Person key={p.name} person={p} />
        ))}
      </ol>
      <div className="mt-10 max-w-3xl space-y-2 text-sm text-slate-700 leading-relaxed">
        <p>{review.names_limits}</p>
        <p>{review.names_note}</p>
      </div>
    </section>
  );
}
