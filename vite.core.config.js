/**
 * Сборка ЯДРА РАСЧЁТА в один самодостаточный файл — `dist-core/senim-core.js`.
 *
 * ⚠️ Зачем: этот файл исполняет онлайн-заявление НСЖ (Java/Jmix) через GraalJS.
 *    Формат IIFE выбран НАРОЧНО, а не ESM: так в Java не нужен ни резолвер
 *    модулей, ни файловая система — движок просто выполняет один скрипт и
 *    берёт из него глобальный объект `SenimCore`.
 * ⚠️ Сборка отдельная от сайта (`vite.config.js`) и в неё НЕ ДОЛЖНО попасть
 *    ничего из vue/i18n — за этим следит tools/check-core-purity.mjs.
 *
 * Пересобрать: `npm run build:core`
 */
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist-core',
    emptyOutDir: true,
    // ⚠️ без минификации: этот файл читают люди при разборе расхождений
    //    в расчёте, а выигрыш в размере тут никому не нужен.
    minify: false,
    lib: {
      entry: 'src/core/api.js',
      name: 'SenimCore',
      formats: ['iife'],
      fileName: () => 'senim-core.js',
    },
  },
});
