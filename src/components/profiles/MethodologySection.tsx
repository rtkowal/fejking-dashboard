import { SUB_SCORE_LABELS, SUB_SCORE_WEIGHTS } from '../../data/translations';

const box = 'bg-white rounded-lg border border-slate-200 p-4';
const heading = 'text-base font-semibold text-primary mb-3';
const text = 'text-sm text-slate-600 leading-relaxed mb-3 last:mb-0 max-w-3xl';

const POINTS: [string, string][] = [
  ['Prawda', '0'],
  ['Raczej prawda', '10'],
  ['Wprowadzające w błąd', '50'],
  ['Raczej fałsz', '75'],
  ['Fałsz', '100'],
];

const TECHNIQUES: [string, string][] = [
  ['Fałszywa dychotomia', 'przedstawianie sprawy tak, jakby były tylko dwa wyjścia'],
  ['Konfabulacja', 'podawanie wymyślonych danych lub zdarzeń jako prawdziwych'],
  ['Wyrwanie z kontekstu', 'prawdziwe zdjęcie, nagranie lub cytat użyte w mylący sposób'],
  ['Fałszywy autorytet', 'powoływanie się na kogoś, kto nie jest ekspertem albo tego nie powiedział'],
  ['Chochoł', 'spieranie się z czymś, czego druga strona nie twierdziła'],
];

export default function MethodologySection() {
  return (
    <div className="space-y-6 mt-8">
      <h2 className="text-lg font-bold text-primary">Metodologia FejKing</h2>

      <div className={box}>
        <h3 className={heading}>Jak działa FejKing</h3>
        <p className={text}>
          FejKing sprawdza, czy informacje podawane w polskich wpisach na platformie X są prawdziwe. Obecny ranking
          obejmuje wpisy z tygodnia poprzedzającego 6 października 2026 roku. Z każdego konta pobraliśmy najwyżej 60
          wpisów.
        </p>
        <p className={text}>
          Interesuje nas tylko to, co autor napisał sam, dlatego pomijamy retweety. Nie sprawdzamy też opinii, żartów
          ani satyry. Odczytujemy tekst z obrazków, a z każdego wpisu wybieramy najwyżej dwa najważniejsze twierdzenia
          o faktach.
        </p>
      </div>

      <div className={box}>
        <h3 className={heading}>Jak sprawdzamy twierdzenia</h3>
        <p className={text}>
          Model sztucznej inteligencji szuka w internecie źródeł, które potwierdzają dane twierdzenie albo mu przeczą.
          Za fałszywe lub wprowadzające w błąd uznajemy je tylko wtedy, gdy model wskaże konkretne źródło. Jeśli
          takiego źródła nie ma, twierdzenie oznaczamy jako niesprawdzalne i nie wliczamy go do oceny fałszywości.
          Tak samo postępujemy z rzeczami oczywistymi, których nie szukamy w internecie.
        </p>
        <p className={text}>
          Model może się pomylić, dlatego traktuj wynik jako wskazówkę, a nie ostateczny wyrok.
        </p>
      </div>

      <div className={box}>
        <h3 className={heading}>Jak liczymy wynik</h3>
        <p className={text}>
          Wynik ma od 0 do 100 punktów i składa się z czterech części. Im jest wyższy, tym więcej fałszywych lub
          wprowadzających w błąd informacji znaleźliśmy we wpisach konta. Konta, które mają mniej niż 3 przeanalizowane
          wpisy, nie trafiają do rankingu.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-xs font-medium text-slate-500 py-2 pr-4">Część</th>
                <th className="text-xs font-medium text-slate-500 py-2 pr-4">Waga</th>
                <th className="text-xs font-medium text-slate-500 py-2">Co mierzy</th>
              </tr>
            </thead>
            <tbody>
              {(Object.entries(SUB_SCORE_LABELS) as [string, string][]).map(([key, label]) => (
                <tr key={key} className="border-b border-slate-50">
                  <td className="text-sm font-medium text-slate-700 py-2 pr-4 align-top">{label}</td>
                  <td className="text-sm text-slate-600 py-2 pr-4 align-top tabular-nums">
                    {(SUB_SCORE_WEIGHTS[key] * 100).toFixed(0)}%
                  </td>
                  <td className="text-sm text-slate-500 py-2 align-top">
                    {componentDescription(key)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`${text} mt-4`}>Za każde sprawdzone twierdzenie konto dostaje punkty, które zależą od oceny:</p>
        <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5 mb-3">
          {POINTS.map(([label, points]) => (
            <li key={label}>
              {label}: {points}
            </li>
          ))}
        </ul>
        <p className={text}>
          Liczy się też siła dowodów. Jeśli są umiarkowane, liczymy około dwóch trzecich punktów, a jeśli słabe, około
          jednej trzeciej.
        </p>
      </div>

      <div className={box}>
        <h3 className={heading}>Jakich technik manipulacji szukamy</h3>
        <ul className="text-sm text-slate-600 space-y-1 list-disc pl-5">
          {TECHNIQUES.map(([name, description]) => (
            <li key={name}>
              <strong className="font-semibold">{name}</strong>: {description}.
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className={heading}>Kogo sprawdzamy</h3>
        <p className={text}>
          Obecny ranking powstał z wpisów 97 kont, które należą do polityków, partii, dziennikarzy, redakcji i
          influencerów. Trafiło do niego 53 z nich, bo tyle miało co najmniej 3 przeanalizowane wpisy. Obecność na tej
          liście nie oznacza, że konto publikuje nieprawdę.
        </p>
      </div>
    </div>
  );
}

function componentDescription(key: string): string {
  const desc: Record<string, string> = {
    falsehood: 'Średnia ocena sprawdzonych twierdzeń konta. Podnoszą ją głównie twierdzenia fałszywe i wprowadzające w błąd.',
    technique:
      'Ile różnych technik manipulacji znaleźliśmy i jak często się pojawiały. Liczymy tylko te z zakwestionowanych wpisów.',
    repeat:
      'Jaka część przeanalizowanych wpisów zawierała zakwestionowane twierdzenia. Maksimum osiąga konto, u którego były to co najmniej dwa wpisy na trzy.',
    reach:
      'Łączna liczba wyświetleń wszystkich przeanalizowanych wpisów konta, także tych, których nie zakwestionowaliśmy. Maksimum to 5 milionów wyświetleń lub więcej.',
  };
  return desc[key] || '';
}
