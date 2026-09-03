<template>
  <div id="app">
    <main class="app-main">
      <!-- Дисклеймер: расчёт предварительный (на языке калькулятора) -->
      <div class="preliminary-note" role="note">
        <p class="pn-text">{{ t('preliminaryNote') }}</p>
      </div>
      <InsuranceCalculator />
    </main>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import InsuranceCalculator from './components/InsuranceCalculator.vue';
import { useI18n } from './i18n/index.js';

const { t } = useI18n();

// ── Высота iframe ────────────────────────────────────────────────
// Калькулятор встроен в сайт через <iframe>, и родительская страница ставит
// ему высоту по нашему сообщению. Пока высота не совпадает с содержимым,
// у iframe появляется СВОЯ полоса прокрутки (или пустое место снизу).
//
// ⚠️⚠️ ПЕРЕСЧИТЫВАТЬ НАДО И ПРИ СМЕНЕ ШИРИНЫ. Жалоба пользователя,
// 2026-09-03: «почему есть скролл в калькуляторе Saqtau Senim?». ЗАМЕР на
// проде: содержимое при ширине 1885px — 1689px, а родитель держал iframe
// в 2690px — высоту, посчитанную для УЗКОЙ раскладки. Раньше здесь висел
// один ResizeObserver на document.body: при смене ширины окна он срабатывает
// не всегда (высота body могла не измениться в тот же кадр), и родитель
// оставался со старым числом.
//
// ⚠️ Отдельно нужен пересчёт ПОСЛЕ ЗАГРУЗКИ ШРИФТОВ: первый замер делается
// системным шрифтом, и после подмены высота уезжает на десятки пикселей.
let resizeObserver = null;
let lastHeight = 0;
let raf = 0;

function sendHeight() {
  if (window.parent === window) return; // не в iframe — сообщать некому
  // ⚠️⚠️ ЗДЕСЬ БЫЛ documentElement.scrollHeight — И ЭТО НЕ РАБОТАЛО.
  // У КОРНЕВОГО элемента scrollHeight равен max(высота окна, высота содержимого),
  // а высота окна внутри iframe — это ровно то число, которое родитель поставил
  // по НАШЕМУ ЖЕ прошлому сообщению. Значит замер снизу зажат предыдущим ответом,
  // и высота могла только РАСТИ: стоило содержимому стать короче (свернули
  // таблицу, сузили/расширили окно, выключили индексацию), как новое значение
  // совпадало со старым и сообщение не уходило — родитель навсегда оставался
  // с завышенной высотой.
  // ЭКСПЕРИМЕНТ: iframe жёстко 3000px, содержимое 2948 → scrollHeight вернул
  // 3000, а getBoundingClientRect().height — 2948.
  // ⚠️ Берём именно бокс html: у него height: auto, он растёт по содержимому
  // и включает схлопывающиеся наружу отступы body (замер #app или body терял бы
  // их и давал несколько пикселей внутренней прокрутки).
  const h = Math.ceil(document.documentElement.getBoundingClientRect().height);
  // ⚠️ Мёртвая зона в 1px: дробные высоты после масштабирования иначе дают
  //    бесконечную переписку с родителем.
  if (Math.abs(h - lastHeight) <= 1) return;
  lastHeight = h;
  window.parent.postMessage({ type: 'resize', height: h }, '*');
}

// ⚠️ Через requestAnimationFrame: события идут пачками (ширина, шрифты,
//    раскрытие блока), а сообщение нужно одно — с ИТОГОВОЙ высотой кадра.
function scheduleHeight() {
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    sendHeight();
  });
}

onMounted(() => {
  sendHeight();
  resizeObserver = new ResizeObserver(scheduleHeight);
  // ⚠️ Наблюдаем ОБА: body ловит рост содержимого, documentElement — смену
  //    ширины окна iframe, из-за которой раскладка пересобирается.
  resizeObserver.observe(document.body);
  resizeObserver.observe(document.documentElement);
  window.addEventListener('resize', scheduleHeight);
  window.addEventListener('load', scheduleHeight);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleHeight).catch(() => {});
  }
});

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect();
  if (raf) cancelAnimationFrame(raf);
  window.removeEventListener('resize', scheduleHeight);
  window.removeEventListener('load', scheduleHeight);
});
</script>

<style>
:root {
  /* Blue / Green palette */
  --primary:         #2D5171;
  --primary-dark:    #294A69;
  --primary-light:   #4A7295;
  --primary-pale:    #E5ECF3;
  --secondary:       #79B740;
  --secondary-light: #8BC353;
  --secondary-pale:  #EEF6E0;

  /* Surfaces */
  --bg:          #FFFFFF;
  --surface:     #FFFFFF;
  --panel-dark:  #0B1F35;
  --panel-dark-2:#152D4A;
  --panel-light: #FFFFFF;

  /* Text */
  --text-main:   #1A2E3F;
  --text-light:  #5A7A96;
  --accent:      #2D5171;
  --accent-hover:#4A7295;

  /* Borders */
  --border-color: rgba(45,81,113,0.14);

  /* Shadows disabled — flat UI on white background */
  --shadow-out:       none;
  --shadow-out-sm:    none;
  --shadow-in:        none;
  --shadow-btn:       none;
  --shadow-btn-press: none;

  --radius: 20px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text-main);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  overflow-x: hidden;
}

html {
  overflow-x: hidden;
  /* ⚠️ Переехало из инлайнового <style> в index.html: на проде
     действует CSP `default-src 'self'` без style-src 'unsafe-inline',
     и тот блок отбрасывался с ошибкой в консоли на каждой загрузке. */
  background: #ffffff;
}

/* ── Global range slider ─── */
input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  height: 5px;
  border-radius: 5px;
  outline: none;
  cursor: pointer;
  width: 100%;
}
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 22px; height: 22px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  cursor: pointer;
  transition: transform 0.15s ease;
}
input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}
input[type="range"]::-moz-range-thumb {
  width: 22px; height: 22px;
  border: none; border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  cursor: pointer;
}
</style>

<style scoped>
.app-header {
  background: var(--panel-dark);
  padding: 13px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}
.app-header::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(to right, transparent 0%, var(--primary) 25%, var(--primary-light) 50%, var(--secondary-light) 75%, transparent 100%);
  opacity: 0.7;
}

.logo-pill {
  display: flex; align-items: center; gap: 7px;
  background: var(--panel-dark-2);
  border: 1px solid rgba(74,114,149,0.2);
  border-radius: 14px;
  padding: 7px 16px;
}
.logo-icon { font-size: 16px; }
.logo-text {
  font-size: 14px; font-weight: 700;
  background: linear-gradient(135deg, #A8BDD3, #4A7295);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 0.03em;
}

.header-center { flex: 1; text-align: center; }
.app-title {
  font-size: 20px; font-weight: 800; letter-spacing: 0.06em;
  background: linear-gradient(135deg, #A8BDD3 0%, #4A7295 40%, #2D5171 70%, #8BC353 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-wrap: balance;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.header-badge {
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  color: white;
  font-size: 12px; font-weight: 800;
  padding: 5px 14px;
  border-radius: 20px;
  letter-spacing: 0.1em;
  flex-shrink: 0;
}

/* ⚠️ min-height: calc(100vh - 64px) УБРАН: внутри iframe высота окна —
   это высота, которую поставил родитель, и содержимое не могло стать
   короче её. Вместе с заменой замера в sendHeight это и есть починка
   «калькулятор не сжимается обратно». */
.app-main { background: #FFFFFF; }

/* ── Дисклеймер «расчёт предварительный» (на языке калькулятора) ── */
.preliminary-note {
  width: calc(100% - 24px);
  max-width: calc(1880px - 24px);
  margin: 12px auto 0;
  padding: 14px 22px;
  border-radius: 16px;
  background: linear-gradient(180deg, #FDF1F1 0%, #FBEAEA 100%);
  border: 1.5px solid rgba(198, 40, 40, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
}
.pn-text {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.5;
  color: #B71C1C;
  text-align: center;
  text-wrap: balance;
}

@media (max-width: 720px) {
  .preliminary-note {
    width: calc(100% - 12px);
    margin-top: 8px;
    padding: 12px 14px;
    border-radius: 14px;
  }
  .pn-text { font-size: 14.5px; }
}

@media (max-width: 480px) {
  .preliminary-note {
    width: calc(100% - 8px);
    padding: 11px 12px;
    border-radius: 12px;
  }
  .pn-text { font-size: 13.5px; }
}

@media (max-width: 720px) {
  .app-header { padding: 10px 14px; flex-wrap: wrap; gap: 6px; }
  .app-title { font-size: 14px; }
  .header-center { order: 3; flex: 100%; }
  .logo-text { font-size: 13px; }
}

@media (max-width: 860px) {
  :root {
    --shadow-out:    0 2px 6px rgba(25,60,110,0.07);
    --shadow-out-sm: 0 1px 3px rgba(25,60,110,0.05);
    --shadow-btn:    0 1px 4px rgba(25,60,110,0.07);
    --radius: 14px;
  }
}
</style>
