/**
 * useInsuranceCalc — Vue 3 composable для расчёта полиса Saqtau Senim
 *
 * ⚠️⚠️ САМ РАСЧЁТ ЖИВЁТ НЕ ЗДЕСЬ, А В `../core/api.js` (2026-09-03).
 * Причина: тот же расчёт исполняет онлайн-заявление НСЖ (Java/Jmix) через
 * GraalJS, а туда нельзя тащить ни vue, ни словари переводов. Поэтому здесь
 * осталась ровно ОБВЯЗКА ДЛЯ ЭКРАНА: реактивные ссылки, состояние загрузки
 * и ПЕРЕВОД КОДОВ ОШИБОК в текст. Считать что-либо в этом файле НЕЛЬЗЯ —
 * заявление этого кода не увидит, и калькуляторы разъедутся ровно так, как
 * было до объединения.
 */

import { ref, computed } from 'vue';
import {
  calculate as coreCalculate,
  validate as coreValidate,
  GROUP1, GROUP2, GROUP3, ALLOWED_RIDERS,
} from '../core/api.js';
import { useI18n } from '../i18n/index.js';

export function formatMoney(value, currency = '') {
  if (value === null || value === undefined || isNaN(value)) return '—';
  const formatted = new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
  return currency ? `${formatted} ${currency}` : formatted;
}

/**
 * Код ошибки из ядра → текст на языке экрана.
 * ⚠️ Два кода несут ВЛОЖЕННЫЕ значения, которые ядро отдаёт сырыми: подпись
 *    периодичности переводится здесь, а суммы здесь же форматируются. Ядро
 *    про язык и формат не знает и знать не должно.
 */
function translateError(err, t) {
  const { code, params = {} } = err;
  if (code === 'minPremium') {
    return t('errors.minPremium', {
      frequency: t(`frequency.${params.frequency}`),
      min: formatMoney(params.min, '₸'),
    });
  }
  if (code === 'childMaxSA') {
    return t('errors.childMaxSA', { ...params, sa: formatMoney(params.sa, '₸') });
  }
  return t(`errors.${code}`, params);
}

export function validateInputs(inputs) {
  const { t } = useI18n();
  return coreValidate(inputs).map((e) => translateError(e, t));
}

export function useInsuranceCalc() {
  const result = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const errors = ref([]);

  const hasResult = computed(() => result.value !== null);
  const isValid = computed(() => errors.value.length === 0);

  function calculate(inputs) {
    const { t } = useI18n();
    loading.value = true;
    error.value = null;

    try {
      const out = coreCalculate(inputs);
      errors.value = out.errors.map((e) => translateError(e, t));
      if (!out.ok) {
        error.value = errors.value.join('; ');
        result.value = null;
        return;
      }
      result.value = out.result;
    } catch (e) {
      error.value = `Ошибка расчёта: ${e.message}`;
      result.value = null;
      console.error(e);
    } finally {
      loading.value = false;
    }
  }

  function reset() {
    result.value = null;
    error.value = null;
    errors.value = [];
    loading.value = false;
  }

  return {
    result,
    loading,
    error,
    errors,
    hasResult,
    isValid,
    calculate,
    reset,
    GROUP1,
    GROUP2,
    GROUP3,
    ALLOWED_RIDERS,
  };
}

export { GROUP1, GROUP2, GROUP3, ALLOWED_RIDERS };
