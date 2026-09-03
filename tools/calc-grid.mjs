/**
 * Слепок расчёта на сетке случаев — для сверки «до/после» при любой правке
 * ядра или обвязки.
 *
 * ⚠️ ЗАЧЕМ: расчёт исполняют ДВА потребителя — этот сайт и онлайн-заявление
 * НСЖ через GraalJS. Любая правка в src/core обязана быть проверена на
 * неизменность чисел, иначе клиенту уедет другая страховая сумма.
 *
 * КАК ПОЛЬЗОВАТЬСЯ:
 *   node tools/calc-grid.mjs > /tmp/before.json     # ДО правки
 *   …правите…
 *   node tools/calc-grid.mjs > /tmp/after.json      # ПОСЛЕ
 *   diff /tmp/before.json /tmp/after.json           # обязано быть пусто
 *
 * ⚠️ Дата расчёта ЗАФИКСИРОВАНА (inputs.today), иначе возраст и все суммы
 * зависели бы от дня прогона и сравнение врало бы.
 */
import { calculate } from '../src/core/api.js';

const TODAY = '2026-07-09';
const DOBS = ['1995-01-15', '1994-03-02', '1986-04-10', '1970-06-30', '2012-05-05', '1960-01-01'];
const GENDERS = ['male', 'female'];
const TERMS = [3, 5, 10, 13, 20];
const FREQS = ['single', 'annual', 'semiannual', 'quarterly', 'monthly'];

const RIDER_SETS = [
  {},
  { accidental_death: { enabled: true } },
  { traffic_death: { enabled: true }, premium_waiver: { enabled: true } },
  { accidental_death: { enabled: true }, premium_waiver: { enabled: true },
    trauma: { enabled: true, sum: 1_000_000 }, critical_illness: { enabled: true, sum: 2_000_000 } },
  { disability_any_lumpsum: { enabled: true },
    hospitalization: { enabled: true, sum: 500_000 },
    temporary_disability: { enabled: true, sum: 300_000 } },
];

const out = [];
let i = 0;
for (const dob of DOBS)
  for (const gender of GENDERS)
    for (const term of TERMS)
      for (const frequency of FREQS)
        for (const mode of ['sa_to_premium', 'premium_to_sa']) {
          const riders = RIDER_SETS[i % RIDER_SETS.length];
          const enableAnnuity = i % 7 === 0;
          const enableIndexation = i % 5 === 0;
          i++;
          const r = calculate({
            today: TODAY, dob, gender, term, frequency, mode,
            sumAssured: mode === 'sa_to_premium' ? 5_000_000 : 0,
            premium: mode === 'premium_to_sa' ? (frequency === 'single' ? 3_000_000 : 60_000) : 0,
            enableAnnuity, annuityFrequency: 'annual', annuityTerm: enableAnnuity ? 10 : 0,
            guaranteedPeriod: enableAnnuity ? 5 : 0,
            enableIndexation, indexRate: 6, riders,
          });
          out.push({
            id: i,
            errors: r.errors.map((e) => e.code),
            res: r.result && {
              age: r.result.age,
              sumAssured: r.result.sumAssured,
              grossPremium: r.result.grossPremium,
              totalPremium: r.result.totalPremium,
              totalRiderPremium: r.result.totalRiderPremium,
              BP_rate: r.result.BP_rate,
              annuityPayment: r.result.annuityPayment,
              reserves: (r.result.reserves || []).map((x) => [x.year, x.reserve, x.surrender, x.reducedSA]),
              riders: Object.fromEntries(Object.entries(r.result.riders || {})
                .map(([k, v]) => [k, v && v.riderPremium])),
              ix: (r.result.indexationSchedule || []).map((x) => [x.year, x.premium, x.sumAssured]),
            },
          });
        }

console.log(JSON.stringify(out, null, 1));
