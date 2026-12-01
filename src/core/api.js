/**
 * api.js — ЕДИНАЯ ТОЧКА ВХОДА В РАСЧЁТ, БЕЗ VUE И БЕЗ ПЕРЕВОДОВ.
 *
 * ⚠️⚠️ ЗАЧЕМ ЭТОТ ФАЙЛ СУЩЕСТВУЕТ. Тот же расчёт нужен ДВУМ потребителям:
 * этому калькулятору на сайте и онлайн-заявлению НСЖ (Java/Jmix), которое
 * исполняет ЭТОТ ЖЕ код через GraalJS. Раньше в заявлении жил РУЧНОЙ ПОРТ
 * расчёта на Java, и правку тарифов приходилось вносить в двух местах — с
 * риском забыть одно из них. Теперь исходник расчёта РОВНО ОДИН — этот
 * репозиторий (решение пользователя, 2026-09-03: «тот что в git является
 * эталоном»).
 *
 * ⚠️ ПОЭТОМУ ЗДЕСЬ НЕЛЬЗЯ: импортировать vue, обращаться к window/document,
 * звать переводы (useI18n) и что-либо форматировать для показа. Всё это
 * есть только у потребителя. Нарушишь — заявление перестанет собираться,
 * причём молча: GraalJS упадёт лишь в момент расчёта.
 * Сторож — tools/check-core-purity.mjs, он же гоняется в `npm run test:core`.
 *
 * ⚠️ ОШИБКИ ОТДАЮТСЯ КОДАМИ, А НЕ ТЕКСТОМ: `{ code: 'minAge', params: {...} }`.
 * Код — это путь в словаре без префикса `errors.`; потребитель переводит его
 * сам. Так один и тот же расчёт говорит и по-русски, и по-казахски, и
 * по-java-вски.
 *
 * Логика ниже ПЕРЕНЕСЕНА ИЗ useInsuranceCalc.js БЕЗ ИЗМЕНЕНИЙ по существу —
 * заменены только вызовы переводов на коды. Совпадение чисел «до/после»
 * проверено на сетке из 600 случаев — снимается tools/calc-grid.mjs.
 */

import { ActuarialEngine } from './actuarial.js';
import { PolicyCalculator, setReferenceDate } from './calculator.js';
import { RidersCalculator } from './riders.js';
import { calculateIndexationSchedule } from './indexation.js';
import { PRODUCT_CONFIG } from '../config/product.js';

// Группы рейдеров (radio в UI):
//   group1: один из { accidental_death, traffic_death }
//   group2: один из { premium_waiver, disability_any_lumpsum, disability_accident_lumpsum }
//   group3: набор чекбоксов с фикс. суммой
export const GROUP1 = ['accidental_death', 'traffic_death'];
export const GROUP2 = ['premium_waiver', 'disability_any_lumpsum', 'disability_accident_lumpsum'];
export const GROUP3 = ['trauma', 'trauma_extra', 'temporary_disability', 'hospitalization', 'critical_illness'];

export const ALLOWED_RIDERS = [...GROUP1, ...GROUP2, ...GROUP3];

const SA_LINKED_KEYS = [
  'accidental_death', 'traffic_death',
  'disability_any_lumpsum', 'disability_accident_lumpsum',
];

const FIXED_SUM_KEYS = [
  'trauma', 'trauma_extra', 'temporary_disability', 'hospitalization', 'critical_illness',
];

let _engine = null;
let _calculator = null;
let _ridersCalc = null;

function getEngine() {
  if (!_engine) {
    _engine = new ActuarialEngine(PRODUCT_CONFIG);
    _calculator = new PolicyCalculator(_engine, PRODUCT_CONFIG);
    _ridersCalc = new RidersCalculator(_engine, PRODUCT_CONFIG);
  }
  return { engine: _engine, calculator: _calculator, ridersCalc: _ridersCalc };
}

/** Настройки продукта — потребителю они нужны для подписей и границ полей. */
export function getProductConfig() {
  return PRODUCT_CONFIG;
}

/**
 * Проверка входных данных ДО расчёта.
 * @returns {Array<{code: string, params?: object}>} пустой массив — всё в порядке
 */
export function validate(inputs) {
  return withReferenceDate(inputs, () => validateInner(inputs));
}

/**
 * ⚠️ Дата расчёта («сегодня») ставится на время ОДНОГО вызова и снимается
 * в finally. По умолчанию inputs.today нет — тогда берётся текущий день,
 * ровно как было. Дату передаёт заявление НСЖ, чтобы его тесты не зависели
 * от дня прогона.
 */
function withReferenceDate(inputs, fn) {
  if (!inputs || !inputs.today) return fn();
  setReferenceDate(inputs.today);
  try {
    return fn();
  } finally {
    setReferenceDate(null);
  }
}

function validateInner(inputs) {
  const errors = [];
  const {
    dob,
    gender,
    term,
    frequency,
    mode,
    sumAssured,
    premium,
    enableAnnuity,
    annuityFrequency,
    annuityTerm,
    guaranteedPeriod,
  } = inputs;
  const {
    minTerm, maxTerm, maxExitAge, minAge, minPremium,
    maxAnnuityTerm, maxAnnuityEndAge,
  } = PRODUCT_CONFIG;

  // Возраст нужен и проверке срока, и проверке аннуитета ниже.
  const age = dob ? PolicyCalculator.calculateAge(dob) : null;

  if (!dob) {
    errors.push({ code: 'dobRequired' });
  } else {
    if (age < 0) {
      errors.push({ code: 'dobInvalid' });
    } else if (age < minAge) {
      errors.push({ code: 'minAge', params: { age, min: minAge } });
    } else if (age + minTerm > maxExitAge) {
      errors.push({ code: 'ageTooHigh', params: { age, maxAge: maxExitAge - minTerm, max: maxExitAge } });
    }
    const exitAge = age + (term || 0);
    if (term && exitAge > maxExitAge) {
      errors.push({ code: 'exitAgeExceeds', params: { exitAge, max: maxExitAge } });
    }
  }

  if (!gender || !['male', 'female'].includes(gender)) {
    errors.push({ code: 'genderRequired' });
  }

  if (!term || term < minTerm || term > maxTerm) {
    errors.push({ code: 'termRange', params: { min: minTerm, max: maxTerm } });
  }

  if (!frequency) {
    errors.push({ code: 'frequencyRequired' });
  }

  if (mode === 'sa_to_premium') {
    if (!sumAssured || sumAssured <= 0) {
      errors.push({ code: 'sumAssuredRequired' });
    }
  } else if (!premium || premium <= 0) {
    errors.push({ code: 'premiumRequired' });
  }

  // Минимальный взнос по периодичности — только в режиме premium_to_sa
  // ⚠️ frequency и min отдаются СЫРЫМИ: подпись периодичности и формат суммы
  //    у каждого потребителя свои.
  if (mode === 'premium_to_sa' && frequency && frequency !== 'single') {
    const min = minPremium?.[frequency] ?? 0;
    if (min > 0 && premium && premium < min) {
      errors.push({ code: 'minPremium', params: { frequency, min } });
    }
  }

  if (enableAnnuity) {
    if (!annuityFrequency) errors.push({ code: 'annuityFrequencyRequired' });
    if (!annuityTerm || annuityTerm <= 0) errors.push({ code: 'annuityTermRequired' });
    if (guaranteedPeriod === undefined || guaranteedPeriod === null || guaranteedPeriod < 0) {
      errors.push({ code: 'guaranteedPeriodRequired' });
    }
    if ((annuityTerm || 0) > 0 && guaranteedPeriod > annuityTerm) {
      errors.push({ code: 'guaranteedPeriodMax' });
    }
    // ⚠️ Ограничения Excel от 01.12.2026 (см. product.js):
    //   • срок выплат не больше 20 лет;
    //   • возраст на конец выплат (возраст + срок + срок выплат) не больше 70 —
    //     дальше Excel аннуитет не считает. Если возраст на конец срока
    //     страхования уже 70, аннуитет недоступен вовсе — отдельный код.
    if (maxAnnuityTerm && annuityTerm > maxAnnuityTerm) {
      errors.push({ code: 'annuityTermMax', params: { max: maxAnnuityTerm } });
    }
    if (maxAnnuityEndAge && age !== null && age >= 0 && term > 0 && annuityTerm > 0) {
      const exitAge = age + term;
      const endAge = exitAge + annuityTerm;
      if (exitAge >= maxAnnuityEndAge) {
        errors.push({ code: 'annuityNotAvailable', params: { exitAge, max: maxAnnuityEndAge } });
      } else if (endAge > maxAnnuityEndAge) {
        errors.push({
          code: 'annuityEndAgeExceeds',
          params: { endAge, max: maxAnnuityEndAge, maxTerm: maxAnnuityEndAge - exitAge },
        });
      }
    }
  }

  return errors;
}

/**
 * Полный расчёт полиса.
 * @returns {{ok: boolean, errors: Array<{code, params}>, result: object|null}}
 *          ok === false — считать нечего, смотри errors.
 */
export function calculate(inputs) {
  return withReferenceDate(inputs, () => calculateInner(inputs));
}

function calculateInner(inputs) {
  const errors = validateInner(inputs);
  if (errors.length > 0) {
    return { ok: false, errors, result: null };
  }

  const { calculator, ridersCalc } = getEngine();
  const {
    dob,
    gender,
    term,
    frequency,
    mode = 'sa_to_premium',
    sumAssured,
    premium,
    enableAnnuity = false,
    annuityFrequency = 'annual',
    annuityTerm = 0,
    guaranteedPeriod = 0,
    enableIndexation = false,
    indexRate = 6,        // в процентах: 6 == 6 % (ставка фиксированная, выбора в UI нет)
    riders: ridersSelection = {},
    kMult = 1.0,
    lAdd = 0.0,
  } = inputs;

  const allowedRidersSelection = Object.fromEntries(
    Object.entries(ridersSelection).filter(([key]) => ALLOWED_RIDERS.includes(key))
  );

  const effectiveAnnuityTerm = enableAnnuity ? annuityTerm : 0;
  const effectiveGuaranteedPeriod = enableAnnuity ? guaranteedPeriod : 0;

  const x = PolicyCalculator.calculateAge(dob);
  const t = frequency === 'single' ? 1 : term;

  // SA-linked допы (без waiver — он считается отдельно)
  const saLinkedKeys = SA_LINKED_KEYS
    .filter((k) => allowedRidersSelection[k]?.enabled);

  const fixedRiders = FIXED_SUM_KEYS
    .filter((k) => allowedRidersSelection[k]?.enabled)
    .map((k) => [k, allowedRidersSelection[k].sum ?? 0])
    .filter(([, s]) => s > 0);

  const hasWaiver = !!allowedRidersSelection.premium_waiver?.enabled;

  let baseResult = calculator.fullCalculation({
    dob,
    gender,
    term,
    frequency,
    mode,
    sumAssured,
    premium,
    annuityFrequency,
    annuityTerm: effectiveAnnuityTerm,
    guaranteedPeriod: effectiveGuaranteedPeriod,
    saLinkedKeys,
    fixedRiders,
    hasWaiver,
    kMult,
    lAdd,
  }, ridersCalc);

  let finalResult = baseResult;
  if (mode === 'premium_to_sa' && (saLinkedKeys.length > 0 || fixedRiders.length > 0 || hasWaiver)) {
    finalResult = calculator.calculateSumAssuredWithRiders(
      dob, gender, term, frequency, premium,
      ridersCalc, saLinkedKeys, fixedRiders, hasWaiver, kMult, lAdd,
    );

    const reserves = calculator.calculateReserves(
      dob, gender, term, frequency, finalResult.sumAssured, kMult, lAdd,
    );
    const annuity = calculator.calculateAnnuity(
      x, term, finalResult.sumAssured,
      annuityFrequency, effectiveAnnuityTerm, effectiveGuaranteedPeriod,
      gender, frequency, term, kMult, lAdd,
    );

    finalResult = {
      ...finalResult,
      reserves,
      annuity,
      annuityPayment: annuity.annuityPayment,
    };
  }

  const finalRidersResult = ridersCalc.calculateAllRiders({
    x,
    n: term,
    t,
    gender,
    frequency,
    sumAssured: finalResult.sumAssured,
    BPMain: finalResult.BP_rate,
    ridersSelection: allowedRidersSelection,
    kMult,
    lAdd,
  });

  const totalRiderPremium = ALLOWED_RIDERS.reduce((sum, key) => {
    const rider = finalRidersResult.riders[key];
    return sum + (rider?.riderPremium ?? 0);
  }, 0);

  const totalPremium = finalResult.grossPremium + totalRiderPremium;
  const maturityAmount = finalResult.sumAssured;

  // ─── Пост-валидация результата ───────────────────────────────────────
  //   1. СС по доп. покрытию не должна превышать СС по основному.
  //   2. До 18 лет (то есть по 17 включительно) СС по основному ≤ 5 000 000 ₸.
  // При нарушении — расчёт не отображается.
  const finalSA = finalResult.sumAssured;
  const postErrs = [];

  const hasRiderOverSA = Object.values(allowedRidersSelection).some(
    (r) => r?.enabled && typeof r.sum === 'number' && r.sum > finalSA,
  );
  if (hasRiderOverSA) postErrs.push({ code: 'riderSumExceedsSA' });

  // ⚠️ ГРАНИЦА ВКЛЮЧАЮЩАЯ: предел действует ПО 17 ЛЕТ, с 18 его нет
  //    (уточнение пользователя, 2026-09-03; стояло 16 — и 17-летний
  //    проходил без ограничения).
  const CHILD_MIN_AGE = 7, CHILD_MAX_AGE = 17, CHILD_MAX_SA = 5_000_000;
  if (x >= CHILD_MIN_AGE && x <= CHILD_MAX_AGE && finalSA > CHILD_MAX_SA) {
    postErrs.push({
      code: 'childMaxSA',
      params: { age: x, min: CHILD_MIN_AGE, max: CHILD_MAX_AGE, sa: CHILD_MAX_SA },
    });
  }

  if (postErrs.length > 0) {
    return { ok: false, errors: postErrs, result: null };
  }

  // ── Индексация (опциональный блок) ────────────────────────────────────
  // Работает для всех периодичностей. Срок индексации = term - 1 (авто).
  // Считаем ПОЛНУЮ премию каждого года (основное + все включённые рейдеры).
  let indexationSchedule = [];
  if (enableIndexation && finalSA > 0 && indexRate > 0) {
    const { engine: e, ridersCalc: rc } = getEngine();
    indexationSchedule = calculateIndexationSchedule({
      dob, gender, term, frequency,
      initialSumAssured: finalSA,
      indexRate: indexRate / 100,
      engine: e,
      ridersSelection: allowedRidersSelection,
      ridersCalc: rc,
    });
  }

  return {
    ok: true,
    errors: [],
    result: {
      ...finalResult,
      riders: finalRidersResult.riders,
      totalRiderPremium,
      totalPremium,
      maturityAmount,
      annuityPayment: enableAnnuity ? finalResult.annuityPayment : 0,
      indexationSchedule,
      enableIndexation,
      indexRate,
      calcDate: new Date().toISOString().slice(0, 10),
    },
  };
}

/**
 * Обёртка для GraalJS и любого другого не-JS потребителя: на входе и на выходе
 * СТРОКА JSON, чтобы не таскать через границу языков живые объекты.
 * ⚠️ Именно её зовёт заявление НСЖ — не переименовывать и не менять форму
 * ответа без правки на стороне Java (SenimCalculator.java).
 */
export function calculateJson(inputsJson) {
  let parsed;
  try {
    parsed = JSON.parse(inputsJson);
  } catch (e) {
    return JSON.stringify({ ok: false, errors: [{ code: 'badInput', params: { message: String(e && e.message) } }], result: null });
  }
  try {
    return JSON.stringify(calculate(parsed));
  } catch (e) {
    return JSON.stringify({ ok: false, errors: [{ code: 'internal', params: { message: String(e && e.message) } }], result: null });
  }
}
