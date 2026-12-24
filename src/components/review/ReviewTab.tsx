import ScoreBar from '../common/ScoreBar';
import type { Review, ReviewFake, ReviewShare } from '../../types';

const link = 'text-primary underline';

function Fake({ fake, place }: { fake: ReviewFake; place: number }) {
  return (
    <li className="bg-white rounded-lg border border-slate-200 p-4 sm:p-5 flex gap-4">
      <span className="text-2xl font-bold text-accent-dark tabular-nums w-8 shrink-0" aria-hidden="true">
        {place}
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-semibold text-slate-900 text-pretty">„{fake.title}”</h3>
        <p className="text-sm text-slate-500 mt-1">
          {fake.when}. Liczba źródeł: {fake.sources.length}.
        </p>
        <p className="text-sm text-slate-700 mt-3 leading-relaxed">{fake.story}</p>
        <p className="text-sm text-slate-900 mt-3 leading-relaxed">
          <strong className="font-semibold">Jak było naprawdę: </strong>
          {fake.truth}
        </p>
        <p className="text-sm text-slate-600 mt-3 leading-relaxed">
          Sprostowali:{' '}
          {fake.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ', '}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                {s.name}
              </a>
            </span>
          ))}
        </p>
      </div>
    </li>
  );
}

function Shares({ title, rows }: { title: string; rows: ReviewShare[] }) {
  const max = Math.max(...rows.map((r) => r.share));
  return (
    <section className="bg-white rounded-lg border border-slate-200 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-primary mb-3">{title}</h3>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label} className="text-sm text-slate-700">
            <div className="flex justify-between gap-4 mb-1">
              <span>{r.label}</span>
              <span className="tabular-nums font-medium">{r.share}%</span>
            </div>
            <ScoreBar value={(100 * r.share) / max} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ReviewTab({ review }: { review: Review }) {
  const { numbers } = review;
  return (
    <div className="space-y-10">
      <header>
        {review.draft && (
          <p className="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700 mb-3">
            Szkic roboczy, nie do publikacji
          </p>
        )}
        <h2 className="text-2xl font-bold text-primary">{review.title}</h2>
        <p className="text-sm text-slate-700 mt-2 leading-relaxed max-w-3xl">{review.intro}</p>
      </header>

      <section>
        <h2 className="text-xl font-bold text-primary">Czterdzieści fejków roku</h2>
        <p className="text-sm text-slate-600 mt-1 mb-4 leading-relaxed max-w-3xl">{review.rule}</p>
        <ol className="space-y-4 max-w-4xl">
          {review.fakes.map((f, i) => (
            <Fake key={f.title} fake={f} place={i + 1} />
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-bold text-primary">Rok w liczbach</h2>
        <p className="text-sm text-slate-700 mt-1 mb-4 leading-relaxed max-w-3xl">
          Przejrzeliśmy {numbers.posts.toLocaleString('pl-PL')} wpisów z {numbers.accounts} kont, które prostują fałszywe
          informacje. Znaleźliśmy w nich około trzech tysięcy różnych informacji, które były fałszywe lub wprowadzały w
          błąd. Ukrainy lub Ukraińców dotyczyło {numbers.ukraine}% z nich. Najwięcej prostowano w listopadzie, gdy doszło
          do zamachu w Krakowie.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Shares title="O czym były" rows={review.topics} />
          <Shares title="Na czym polegały" rows={review.methods} />
        </div>
      </section>

      <section className="max-w-3xl">
        <h2 className="text-xl font-bold text-primary">Jak powstało to zestawienie</h2>
        {review.how.map((p) => (
          <p key={p} className="text-sm text-slate-700 mt-2 leading-relaxed">
            {p}
          </p>
        ))}
      </section>
    </div>
  );
}
