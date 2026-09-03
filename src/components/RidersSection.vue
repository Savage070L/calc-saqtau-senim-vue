<template>
  <div class="riders-section">

    <!-- Подзаголовок всего блока доп. покрытий -->
    <p v-if="t('ridersSubtitle')" class="riders-subtitle">{{ t('ridersSubtitle') }}</p>

    <!-- ⚠️ ОСНОВНЫЕ ПОКРЫТИЯ (просьба пользователя, 2026-09-03). Они входят
         в договор ВСЕГДА и не выбираются — поэтому это не переключатели,
         а неактивные строки с включённым видом. Ни на расчёт, ни на состояние
         они не влияют: в модели их нет вовсе, основное покрытие уже учтено
         самим расчётом (grossPremium / sumAssured). -->
    <div class="rider-group-label">{{ t('riders.groupMain') }}</div>
    <div class="rider-check-row rider-main">
      <span class="rider-chk-box rider-chk-static" aria-hidden="true"></span>
      <span class="rider-ico ico-survival1" aria-hidden="true"></span>
      <span class="rider-name">{{ t('riders.mainSurvival') }}</span>
    </div>
    <div class="rider-check-row rider-main">
      <span class="rider-chk-box rider-chk-static" aria-hidden="true"></span>
      <span class="rider-ico ico-rip1" aria-hidden="true"></span>
      <span class="rider-name">{{ t('riders.mainDeath') }}</span>
    </div>

    <!-- ── Группа 1: Смерть ─── -->
    <div class="rider-group-label">{{ t('riders.groupExtra') }}</div>

    <div class="rider-check-row">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.accidental_death.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-accident1" aria-hidden="true"></span>
      <span class="rider-name">
        {{ t('riders.accidentalDeath') }}
        <InfoTooltip v-bind="tip('accidentalDeath')" />
      </span>
    </div>

    <div class="rider-check-row">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.traffic_death.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-accident1" aria-hidden="true"></span>
      <span class="rider-name">
        {{ t('riders.trafficDeath') }}
        <InfoTooltip v-bind="tip('trafficDeath')" />
      </span>
    </div>

    <!-- ── Группа 2: Инвалидность ─── -->
    <div v-if="t('riders.groupDisability')" class="rider-group-label">{{ t('riders.groupDisability') }}</div>
    <div v-else class="rider-group-divider" aria-hidden="true"></div>

    <div class="rider-check-row">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.premium_waiver.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-dividents" aria-hidden="true"></span>
      <span class="rider-name">
        {{ t('riders.premiumWaiver') }}
        <InfoTooltip v-bind="tip('premiumWaiver')" />
      </span>
    </div>

    <div class="rider-check-row">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.disability_any_lumpsum.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-disabled1" aria-hidden="true"></span>
      <span class="rider-name">
        {{ t('riders.disabilityAnyLumpsum') }}
        <InfoTooltip v-bind="tip('disabilityAnyLumpsum')" />
      </span>
    </div>

    <div class="rider-check-row">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.disability_accident_lumpsum.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-disabled1" aria-hidden="true"></span>
      <span class="rider-name">
        {{ t('riders.disabilityAccidentLumpsum') }}
        <InfoTooltip v-bind="tip('disabilityAccidentLumpsum')" />
      </span>
    </div>

    <!-- ── Группа 2: Травмы и госпитализация ─── -->
    <div v-if="t('riders.groupTraumaHosp')" class="rider-group-label">{{ t('riders.groupTraumaHosp') }}</div>
    <div v-else class="rider-group-divider" aria-hidden="true"></div>

    <div class="rider-check-row with-select">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.trauma.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-trauma1" aria-hidden="true"></span>
      <div class="rider-row-content">
        <span class="rider-name">
          {{ t('riders.trauma') }}
          <span class="rider-hint">{{ t('riders.chooseSum') }}</span>
          <InfoTooltip v-bind="tip('trauma')" />
        </span>
        <select v-model.number="local.trauma.sum" class="select-green">
          <option v-for="v in TRAUMA_SUMS" :key="v" :value="v">{{ fmtKzt(v) }}</option>
        </select>
      </div>
    </div>

    <div class="rider-check-row with-select">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.temporary_disability.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-tempdisability1" aria-hidden="true"></span>
      <div class="rider-row-content">
        <span class="rider-name">
          {{ t('riders.temporaryDisability') }}
          <span class="rider-hint">{{ t('riders.chooseSum') }}</span>
          <InfoTooltip v-bind="tip('temporaryDisability')" />
        </span>
        <select v-model.number="local.temporary_disability.sum" class="select-green">
          <option v-for="v in MILLION_RANGE_SUMS" :key="v" :value="v">{{ fmtKzt(v) }}</option>
        </select>
      </div>
    </div>

    <div class="rider-check-row with-select">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.hospitalization.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-hospitalizaion1" aria-hidden="true"></span>
      <div class="rider-row-content">
        <span class="rider-name">
          {{ t('riders.hospitalization') }}
          <span class="rider-hint">{{ t('riders.chooseSum') }}</span>
          <InfoTooltip v-bind="tip('hospitalization')" />
        </span>
        <select v-model.number="local.hospitalization.sum" class="select-green">
          <option v-for="v in MILLION_RANGE_SUMS" :key="v" :value="v">{{ fmtKzt(v) }}</option>
        </select>
      </div>
    </div>

    <!-- ── Группа 3: Критические заболевания ─── -->
    <div v-if="t('riders.groupCi')" class="rider-group-label">{{ t('riders.groupCi') }}</div>
    <div v-else class="rider-group-divider" aria-hidden="true"></div>

    <div class="rider-check-row with-select">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.critical_illness.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-heartpulse1" aria-hidden="true"></span>
      <div class="rider-row-content">
        <span class="rider-name">
          {{ t('riders.criticalIllness') }}
          <span class="rider-hint">{{ t('riders.chooseSum') }}</span>
          <InfoTooltip v-bind="tip('criticalIllness')" />
        </span>
        <select v-model.number="local.critical_illness.sum" class="select-green">
          <option v-for="v in MILLION_RANGE_SUMS" :key="v" :value="v">{{ fmtKzt(v) }}</option>
        </select>
      </div>
    </div>

    <!-- ── Группа 4: Дополнительный застрахованный ─── -->
    <div v-if="t('riders.groupExtraInsured')" class="rider-group-label">{{ t('riders.groupExtraInsured') }}</div>
    <div v-else class="rider-group-divider" aria-hidden="true"></div>

    <div class="rider-check-row with-select">
      <label class="rider-chk-wrap">
        <input type="checkbox" v-model="local.trauma_extra.enabled" class="rider-chk" />
        <span class="rider-chk-box"></span>
      </label>
      <span class="rider-ico ico-trauma2" aria-hidden="true"></span>
      <div class="rider-row-content">
        <span class="rider-name">
          {{ t('riders.traumaExtra') }}
          <span class="rider-hint">{{ t('riders.chooseSum') }}</span>
          <InfoTooltip v-bind="tip('traumaExtra')" />
        </span>
        <select v-model.number="local.trauma_extra.sum" class="select-green">
          <option v-for="v in TRAUMA_SUMS" :key="v" :value="v">{{ fmtKzt(v) }}</option>
        </select>
      </div>
    </div>

    <div v-if="t('riders.legend')" class="rider-legend">{{ t('riders.legend') }}</div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import InfoTooltip from './InfoTooltip.vue';
import { useI18n } from '../i18n/index.js';

const { t, tip } = useI18n();

const props = defineProps({ modelValue: { type: Object, required: true } });
const emit = defineEmits(['update:modelValue']);

const TRAUMA_SUMS         = [500_000, 1_000_000, 1_500_000, 2_000_000];
const MILLION_RANGE_SUMS  = [1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000];

function fmtKzt(v) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(v) + ' ₸';
}

const local = ref({
  // Смерть и инвалидность
  accidental_death:            { enabled: false, ...props.modelValue.accidental_death },
  traffic_death:               { enabled: false, ...props.modelValue.traffic_death },
  premium_waiver:              { enabled: false, ...props.modelValue.premium_waiver },
  disability_any_lumpsum:      { enabled: false, ...props.modelValue.disability_any_lumpsum },
  disability_accident_lumpsum: { enabled: false, ...props.modelValue.disability_accident_lumpsum },
  // Травмы и госпитализация
  trauma:                      { enabled: false, sum: 1_000_000, ...props.modelValue.trauma },
  temporary_disability:        { enabled: false, sum: 1_000_000, ...props.modelValue.temporary_disability },
  hospitalization:             { enabled: false, sum: 1_000_000, ...props.modelValue.hospitalization },
  // Критические заболевания
  critical_illness:            { enabled: false, sum: 1_000_000, ...props.modelValue.critical_illness },
  // Дополнительный застрахованный
  trauma_extra:                { enabled: false, sum: 1_000_000, ...props.modelValue.trauma_extra },
});

// Взаимоисключения внутри блока «Инвалидность»: освобождение от взносов, инв. (ЛП) и инв. (НС)
// логически конфликтуют — выбор одного снимает остальные.
const DISABILITY_KEYS = ['premium_waiver', 'disability_any_lumpsum', 'disability_accident_lumpsum'];
function setupDisabilityExclusion() {
  for (const key of DISABILITY_KEYS) {
    watch(() => local.value[key].enabled, (on) => {
      if (!on) return;
      for (const other of DISABILITY_KEYS) {
        if (other !== key && local.value[other].enabled) {
          local.value[other].enabled = false;
        }
      }
    });
  }
}
setupDisabilityExclusion();

// Аналогично для блока «Смерть»: смерть от НС и смерть в ДТП взаимоисключают друг друга.
watch(() => local.value.accidental_death.enabled, (on) => {
  if (on && local.value.traffic_death.enabled) local.value.traffic_death.enabled = false;
});
watch(() => local.value.traffic_death.enabled, (on) => {
  if (on && local.value.accidental_death.enabled) local.value.accidental_death.enabled = false;
});

watch(local, (val) => emit('update:modelValue', { ...val }), { deep: true });
</script>

<style scoped>
.riders-subtitle {
  margin: 0 0 16px;
  font-size: 17px;
  line-height: 1.45;
  color: var(--text-main, #E8F4FD);
  font-weight: 600;
}
.rider-group-divider {
  height: 0;
  margin: 14px 0 8px;
  border-top: 1px solid rgba(95,189,245,0.25);
}
.rider-group-label {
  font-size: 15px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.8px;
  color: var(--rider-group, var(--text-light, #5FBDF5));
  margin: 10px 0 5px;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(95,189,245,0.25);
}

.rider-check-row {
  /* 44px — тумблер, 22px — значок покрытия (2026-09-03), остальное — подпись */
  display: grid; grid-template-columns: 44px 22px 1fr;
  gap: 12px; align-items: center;
  padding: 8px 0;
  min-height: 52px;
}
.rider-check-row.with-select { align-items: center; }

.rider-chk-wrap {
  position: relative; display: inline-flex; align-items: center; cursor: pointer; flex-shrink: 0;
}
.rider-chk {
  position: absolute; opacity: 0; width: 0; height: 0;
}
/* ── ПЕРЕКЛЮЧАТЕЛЬ-ТУМБЛЕР вместо флажка ──────────────────────────────────
   Разметка не менялась: тот же скрытый input + этот span. Span стал дорожкой,
   а ::after — бегунком (раньше он рисовал галочку). */
.rider-chk-box {
  display: block; width: 44px; height: 26px;
  border-radius: 999px;
  border: none;
  background: rgba(255,255,255,0.14);
  box-shadow: inset 0 0 0 1.5px rgba(255,255,255,0.28);
  transition: background 0.2s ease, box-shadow 0.2s ease;
  position: relative;
}
.rider-chk-box::after {
  content: '';
  position: absolute; top: 3px; left: 3px;
  width: 20px; height: 20px;
  border-radius: 50%;
  background: #E8F4FD;
  box-shadow: 0 1px 3px rgba(0,0,0,0.4);
  transition: transform 0.2s ease, background 0.2s ease;
}
.rider-chk:checked ~ .rider-chk-box {
  background: linear-gradient(135deg, #A1C95A, #5C8E2F);
  box-shadow: inset 0 0 0 1.5px rgba(161,201,90,0.55);
}
.rider-chk:checked ~ .rider-chk-box::after {
  /* 44 − 20 − 3·2 = 18 */
  transform: translateX(18px);
  background: #FFFFFF;
}
/* Клавиатурный фокус: сам input скрыт, рамку показывает дорожка */
.rider-chk:focus-visible ~ .rider-chk-box {
  outline: 2px solid #5FBDF5;
  outline-offset: 2px;
}

.rider-name {
  font-size: 17px; color: var(--text-main, #E8F4FD); font-weight: 500;
  line-height: 1.3; flex: 1; min-width: 0;
}
.rider-hint {
  font-size: 13px; color: var(--text-light, #7FB3D3);
  font-weight: 400; display: inline; margin-left: 6px;
  white-space: nowrap;
}

.rider-row-content {
  display: flex; align-items: center;
  gap: 16px; flex-wrap: nowrap;
  min-width: 0;
}

.rider-row-content select {
  flex-shrink: 0; width: 160px; padding: 8px 12px;
  border: 1px solid var(--border-color, rgba(74,114,149,0.2));
  border-radius: 8px; font-size: 16px;
  background: var(--surface, #294A69);
  box-shadow: var(--shadow-in);
  color: var(--text-main, #E8F4FD);
  outline: none;
  font-family: 'SF Mono', 'Menlo', monospace; font-weight: 600;
  cursor: pointer;
}
.rider-row-content select:focus { border-color: var(--accent, #5C8E2F); }

/* ── Brand-green select (rider sum) ── */
.rider-row-content select.select-green {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-color: transparent;
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='white' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>"),
    linear-gradient(135deg, #A1C95A 0%, #5C8E2F 100%);
  background-repeat: no-repeat, no-repeat;
  background-position: right 12px center, center;
  background-size: 12px 8px, auto;
  color: #FFFFFF;
  font-weight: 700;
  border: none;
  padding-right: 32px;
  box-shadow: none;
}
.rider-row-content select.select-green:focus {
  border: none;
  box-shadow: 0 0 0 2px rgba(255,255,255,0.35);
}
.rider-row-content select.select-green option {
  background: #FFFFFF;
  color: #1A2E3F;
  font-weight: 600;
}

.rider-name :deep(.info-btn) {
  border-color: rgba(255,255,255,0.5);
  color: rgba(255,255,255,0.6);
}
.rider-name :deep(.info-btn:hover),
.rider-name :deep(.info-btn.active) {
  background: rgba(255,255,255,0.9);
  border-color: white;
  color: #294A69;
}
.rider-legend {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border-color, rgba(74,114,149,0.2));
  font-size: 13px;
  font-weight: 600;
  color: var(--text-light, #7FB3D3);
}

@media (max-width: 720px) {
  .rider-group-label {
    font-size: 13px;
  }

  .rider-name {
    font-size: 16px;
    line-height: 1.25;
  }

  .rider-hint {
    display: inline;
    margin-left: 0;
    font-size: 12px;
    white-space: nowrap;
  }

  .rider-row-content { flex-wrap: wrap; gap: 8px; }
  .rider-row-content select { width: 100%; }
}

/* ── ЗНАЧКИ ПОКРЫТИЙ (просьба пользователя, 2026-09-03) ─────────────────────
   Набор взят ИЗ ЗАЯВЛЕНИЯ НСЖ (themes/Document/icons): те же покрытия и тот же
   рисунок, поэтому калькулятор и заявление выглядят одинаково.
   ⚠️ Это МАСКИ, а не картинки: цвет задаёт строка, поэтому включённое покрытие
   подсвечивает и свой значок.
   ⚠️ Двум парам достался общий рисунок — отдельного в наборе нет: «Смерть от НС»
   и «Смерть в ДТП», а также инвалидность «по любой причине» и «в результате НС».
   Различает их подпись. */
.rider-ico {
  width: 22px; height: 22px;
  align-self: center;
  background-color: var(--text-light, #7FB3D3);
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-position: center;  mask-position: center;
  -webkit-mask-size: contain;     mask-size: contain;
  transition: background-color 0.2s ease;
}
.rider-check-row:has(.rider-chk:checked) .rider-ico { background-color: #A1C95A; }

/* ── Основные покрытия: строка включена всегда и не нажимается ───────────── */
.rider-main .rider-ico { background-color: #A1C95A; }
.rider-main .rider-name { color: var(--text-main, #E8F4FD); }
.rider-chk-static {
  /* тот же тумблер, что у остальных строк, но зафиксирован во включённом виде */
  background: linear-gradient(135deg, #A1C95A, #5C8E2F);
  box-shadow: inset 0 0 0 1.5px rgba(161, 201, 90, 0.55);
  opacity: 0.85;
  cursor: default;
}
.rider-chk-static::after { transform: translateX(18px); background: #FFFFFF; }

.ico-accident1 { -webkit-mask-image: url("../assets/coverage/accident1.svg"); mask-image: url("../assets/coverage/accident1.svg"); }
.ico-disabled1 { -webkit-mask-image: url("../assets/coverage/disabled1.svg"); mask-image: url("../assets/coverage/disabled1.svg"); }
.ico-dividents { -webkit-mask-image: url("../assets/coverage/dividents.svg"); mask-image: url("../assets/coverage/dividents.svg"); }
.ico-heartpulse1 { -webkit-mask-image: url("../assets/coverage/heartpulse1.svg"); mask-image: url("../assets/coverage/heartpulse1.svg"); }
.ico-hospitalizaion1 { -webkit-mask-image: url("../assets/coverage/hospitalizaion1.svg"); mask-image: url("../assets/coverage/hospitalizaion1.svg"); }
.ico-rip1 { -webkit-mask-image: url("../assets/coverage/rip1.svg"); mask-image: url("../assets/coverage/rip1.svg"); }
.ico-survival1 { -webkit-mask-image: url("../assets/coverage/survival1.svg"); mask-image: url("../assets/coverage/survival1.svg"); }
.ico-tempdisability1 { -webkit-mask-image: url("../assets/coverage/tempdisability1.svg"); mask-image: url("../assets/coverage/tempdisability1.svg"); }
.ico-trauma1 { -webkit-mask-image: url("../assets/coverage/trauma1.svg"); mask-image: url("../assets/coverage/trauma1.svg"); }
.ico-trauma2 { -webkit-mask-image: url("../assets/coverage/trauma2.svg"); mask-image: url("../assets/coverage/trauma2.svg"); }

</style>
