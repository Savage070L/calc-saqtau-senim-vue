var SenimCore = function(exports) {
  "use strict";
  const MORTALITY = {
    // q(x) мужчины, на 1000 живущих, возраст 0–100
    male: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.39,
      // 16
      1.75,
      // 17
      1.84,
      // 18
      1.84,
      // 19
      1.85,
      // 20
      1.87,
      // 21
      1.88,
      // 22
      1.88,
      // 23
      1.89,
      // 24
      1.91,
      // 25
      1.92,
      // 26
      1.93,
      // 27
      1.93,
      // 28
      1.94,
      // 29
      1.96,
      // 30
      1.97,
      // 31
      1.97,
      // 32
      1.98,
      // 33
      2,
      // 34
      2.11,
      // 35
      2.27,
      // 36
      2.44,
      // 37
      2.66,
      // 38
      2.89,
      // 39
      3.14,
      // 40
      3.39,
      // 41
      3.66,
      // 42
      3.97,
      // 43
      4.3,
      // 44
      4.69,
      // 45
      5.14,
      // 46
      5.72,
      // 47
      6.34,
      // 48
      7.03,
      // 49
      7.74,
      // 50
      8.46,
      // 51
      9.21,
      // 52
      10,
      // 53
      10.88,
      // 54
      11.88,
      // 55
      13.03,
      // 56
      14.35,
      // 57
      15.81,
      // 58
      17.41,
      // 59
      19.07,
      // 60
      20.83,
      // 61
      22.72,
      // 62
      24.8,
      // 63
      27.14,
      // 64
      29.8,
      // 65
      32.82,
      // 66
      36.22,
      // 67
      40.05,
      // 68
      44.33,
      // 69
      49.11,
      // 70
      54.27,
      // 71
      59.97,
      // 72
      66.27,
      // 73
      73.23,
      // 74
      80.92,
      // 75
      89.42,
      // 76
      98.82,
      // 77
      109.2,
      // 78
      120.67,
      // 79
      133.35,
      // 80
      147.36,
      // 81
      162.84,
      // 82
      179.95,
      // 83
      198.86,
      // 84
      219.76,
      // 85
      242.85,
      // 86
      268.37,
      // 87
      296.57,
      // 88
      327.73,
      // 89
      362.17,
      // 90
      400.22,
      // 91
      442.27,
      // 92
      488.74,
      // 93
      540.09,
      // 94
      596.84,
      // 95
      659.55,
      // 96
      728.85,
      // 97
      805.43,
      // 98
      890.06,
      // 99
      983.58
      // 100
    ],
    // q(x) женщины, на 1000 живущих, возраст 0–100
    female: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.06,
      // 16
      1.08,
      // 17
      0.98,
      // 18
      1.01,
      // 19
      1.02,
      // 20
      1.04,
      // 21
      1.06,
      // 22
      1.08,
      // 23
      1.1,
      // 24
      1.11,
      // 25
      1.13,
      // 26
      1.15,
      // 27
      1.17,
      // 28
      1.2,
      // 29
      1.24,
      // 30
      1.28,
      // 31
      1.33,
      // 32
      1.41,
      // 33
      1.48,
      // 34
      1.55,
      // 35
      1.66,
      // 36
      1.75,
      // 37
      1.85,
      // 38
      1.96,
      // 39
      2.06,
      // 40
      2.19,
      // 41
      2.34,
      // 42
      2.51,
      // 43
      2.7,
      // 44
      2.91,
      // 45
      3.14,
      // 46
      3.4,
      // 47
      3.68,
      // 48
      4,
      // 49
      4.33,
      // 50
      4.69,
      // 51
      5.06,
      // 52
      5.44,
      // 53
      5.86,
      // 54
      6.29,
      // 55
      6.8,
      // 56
      7.46,
      // 57
      8.21,
      // 58
      9.04,
      // 59
      9.93,
      // 60
      10.89,
      // 61
      11.9,
      // 62
      13.04,
      // 63
      14.32,
      // 64
      15.79,
      // 65
      17.5,
      // 66
      19.45,
      // 67
      21.76,
      // 68
      24.46,
      // 69
      27.66,
      // 70
      30.94,
      // 71
      34.61,
      // 72
      38.72,
      // 73
      43.32,
      // 74
      48.46,
      // 75
      54.21,
      // 76
      60.64,
      // 77
      67.84,
      // 78
      75.89,
      // 79
      84.9,
      // 80
      94.98,
      // 81
      106.25,
      // 82
      118.86,
      // 83
      132.97,
      // 84
      148.75,
      // 85
      166.4,
      // 86
      186.15,
      // 87
      208.24,
      // 88
      232.95,
      // 89
      260.6,
      // 90
      291.53,
      // 91
      326.13,
      // 92
      364.83,
      // 93
      408.13,
      // 94
      456.57,
      // 95
      510.76,
      // 96
      571.38,
      // 97
      639.19,
      // 98
      715.05,
      // 99
      799.91
      // 100
    ]
  };
  const CI_RATES = {
    // q_ci(x) мужчины, на 1000 живущих
    male: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      0.32,
      // 16
      0.32,
      // 17
      0.32,
      // 18
      0.32,
      // 19
      0.32,
      // 20
      0.35,
      // 21
      0.43,
      // 22
      0.43,
      // 23
      0.45,
      // 24
      0.45,
      // 25
      0.45,
      // 26
      0.42,
      // 27
      0.45,
      // 28
      0.45,
      // 29
      0.53,
      // 30
      0.66,
      // 31
      0.75,
      // 32
      0.91,
      // 33
      1.12,
      // 34
      1.29,
      // 35
      1.55,
      // 36
      1.86,
      // 37
      2.28,
      // 38
      2.77,
      // 39
      3.32,
      // 40
      3.75,
      // 41
      4.35,
      // 42
      4.58,
      // 43
      4.83,
      // 44
      5.27,
      // 45
      5.71,
      // 46
      6.14,
      // 47
      6.9,
      // 48
      7.72,
      // 49
      8.42,
      // 50
      9.31,
      // 51
      10.31,
      // 52
      11.57,
      // 53
      12.59,
      // 54
      13.7,
      // 55
      15.04,
      // 56
      16.58,
      // 57
      17.61,
      // 58
      18.56,
      // 59
      19.39,
      // 60
      23.17,
      // 61
      27.09,
      // 62
      28.81,
      // 63
      30.57,
      // 64
      32.41,
      // 65
      35.97,
      // 66
      39.92,
      // 67
      44.3,
      // 68
      49.16,
      // 69
      54.56,
      // 70
      60.55,
      // 71
      67.2,
      // 72
      74.58,
      // 73
      82.77,
      // 74
      91.86,
      // 75
      101.94,
      // 76
      113.13,
      // 77
      125.55,
      // 78
      139.33,
      // 79
      154.63,
      // 80
      171.61,
      // 81
      190.45,
      // 82
      211.36,
      // 83
      234.56,
      // 84
      260.31,
      // 85
      288.89,
      // 86
      320.6,
      // 87
      355.8,
      // 88
      394.86,
      // 89
      438.21,
      // 90
      486.32,
      // 91
      539.71,
      // 92
      598.96,
      // 93
      664.71,
      // 94
      737.68,
      // 95
      818.66,
      // 96
      908.53,
      // 97
      1008.27,
      // 98
      1118.96,
      // 99
      1241.8
      // 100
    ],
    // q_ci(x) женщины, на 1000 живущих
    female: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      0.46,
      // 16
      0.46,
      // 17
      0.46,
      // 18
      0.46,
      // 19
      0.46,
      // 20
      0.48,
      // 21
      0.62,
      // 22
      0.68,
      // 23
      0.74,
      // 24
      0.83,
      // 25
      0.93,
      // 26
      0.99,
      // 27
      1.13,
      // 28
      1.22,
      // 29
      1.3,
      // 30
      1.41,
      // 31
      1.62,
      // 32
      1.73,
      // 33
      1.91,
      // 34
      2.1,
      // 35
      2.33,
      // 36
      2.55,
      // 37
      2.77,
      // 38
      2.97,
      // 39
      3.22,
      // 40
      3.5,
      // 41
      3.74,
      // 42
      3.86,
      // 43
      4.1,
      // 44
      4.42,
      // 45
      4.77,
      // 46
      5.12,
      // 47
      5.57,
      // 48
      5.99,
      // 49
      6.35,
      // 50
      6.6,
      // 51
      7.19,
      // 52
      7.69,
      // 53
      7.97,
      // 54
      8.32,
      // 55
      8.81,
      // 56
      9.27,
      // 57
      9.64,
      // 58
      10.39,
      // 59
      10.99,
      // 60
      12.83,
      // 61
      14.78,
      // 62
      15.79,
      // 63
      16.6,
      // 64
      17.5,
      // 65
      19.23,
      // 66
      21.13,
      // 67
      23.21,
      // 68
      25.5,
      // 69
      28.02,
      // 70
      30.78,
      // 71
      33.82,
      // 72
      37.16,
      // 73
      40.83,
      // 74
      44.86,
      // 75
      49.29,
      // 76
      54.15,
      // 77
      59.49,
      // 78
      65.36,
      // 79
      71.81,
      // 80
      78.89,
      // 81
      86.67,
      // 82
      95.22,
      // 83
      104.61,
      // 84
      114.93,
      // 85
      126.27,
      // 86
      138.73,
      // 87
      152.42,
      // 88
      167.46,
      // 89
      183.98,
      // 90
      202.13,
      // 91
      222.07,
      // 92
      243.98,
      // 93
      268.05,
      // 94
      294.49,
      // 95
      323.54,
      // 96
      355.46,
      // 97
      390.53,
      // 98
      429.06,
      // 99
      471.39
      // 100
    ]
  };
  const PRODUCT_CONFIG = {
    // ─── Общие параметры продукта ─────────────────────────────────────────────
    productName: "Saqtau Senim",
    // Ограничения по возрасту и сроку
    maxAge: 100,
    // максимальный возраст в таблице смертности
    // ⚠️ ПРЕДЕЛ ВКЛЮЧИТЕЛЬНЫЙ: возраст + срок ≤ 70 в целых годах (решение
    //    пользователя, 01.12.2026). Так считает Excel: «Предельный возраст» = 70,
    //    таблица коммутаций на нём обрывается, и N(x+n) есть ровно до 70.
    //    Стояло 69 — и срок 63 года (7 + 63 = 70) был недостижим.
    maxExitAge: 70,
    // максимальный возраст на конец договора (возраст + срок ≤ 70)
    minAge: 7,
    // минимальный возраст застрахованного
    minTerm: 3,
    // минимальный срок договора (лет)
    maxTerm: 63,
    // максимальный срок договора (лет) — Excel 01.12.2026: проверка 3..63
    // ─── Актуарные параметры ──────────────────────────────────────────────────
    interestRate: 0.07,
    // основная ставка доходности
    interestRateSingle3: 0.12,
    // спец. ставка при единовр. взносе и n=3
    deathTiming: 2,
    // конец года
    l0: 1e6,
    // начальное число живущих
    // ─── Финансовые параметры ─────────────────────────────────────────────────
    surrenderPenalty: 0.01,
    // G8 — штраф при расторжении (1%)
    // ⚠️ Нагрузка на аннуитетные выплаты — 0: в Excel ячейка «Расх. от анн выпл»
    //    (Параметры!G9) пустая и в февральском, и в декабрьском файле. 1 % был
    //    унаследован от engine.js и занижал выплату (решение пользователя, 01.12.2026).
    annuityExpense: 0,
    // ─── Ограничения аннуитета (Excel 01.12.2026) ────────────────────────────
    // • Срок выплат и гарантированный период — 1..20 лет (проверка C51:D52).
    // • Возраст на конец выплат ≤ 70: «Предельный возраст» в Excel стал 70, и
    //   N(x+n+срок выплат) за 70 там уже не считается (#ЗНАЧ!). Явная проверка
    //   Excel «срок + срок выплат ≤ 70» этим условием покрывается (возраст ≥ 7).
    maxAnnuityTerm: 20,
    maxAnnuityEndAge: 70,
    // возраст + срок + срок выплат ≤ 70
    // ─── Минимальные взносы по периодичности ─────────────────────────────────
    minPremium: {
      monthly: 1e4,
      quarterly: 5e4,
      semiannual: 1e5,
      annual: 12e4
    },
    // ─── Коэффициенты периодичности взносов ──────────────────────────────────
    frequencyAdjustment: {
      annual: 1,
      semiannual: 0.51,
      quarterly: 0.2575,
      monthly: 0.0875
    },
    // ─── Таблица расходных коэффициентов (по сроку) ──────────────────────────
    // K = аквизиция 1-й год, L = аквизиция 2-й год,
    // M = единовременная аквизиция, N = нагрузка от премий (G6),
    // O = нагрузка от страховой суммы (G7)
    expenseTable: {
      3: { K: 0.1192, L: 0.02, M: 0.04, N: 0.02, O: 0 },
      4: { K: 0.1523, L: 0.02, M: 0.04, N: 0.02, O: 0 },
      5: { K: 0.1854, L: 0.04, M: 0.04, N: 0.025, O: 0 },
      6: { K: 0.2946, L: 0.1434, M: 0.06, N: 0.03, O: 3e-3 },
      7: { K: 0.3387, L: 0.1623, M: 0.06, N: 0.03, O: 3e-3 },
      8: { K: 0.3928, L: 0.1912, M: 0.06, N: 0.03, O: 3e-3 },
      9: { K: 0.4369, L: 0.2101, M: 0.06, N: 0.03, O: 3e-3 },
      10: { K: 0.501, L: 0.249, M: 0.09, N: 0.04, O: 3e-3 },
      11: { K: 0.5451, L: 0.2679, M: 0.09, N: 0.04, O: 3e-3 },
      12: { K: 0.5892, L: 0.2868, M: 0.09, N: 0.04, O: 3e-3 },
      13: { K: 0.6333, L: 0.3057, M: 0.09, N: 0.04, O: 3e-3 },
      14: { K: 0.6774, L: 0.3246, M: 0.09, N: 0.04, O: 3e-3 },
      15: { K: 0.7215, L: 0.3435, M: 0.09, N: 0.04, O: 3e-3 }
    },
    // ─── Тарифы дополнительных покрытий (райдеров) ───────────────────────────
    //
    // Рейдеры разбиты на три группы в UI:
    //   group1 (radio, SA-linked, выбирается одна опция):
    //       accidental_death, traffic_death
    //   group2 (radio, SA-linked, выбирается одна опция):
    //       premium_waiver, disability_any_lumpsum, disability_accident_lumpsum
    //   group3 (checkbox, fixed-sum):
    //       trauma, trauma_extra, temporary_disability, hospitalization, critical_illness
    //
    riders: {
      // Базовые тарифы — эталонные значения из «Копия senim 010626.xlsm»
      // (лист «Расчёты по допам», ячейки B3, F3 и т.д.)
      accidental_death: {
        tariff: 1e-3,
        // Excel: B3 = 0.001
        expenses: 0.25,
        acquisition: 0.4
      },
      traffic_death: {
        tariff: 3333333333333333e-19,
        // Excel: B21 = B3/3 = 0.001/3
        expenses: 0.25,
        acquisition: 0.4
      },
      premium_waiver: {
        type: "waiver"
      },
      disability_any_lumpsum: {
        tariff: 141e-5,
        // Excel: F21 = 0.141% = 0.00141
        expenses: 0.25,
        acquisition: 0.4
      },
      disability_accident_lumpsum: {
        tariff: 47e-5,
        // Excel: J3 = 0.047% = 0.00047
        expenses: 0.25,
        acquisition: 0.4
      },
      trauma: {
        tariff: 45e-4,
        // Excel: F3 = 0.3% × 1.5 = 0.0045
        expenses: 0.05,
        acquisition: 0.25
      },
      // trauma_extra — обычный тариф травм × мультипликатор «доп. застрахованного»
      // Excel J13 = 0.3% × 1.5 = 0.0045, в J16 умножается на (0.25 + K37=1) = 1.25
      // У нас kMult = 1.25 заранее зашит в код (вместо отдельного K37)
      trauma_extra: {
        tariff: 45e-4,
        // тот же базовый тариф, что у trauma
        expenses: 0.05,
        acquisition: 0.25,
        kMult: 1.25
        // мультипликатор для дополнительного застрахованного
      },
      temporary_disability: {
        tariff: 2e-3,
        // Excel: B13 = 0.2% = 0.002
        expenses: 0.05,
        acquisition: 0.25
      },
      hospitalization: {
        tariff: 75e-5,
        // Excel: F13 = 0.075% = 0.00075
        expenses: 0.05,
        acquisition: 0.25
      },
      critical_illness: {
        type: "ci"
      }
    }
  };
  function tailCumsum(arr) {
    const n = arr.length;
    const result = new Array(n).fill(0);
    result[n - 1] = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      result[i] = result[i + 1] + arr[i];
    }
    return result;
  }
  class CommutationTable {
    /**
     * @param {number[]} qxPer1000  — q(x) на 1000 живущих, массив [0..maxAge]
     * @param {number}   interestRate
     * @param {number}   deathTiming  — 1 (середина года) | 2 (конец года)
     * @param {number}   l0           — начальное число живущих
     * @param {number}   maxAge
     * @param {number}   kMult        — мультипликатор для корректировки таблицы
     * @param {number}   lAdd         — аддитивная поправка
     */
    constructor(qxPer1000, interestRate, deathTiming = 2, l0 = 1e6, maxAge = 100, kMult = 1, lAdd = 0) {
      this.interestRate = interestRate;
      this.v = 1 / (1 + interestRate);
      this.maxAge = maxAge;
      const n = maxAge + 1;
      const adjQx = new Array(n);
      for (let x = 0; x < n; x++) {
        adjQx[x] = (qxPer1000[x] * kMult + lAdd) / 1e3;
      }
      adjQx[maxAge] = 1;
      const lx = new Array(n).fill(0);
      lx[0] = l0;
      for (let x = 1; x < n; x++) {
        lx[x] = lx[x - 1] * (1 - adjQx[x - 1]);
      }
      const Dx = lx.map((l, x) => l * Math.pow(this.v, x));
      const Nx = tailCumsum(Dx);
      const Sx = tailCumsum(Nx);
      const Cx = new Array(n).fill(0);
      for (let x = 0; x < n - 1; x++) {
        const deaths = lx[x] - lx[x + 1];
        if (deathTiming === 2) {
          Cx[x] = deaths * Math.pow(this.v, x + 1);
        } else {
          Cx[x] = deaths * Math.pow(this.v, x + 1) * Math.sqrt(1 + interestRate);
        }
      }
      Cx[n - 1] = lx[n - 1] >= 1 ? 1 : 0;
      const Mx = tailCumsum(Cx);
      const Rx = tailCumsum(Mx);
      this._Dx = Dx;
      this._Nx = Nx;
      this._Sx = Sx;
      this._Cx = Cx;
      this._Mx = Mx;
      this._Rx = Rx;
    }
    _get(arr, age) {
      if (age < 0 || age > this.maxAge) return 0;
      return arr[age];
    }
    Dx(age) {
      return this._get(this._Dx, age);
    }
    Nx(age) {
      return this._get(this._Nx, age);
    }
    Sx(age) {
      return this._get(this._Sx, age);
    }
    Cx(age) {
      return this._get(this._Cx, age);
    }
    Mx(age) {
      return this._get(this._Mx, age);
    }
    Rx(age) {
      return this._get(this._Rx, age);
    }
  }
  class CICommutationTable {
    /**
     * Таблица с двойным декрементом: смерть И критическое заболевание.
     * l(x) убывает от обоих рисков одновременно.
     *
     * @param {number[]} qxDeathPer1000  — смертность на 1000
     * @param {number[]} qxCIPer1000     — ставки КЗ на 1000
     */
    constructor(qxDeathPer1000, qxCIPer1000, interestRate, deathTiming = 2, l0 = 1e6, maxAge = 100) {
      this.interestRate = interestRate;
      this.v = 1 / (1 + interestRate);
      this.maxAge = maxAge;
      const n = maxAge + 1;
      let qd = qxDeathPer1000.map((q) => q / 1e3);
      let qc = qxCIPer1000.map((q) => q / 1e3);
      for (let x = 0; x < n; x++) {
        const total = qd[x] + qc[x];
        if (total > 1) {
          const safe = total > 0 ? total : 1;
          qd[x] = qd[x] / safe;
          qc[x] = qc[x] / safe;
        }
      }
      const lx = new Array(n).fill(0);
      lx[0] = l0;
      for (let x = 1; x < n; x++) {
        lx[x] = Math.max(lx[x - 1] * (1 - qd[x - 1] - qc[x - 1]), 0);
      }
      const Dx = lx.map((l, x) => l * Math.pow(this.v, x));
      const Nx = tailCumsum(Dx);
      const Sx = tailCumsum(Nx);
      const Cx = new Array(n).fill(0);
      for (let x = 0; x < n - 1; x++) {
        const exits = lx[x] - lx[x + 1];
        if (deathTiming === 2) {
          Cx[x] = exits * Math.pow(this.v, x + 1);
        } else {
          Cx[x] = exits * Math.pow(this.v, x + 1) * Math.sqrt(1 + interestRate);
        }
      }
      const Mx = tailCumsum(Cx);
      const Rx = tailCumsum(Mx);
      const AGx = Dx.map((d, x) => d * qc[x]);
      const NxQ = tailCumsum(AGx);
      this._Dx = Dx;
      this._Nx = Nx;
      this._Sx = Sx;
      this._Cx = Cx;
      this._Mx = Mx;
      this._Rx = Rx;
      this._AGx = AGx;
      this._NxQ = NxQ;
    }
    _get(arr, age) {
      if (age < 0 || age > this.maxAge) return 0;
      return arr[age];
    }
    Dx(age) {
      return this._get(this._Dx, age);
    }
    Nx(age) {
      return this._get(this._Nx, age);
    }
    Sx(age) {
      return this._get(this._Sx, age);
    }
    Cx(age) {
      return this._get(this._Cx, age);
    }
    Mx(age) {
      return this._get(this._Mx, age);
    }
    Rx(age) {
      return this._get(this._Rx, age);
    }
    NxQ(age) {
      return this._get(this._NxQ, age);
    }
  }
  class ActuarialEngine {
    /**
     * Актуарный движок: создаёт и кэширует коммутационные таблицы.
     * Таблицы строятся один раз и переиспользуются.
     */
    constructor(config = PRODUCT_CONFIG) {
      this.interestRate = config.interestRate;
      this.interestRateSingle3 = config.interestRateSingle3 ?? config.interestRate;
      this.deathTiming = config.deathTiming;
      this.maxAge = config.maxAge;
      this.l0 = config.l0;
      this._commTables = /* @__PURE__ */ new Map();
      this._ciTables = /* @__PURE__ */ new Map();
    }
    /**
     * Выбор технической ставки доходности.
     * Saqtau Senim: 7% по умолчанию, 12% при единовременном взносе на срок 3 года.
     */
    getInterestRate(frequency = null, term = null) {
      if (frequency === "single" && term === 3) return this.interestRateSingle3;
      return this.interestRate;
    }
    /**
     * Получить (или построить) коммутационную таблицу для заданного пола и ставки.
     * @param {'male'|'female'} gender
     * @param {number} kMult — мультипликатор (по умолчанию 1.0)
     * @param {number} lAdd  — аддитивная поправка (по умолчанию 0.0)
     * @param {number} rate  — ставка доходности (по умолчанию основная)
     */
    getCommutationTable(gender, kMult = 1, lAdd = 0, rate = this.interestRate) {
      const key = `${gender}_${rate}_${kMult}_${lAdd}`;
      if (!this._commTables.has(key)) {
        const qx = gender === "male" ? MORTALITY.male : MORTALITY.female;
        this._commTables.set(key, new CommutationTable(
          qx,
          rate,
          this.deathTiming,
          this.l0,
          this.maxAge,
          kMult,
          lAdd
        ));
      }
      return this._commTables.get(key);
    }
    /**
     * Получить (или построить) CI double-decrement таблицу.
     * @param {'male'|'female'} gender
     * @param {number} rate — ставка доходности (по умолчанию основная)
     */
    getCITable(gender, rate = this.interestRate) {
      const key = `${gender}_${rate}`;
      if (!this._ciTables.has(key)) {
        const qxDeath = gender === "male" ? MORTALITY.male : MORTALITY.female;
        const qxCI = gender === "male" ? CI_RATES.male : CI_RATES.female;
        this._ciTables.set(key, new CICommutationTable(
          qxDeath,
          qxCI,
          rate,
          this.deathTiming,
          this.l0,
          this.maxAge
        ));
      }
      return this._ciTables.get(key);
    }
    /**
     * Вернуть массив q_ci(x) на 1000 живущих для заданного пола.
     * @param {'male'|'female'} gender
     */
    getCIRatesPer1000(gender) {
      return gender === "male" ? CI_RATES.male : CI_RATES.female;
    }
  }
  function roundHalfUp(value, decimals = 0) {
    if (!Number.isFinite(value)) return value;
    const factor = Math.pow(10, decimals);
    const eps = value >= 0 ? 1e-9 : -1e-9;
    return Math.round(value * factor + eps) / factor;
  }
  function clampTermKey$2(n) {
    return Math.min(Math.max(Math.round(n), 3), 15);
  }
  let _referenceDate = null;
  function setReferenceDate(value) {
    _referenceDate = value ? new Date(value) : null;
  }
  function referenceDate() {
    return _referenceDate ? new Date(_referenceDate) : /* @__PURE__ */ new Date();
  }
  class PolicyCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.expenseTable = config.expenseTable;
      this.freqAdj = config.frequencyAdjustment;
      this.surrenderPenalty = config.surrenderPenalty;
      this.annuityExpense = config.annuityExpense;
    }
    // ─── Утилиты ────────────────────────────────────────────────────────────────
    /**
     * ⚠️ ДАТА РАСЧЁТА БЕРЁТСЯ ИЗ referenceDate(), А НЕ ИЗ `new Date()` НАПРЯМУЮ.
     * По умолчанию это одно и то же — сегодняшний день, и на сайте поведение
     * не меняется. Но у расчёта появился ВТОРОЙ потребитель — заявление НСЖ
     * через GraalJS, — и его тестам нужна ЗАФИКСИРОВАННАЯ дата: иначе возраст
     * застрахованного, а с ним и все ожидаемые суммы, зависели бы от дня прогона.
     * Ставится дата в api.calculate() на время одного расчёта и тут же снимается.
     */
    static calculateAge(dob, ref = referenceDate()) {
      const [y, m, d] = dob.split("-").map(Number);
      let age = ref.getFullYear() - y;
      if (ref.getMonth() + 1 < m || ref.getMonth() + 1 === m && ref.getDate() < d) {
        age -= 1;
      }
      return age;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    /**
     * Saqtau Senim:
     *   G6 = N (нагрузка от премий) при сроке n
     *   G7 = O (нагрузка от страховой суммы) при сроке n
     *   G10 = ROUNDUP(M, 2) — единовременная аквизиция при сроке n
     *   При t > 1 (рассрочка):
     *       G2 = ROUNDUP(K[t], 2)
     *       G3 = ROUNDUP(L[t], 2)
     *   При t = 1 (единовр.): G2 = G3 = G10
     */
    _getExpenses(n, t) {
      const en = this.expenseTable[clampTermKey$2(n)];
      const G6 = en.N, G7 = en.O;
      const g10 = Math.ceil(en.M * 100) / 100;
      if (t === 1) {
        return { G2: g10, G3: 0, G6, G7, G8: this.surrenderPenalty };
      }
      const et = this.expenseTable[clampTermKey$2(t)];
      const G2 = Math.ceil(et.K * 100) / 100;
      const G3 = Math.ceil(et.L * 100) / 100;
      return { G2, G3, G6, G7, G8: this.surrenderPenalty };
    }
    _getRate(frequency, term) {
      return this.engine.getInterestRate(frequency, term);
    }
    // ─── Актуарные значения ──────────────────────────────────────────────────────
    _actuarialValues(comm, x, n, t) {
      const Dx = comm.Dx(x);
      const Dxn = comm.Dx(x + n);
      const Dx1 = comm.Dx(x + 1);
      const Mx = comm.Mx(x);
      const Mxn = comm.Mx(x + n);
      const Nx = comm.Nx(x);
      const Nxn = comm.Nx(x + n);
      const Nxt = comm.Nx(x + t);
      const Ax_n = Dx > 0 ? (Mx - Mxn + Dxn) / Dx : 0;
      const ax_n = Dx > 0 ? (Nx - Nxn) / Dx : 0;
      const ax_t = Dx > 0 ? (Nx - Nxt) / Dx : 0;
      const NP = ax_t > 0 ? Ax_n / ax_t : 0;
      return { Dx, Dxn, Dx1, Mx, Mxn, Nx, Nxn, Nxt, Ax_n, ax_n, ax_t, NP };
    }
    // ─── Брутто-ставка ───────────────────────────────────────────────────────────
    calcGrossPremiumRate(x, n, t, gender, frequency, kMult = 1, lAdd = 0) {
      const rate = this._getRate(frequency, n);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const vals = this._actuarialValues(comm, x, n, t);
      const expenses = this._getExpenses(n, t);
      const { G2, G3, G6, G7 } = expenses;
      const { Ax_n, ax_n, ax_t, Dx, Dx1 } = vals;
      const numerator = Ax_n + G7 * ax_n;
      const denominator = ax_t - G6 * ax_t - (G2 + G3 * Dx1 / Dx);
      const BP = denominator > 0 ? numerator / denominator : 0;
      return { ...vals, ...expenses, BP, NP: vals.NP, interestRate: rate };
    }
    // ─── Расчёт премии по заданной СС ────────────────────────────────────────────
    calculatePremium(dob, gender, term, frequency, sumAssured, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: BP,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Расчёт СС по заданной премии ────────────────────────────────────────────
    calculateSumAssured(dob, gender, term, frequency, premium, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      let sumAssured;
      if (frequency === "single") {
        sumAssured = BP > 0 ? premium / BP : 0;
      } else {
        sumAssured = BP > 0 ? premium / (BP * freqFactor) : 0;
      }
      sumAssured = Math.round(sumAssured * 100) / 100;
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: BP,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Обратный расчёт с учётом райдеров (3-фазный солвер из engine.js) ───────
    calculateSumAssuredWithRiders(dob, gender, term, frequency, totalPremium, ridersCalc, saLinkedKeys, fixedRiders, hasWaiver = false, kMult = 1, lAdd = 0) {
      if (!totalPremium || !term) {
        return this.calculateSumAssured(dob, gender, term, frequency, 0, kMult, lAdd);
      }
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP: bpRate, NP, interestRate } = vals;
      if (!bpRate) {
        return this.calculateSumAssured(dob, gender, term, frequency, 0, kMult, lAdd);
      }
      const freqFactor = this._freqFactor(frequency);
      let saLinkedTariffSum = 0;
      for (const rk of saLinkedKeys) {
        saLinkedTariffSum += this._getSimpleRiderGrossTariff(rk);
      }
      const j6 = (() => {
        var _a;
        const rcDis = ((_a = this.config.riders) == null ? void 0 : _a.disability_accident_lumpsum) ?? {};
        const bt = rcDis.tariff ?? 0;
        return roundHalfUp(bt * (1 + (rcDis.expenses ?? 0)) / (1 - (rcDis.acquisition ?? 0)), 4);
      })();
      const waiverActive = hasWaiver && frequency !== "single" && t > 1 && term > 1;
      let fixedTotal = 0;
      for (const [rk, rs] of fixedRiders) {
        const riderSum = parseFloat(rs);
        if (riderSum > 0) {
          if (rk === "critical_illness") {
            const r = ridersCalc.calculateCIRider(x, term, t, gender, riderSum, frequency);
            fixedTotal += r.riderPremium;
          } else {
            const r = ridersCalc.calculateSimpleRider(rk, riderSum, term, frequency);
            fixedTotal += r.riderPremium;
          }
        }
      }
      const waiverPremium = (sa) => {
        if (!waiverActive) return 0;
        const annualPayment = roundHalfUp(bpRate * sa);
        let rSum = 0;
        for (let k = 0; k < term - 1; k++) {
          const remaining = term - 1 - k;
          rSum += roundHalfUp(remaining * annualPayment * j6);
        }
        return roundHalfUp(rSum / (term - 1) * freqFactor);
      };
      const tpSmooth = (sa) => {
        const main = frequency === "single" ? bpRate * sa : bpRate * sa * freqFactor;
        let linked = 0;
        for (const rk of saLinkedKeys) {
          if (rk === "premium_waiver") continue;
          linked += ridersCalc.calculateSimpleRider(rk, sa, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal + waiverPremium(sa);
      };
      const tpRound = (sa) => {
        const sac = roundHalfUp(sa);
        const main = frequency === "single" ? roundHalfUp(bpRate * sac) : roundHalfUp(bpRate * sac * freqFactor);
        let linked = 0;
        for (const rk of saLinkedKeys) {
          if (rk === "premium_waiver") continue;
          linked += ridersCalc.calculateSimpleRider(rk, sac, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal + waiverPremium(sac);
      };
      let saEst = frequency === "single" ? totalPremium / bpRate * 2 : totalPremium / (bpRate * freqFactor) * 2;
      let saLo = 0, saHi = saEst;
      while (tpSmooth(saHi) < totalPremium) {
        saHi *= 2;
        if (saHi > 1e15) break;
      }
      for (let iter = 0; iter < 300; iter++) {
        const mid = (saLo + saHi) / 2;
        if (tpSmooth(mid) < totalPremium) saLo = mid;
        else saHi = mid;
        if (saHi - saLo < 1e-6) break;
      }
      const saSmooth = (saLo + saHi) / 2;
      const pwMult = waiverActive ? j6 * term / 2 : 0;
      const totalRate = waiverActive ? (bpRate * (1 + pwMult) + saLinkedTariffSum) * freqFactor : (bpRate + saLinkedTariffSum) * (frequency === "single" ? 1 : freqFactor);
      const saCont = totalRate > 0 ? (totalPremium - fixedTotal) / totalRate : saSmooth;
      let bestSA = saSmooth;
      let bestDiff = Math.abs(tpRound(saSmooth) - totalPremium);
      const candidates = [];
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saSmooth) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saSmooth + d);
      candidates.push(saCont);
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saCont) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saCont + d);
      for (const sa of candidates) {
        if (sa <= 0) continue;
        const diff = Math.abs(tpRound(sa) - totalPremium);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSA = sa;
        }
      }
      const sumAssured = Math.round(bestSA * 100) / 100;
      const annualPremium = roundHalfUp(bpRate * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(bpRate * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: bpRate,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    _getSimpleRiderGrossTariff(riderKey) {
      var _a;
      const rc = ((_a = this.config.riders) == null ? void 0 : _a[riderKey]) ?? {};
      if (rc.type) return 0;
      const bt = rc.tariff ?? 0;
      return roundHalfUp(bt * (1 + (rc.expenses ?? 0)) / (1 - (rc.acquisition ?? 0)), 4);
    }
    // ─── Таблица резервов ─────────────────────────────────────────────────────────
    calculateReserves(dob, gender, term, frequency, sumAssured, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const rate = this._getRate(frequency, term);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const base = this._actuarialValues(comm, x, term, t);
      const expenses = this._getExpenses(term, t);
      const { G2, G3, G6, G7, G8 } = expenses;
      const numerator = base.Ax_n + G7 * base.ax_n;
      const denominator = base.ax_t - G6 * base.ax_t - (G2 + G3 * base.Dx1 / base.Dx);
      const BP = denominator > 0 ? numerator / denominator : 0;
      const Mxn = comm.Mx(x + term);
      const Dxn = comm.Dx(x + term);
      const Nxn = comm.Nx(x + term);
      const Nxt = comm.Nx(x + t);
      const reserves = [];
      for (let k = 1; k <= term; k++) {
        const xk = x + k;
        const Dxk = comm.Dx(xk);
        if (Dxk === 0) {
          reserves.push({
            year: k,
            age: xk,
            reserveRate: 0,
            surrenderRate: 0,
            reserve: 0,
            surrender: 0,
            reducedSA: 0
          });
          continue;
        }
        const Mxk = comm.Mx(xk);
        const Nxk = comm.Nx(xk);
        const Ax_n_k = (Mxk - Mxn + Dxn) / Dxk;
        const ax_n_k = (Nxk - Nxn) / Dxk;
        const ax_t_k = k < t ? (Nxk - Nxt) / Dxk : 0;
        const alpha_k = k === 1 && t > 1 ? G3 : 0;
        const reserveRate = Ax_n_k + G7 * ax_n_k - BP * (ax_t_k - G6 * ax_t_k - alpha_k);
        const surrenderRate = reserveRate - (1 - reserveRate) * G8;
        const reserve = reserveRate * sumAssured;
        let surrender = Math.max(surrenderRate * sumAssured, 0);
        if (k === term) surrender = sumAssured;
        const reducedSA = Ax_n_k > 0 ? roundHalfUp(surrender / Ax_n_k) : 0;
        reserves.push({
          year: k,
          age: xk,
          Ax_n_k,
          ax_n_k,
          ax_t_k,
          alpha_k,
          reserveRate,
          surrenderRate,
          reserve: Math.round(reserve * 100) / 100,
          surrender: Math.round(surrender * 100) / 100,
          reducedSA
        });
      }
      return reserves;
    }
    // ─── Аннуитет ─────────────────────────────────────────────────────────────────
    calculateAnnuity(x, n, sumAssured, annuityFrequency = "annual", annuityTerm = 0, guaranteedPeriod = 0, gender = "male", frequency = "annual", term = n, kMult = 1, lAdd = 0) {
      if (annuityTerm <= 0) {
        return {
          annuityPayment: 0,
          annuityFactor: 0,
          annuityFrequency,
          annuityTerm,
          guaranteedPeriod
        };
      }
      const i = this._getRate(frequency, term);
      const freqMap = { annual: 1, semiannual: 2, quarterly: 4, monthly: 12 };
      const m = freqMap[annuityFrequency] ?? 1;
      const d_m = Math.pow(1 + i, 1 / m) - 1;
      const v_m = d_m > -1 ? 1 / (1 + d_m) : 0;
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, i);
      const Dxn = comm.Dx(x + n);
      if (Dxn === 0 || d_m <= 0) {
        return {
          annuityPayment: 0,
          annuityFactor: 0,
          annuityFrequency,
          annuityTerm,
          guaranteedPeriod
        };
      }
      const gp = guaranteedPeriod;
      const nAnn = annuityTerm;
      const guaranteedPart = gp > 0 ? (1 - Math.pow(v_m, gp * m)) / (v_m * d_m) : 0;
      const Nxn_gp = comm.Nx(x + n + gp);
      const Nxn_ann = comm.Nx(x + n + nAnn);
      const Dxn_gp = comm.Dx(x + n + gp);
      const Dxn_ann = comm.Dx(x + n + nAnn);
      const lifePart = m * ((Nxn_gp - Nxn_ann) / Dxn - (m - 1) / (2 * m) * (Dxn_gp - Dxn_ann) / Dxn);
      const addExpense = nAnn === 1 && m === 1 ? 0 : this.annuityExpense;
      const aFactor = (guaranteedPart + lifePart) * (1 + addExpense);
      const annuityPayment = aFactor > 0 ? roundHalfUp(sumAssured / aFactor) : 0;
      return {
        annuityPayment,
        annuityFactor: aFactor,
        annuityFrequency,
        annuityTerm,
        guaranteedPeriod,
        guaranteedPart,
        lifePart,
        annuityExpense: addExpense
      };
    }
    // ─── Полный расчёт ────────────────────────────────────────────────────────────
    fullCalculation(params, ridersCalc = null) {
      const {
        dob,
        gender,
        term,
        frequency,
        mode = "sa_to_premium",
        annuityFrequency = "annual",
        annuityTerm = 0,
        guaranteedPeriod = 0,
        saLinkedKeys = [],
        fixedRiders = [],
        hasWaiver = false,
        kMult = 1,
        lAdd = 0
      } = params;
      let result, sumAssured;
      if (mode === "sa_to_premium") {
        result = this.calculatePremium(
          dob,
          gender,
          term,
          frequency,
          params.sumAssured,
          kMult,
          lAdd
        );
        sumAssured = params.sumAssured;
      } else {
        if (ridersCalc && (saLinkedKeys.length > 0 || fixedRiders.length > 0 || hasWaiver)) {
          result = this.calculateSumAssuredWithRiders(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            ridersCalc,
            saLinkedKeys,
            fixedRiders,
            hasWaiver,
            kMult,
            lAdd
          );
        } else {
          result = this.calculateSumAssured(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            kMult,
            lAdd
          );
        }
        sumAssured = result.sumAssured;
      }
      const reserves = this.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        sumAssured,
        kMult,
        lAdd
      );
      const x = PolicyCalculator.calculateAge(dob);
      const annuity = this.calculateAnnuity(
        x,
        term,
        sumAssured,
        annuityFrequency,
        annuityTerm,
        guaranteedPeriod,
        gender,
        frequency,
        term,
        kMult,
        lAdd
      );
      return { ...result, reserves, annuity, annuityPayment: annuity.annuityPayment };
    }
  }
  function clampTermKey$1(n) {
    return Math.min(Math.max(Math.round(n), 3), 15);
  }
  class RidersCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.ridersConfig = config.riders ?? {};
      this.freqAdj = config.frequencyAdjustment;
      this.expenseTable = config.expenseTable;
      this.surrenderPenalty = config.surrenderPenalty;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    /**
     * Нагрузки G2/G3/G6/G7 — те же, что в основном расчёте (для CI-райдера).
     *   G6/G7 — по сроку n
     *   G2/G3 — по сроку уплаты t (или M при t=1)
     */
    _getExpenses(n, t) {
      const en = this.expenseTable[clampTermKey$1(n)];
      const G6 = en.N, G7 = en.O;
      const g10 = Math.ceil(en.M * 100) / 100;
      if (t === 1) return { G2: g10, G3: 0, G6, G7 };
      const et = this.expenseTable[clampTermKey$1(t)];
      return {
        G2: Math.ceil(et.K * 100) / 100,
        G3: Math.ceil(et.L * 100) / 100,
        G6,
        G7
      };
    }
    // ─── Простой доп (SA-linked или fixed-sum) ────────────────────────────────
    /**
     * Эталон: лист «Расчёты по допам», ячейки B6/F6/J6 и т.п.:
     *   single: gross_tariff = ROUND( (tariff × n × kMult + lAdd) × (1+e)/(1-q), 4 )
     *   другое: gross_tariff = ROUND( (tariff       × kMult + lAdd) × (1+e)/(1-q), 4 )
     *   premium = ROUND( gross_tariff × riderSum × freqFactor, 0 )
     *
     * ВАЖНО: для single Excel умножает базовый тариф на n ВНУТРИ скобки ROUND до 4 знаков,
     * а не после — иначе расхождения 0.01% на тарифе превращаются в десятки тенге.
     */
    calculateSimpleRider(riderName, riderSum, term, frequency, kMultArg = 1, lAdd = 0) {
      const rc = this.ridersConfig[riderName] ?? {};
      const baseTariff = rc.tariff ?? 0;
      const expenseRate = rc.expenses ?? 0;
      const acquisition = rc.acquisition ?? 0;
      const kMult = (rc.kMult ?? 1) * kMultArg;
      const tariffForGross = frequency === "single" ? baseTariff * term : baseTariff;
      const grossTariff = roundHalfUp(
        (tariffForGross * kMult + lAdd) * (1 + expenseRate) / (1 - acquisition),
        4
      );
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = grossTariff * riderSum;
      const riderPremium = roundHalfUp(annualPremium * freqFactor);
      return {
        riderName,
        baseTariff,
        grossTariff,
        riderSum,
        annualPremium: Math.round(annualPremium * 100) / 100,
        riderPremium,
        frequency
      };
    }
    // ─── Освобождение от уплаты взносов (premium waiver) ───────────────────────
    /**
     * Премия за освобождение от уплаты взносов при инвалидности от НС.
     *
     *   J6 = ROUND(disability.tariff × (1+exp) / (1−acq), 4)
     *   P[k] = ROUND(BP_main × SA, 0)        для k = 0..n-1
     *   Q[k] = SUM(P[k+1] .. P[n-1])
     *   R[k] = ROUND(Q[k] × J6, 0)
     *   waiver_premium = ROUND( SUM(R) / (n-1) × freqFactor, 0 )
     *
     * При frequency='single' или t≤1 — премия 0.
     */
    calculateWaiverRider(x, n, t, gender, sumAssured, BPMain, frequency, kMult = 1, lAdd = 0) {
      if (frequency === "single" || t <= 1 || n <= 1) {
        return {
          riderName: "premium_waiver",
          riderPremium: 0,
          annualPremium: 0,
          grossTariffDis: 0,
          frequency
        };
      }
      const rcDis = this.ridersConfig.disability_accident_lumpsum ?? {};
      const j6 = roundHalfUp(
        (rcDis.tariff * kMult + lAdd) * (1 + (rcDis.expenses ?? 0)) / (1 - (rcDis.acquisition ?? 0)),
        4
      );
      const annualPayment = roundHalfUp(BPMain * sumAssured);
      let rSum = 0;
      for (let k = 0; k < n - 1; k++) {
        const remaining = n - 1 - k;
        const qk = remaining * annualPayment;
        rSum += roundHalfUp(qk * j6);
      }
      const freqFactor = this._freqFactor(frequency);
      const riderPremium = roundHalfUp(rSum / (n - 1) * freqFactor);
      const annualPremium = Math.round(rSum / (n - 1) * 100) / 100;
      return {
        riderName: "premium_waiver",
        grossTariffDis: j6,
        annualPayment,
        riderPremium,
        annualPremium,
        frequency
      };
    }
    // ─── Критические заболевания (CI, double-decrement) ───────────────────────
    /**
     * Премия по CI.
     *
     *   A_ci = Σ_{k=0..n-1} D_ci(x+k)/D_ci(x) × q_ci(x+k)
     *   ax_n = (N_ci(x) − N_ci(x+n)) / D_ci(x)
     *   ax_t = (N_ci(x) − N_ci(x+t)) / D_ci(x)
     *   BP_ci = ROUND( (A_ci + G7×ax_n) / (ax_t − G6×ax_t − (G2 + G3×D_ci(x+1)/D_ci(x))), 4 )
     */
    calculateCIRider(x, n, t, gender, ciSum, frequency, kMult = 1, lAdd = 0) {
      const rate = this.engine.getInterestRate(frequency, n);
      const ciTable = this.engine.getCITable(gender, rate);
      const { G2, G3, G6, G7 } = this._getExpenses(n, t);
      const Dx_ci = ciTable.Dx(x);
      if (Dx_ci === 0) {
        return {
          riderName: "critical_illness",
          riderPremium: 0,
          annualPremium: 0,
          BP_ci: 0,
          ciSum,
          frequency
        };
      }
      const Nx_ci = ciTable.Nx(x);
      const Nxn_ci = ciTable.Nx(x + n);
      const Nxt_ci = ciTable.Nx(x + t);
      const Dx1_ci = ciTable.Dx(x + 1);
      const ciRates = this.engine.getCIRatesPer1000(gender);
      let A_ci = 0;
      for (let k = 0; k < n; k++) {
        const ageK = x + k;
        const qCi = (ciRates[ageK] ?? 0) / 1e3;
        A_ci += ciTable.Dx(ageK) / Dx_ci * qCi;
      }
      const ax_n = (Nx_ci - Nxn_ci) / Dx_ci;
      const ax_t = (Nx_ci - Nxt_ci) / Dx_ci;
      const numerator = A_ci + G7 * ax_n;
      const denominator = ax_t - G6 * ax_t - (G2 + G3 * Dx1_ci / Dx_ci);
      let BP_ci = denominator > 0 ? numerator / denominator : 0;
      BP_ci = roundHalfUp(BP_ci, 4);
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = BP_ci * ciSum;
      const riderPremium = frequency === "single" ? roundHalfUp(annualPremium) : roundHalfUp(BP_ci * ciSum * freqFactor);
      return {
        riderName: "critical_illness",
        BP_ci,
        A_ci,
        ax_n,
        ax_t,
        riderSum: ciSum,
        annualPremium: Math.round(annualPremium * 100) / 100,
        riderPremium,
        frequency
      };
    }
    // ─── Расчёт всех выбранных допов ──────────────────────────────────────────
    /**
     * @param {Object} params
     * @param {number} params.x
     * @param {number} params.n        — срок договора
     * @param {number} params.t        — срок уплаты взносов
     * @param {string} params.gender
     * @param {string} params.frequency
     * @param {number} params.sumAssured
     * @param {number} params.BPMain   — брутто-ставка по основному покрытию (для waiver)
     * @param {Object} params.ridersSelection — { riderName: { enabled, sum } }
     */
    calculateAllRiders(params) {
      const {
        x,
        n,
        t,
        gender,
        frequency,
        sumAssured,
        BPMain = 0,
        ridersSelection = {},
        kMult = 1,
        lAdd = 0
      } = params;
      const results = {};
      let totalRiderPremium = 0;
      const saLinkedRiders = [
        "accidental_death",
        "traffic_death",
        "disability_any_lumpsum",
        "disability_accident_lumpsum"
      ];
      for (const riderName of saLinkedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? sumAssured;
          const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
          results[riderName] = r;
          totalRiderPremium += r.riderPremium;
        }
      }
      const fixedRiders = [
        "trauma",
        "trauma_extra",
        "temporary_disability",
        "hospitalization"
      ];
      for (const riderName of fixedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? 0;
          if (riderSum > 0) {
            const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
            results[riderName] = r;
            totalRiderPremium += r.riderPremium;
          }
        }
      }
      const ciSel = ridersSelection.critical_illness ?? {};
      if (ciSel.enabled) {
        const ciSum = ciSel.sum ?? 0;
        if (ciSum > 0) {
          const r = this.calculateCIRider(x, n, t, gender, ciSum, frequency, kMult, lAdd);
          results.critical_illness = r;
          totalRiderPremium += r.riderPremium;
        }
      }
      const pwSel = ridersSelection.premium_waiver ?? {};
      if (pwSel.enabled) {
        const r = this.calculateWaiverRider(x, n, t, gender, sumAssured, BPMain, frequency, kMult, lAdd);
        results.premium_waiver = r;
        totalRiderPremium += r.riderPremium;
      }
      return { riders: results, totalRiderPremium };
    }
  }
  function clampTermKey(n) {
    return Math.min(Math.max(Math.round(n), 3), 15);
  }
  function getG6G7(config, n) {
    const en = config.expenseTable[clampTermKey(n)];
    return { G6: en.N, G7: en.O };
  }
  function getG2G3(config, n, isSingle) {
    if (isSingle) {
      const g10 = Math.ceil(config.expenseTable[clampTermKey(n)].M * 100) / 100;
      return { G2: g10, G3: 0 };
    }
    const en = config.expenseTable[clampTermKey(n)];
    return {
      G2: Math.ceil(en.K * 100) / 100,
      G3: Math.ceil(en.L * 100) / 100
    };
  }
  const SA_LINKED_KEYS$1 = [
    "accidental_death",
    "traffic_death",
    "disability_any_lumpsum",
    "disability_accident_lumpsum"
  ];
  const FIXED_SUM_KEYS$1 = [
    "trauma",
    "trauma_extra",
    "temporary_disability",
    "hospitalization"
  ];
  function calculateIndexationSchedule(params) {
    var _a, _b;
    const {
      dob,
      gender,
      term,
      frequency = "single",
      initialSumAssured,
      indexRate,
      baseDate = /* @__PURE__ */ new Date(),
      engine,
      config = PRODUCT_CONFIG,
      // Опционально: проброс выбранных рейдеров для расчёта ПОЛНОЙ премии
      ridersSelection = null,
      ridersCalc = null
    } = params;
    if (!engine) throw new Error("calculateIndexationSchedule: engine is required");
    if (!dob || !gender || !term || !initialSumAssured) return [];
    if (indexRate < 0 || indexRate > 1) return [];
    const isSingle = frequency === "single";
    const baseAge = PolicyCalculator.calculateAge(dob);
    const freqAdj = config.frequencyAdjustment ?? {};
    const freqFactor = isSingle ? 1 : freqAdj[frequency] ?? 1;
    const surrenderPenalty = config.surrenderPenalty;
    const rate = engine.getInterestRate(frequency, term);
    const comm = engine.getCommutationTable(gender, 1, 0, rate);
    const D = (a) => comm.Dx(a);
    const N = (a) => comm.Nx(a);
    const M = (a) => comm.Mx(a);
    const Dxn = D(baseAge + term);
    const Nxn = N(baseAge + term);
    const Mxn = M(baseAge + term);
    const NxtO = N(baseAge + (isSingle ? 1 : term));
    const A_ = (k) => {
      const d = D(baseAge + k);
      return d > 0 ? (M(baseAge + k) - Mxn + Dxn) / d : 0;
    };
    const aN_ = (k) => {
      const d = D(baseAge + k);
      return d > 0 ? (N(baseAge + k) - Nxn) / d : 0;
    };
    const aT_ = (k) => {
      const d = D(baseAge + k);
      return d > 0 ? Math.max(0, (N(baseAge + k) - NxtO) / d) : 0;
    };
    const { G6, G7 } = getG6G7(config, term);
    const rawG2G3 = getG2G3(config, term, isSingle);
    const rows = [];
    const maxM = term - 1;
    let fixedRidersPremium0 = 0;
    if (ridersSelection && ridersCalc) {
      const t0 = isSingle ? 1 : term;
      for (const rk of FIXED_SUM_KEYS$1) {
        const sel = ridersSelection[rk];
        if ((sel == null ? void 0 : sel.enabled) && (sel.sum ?? 0) > 0) {
          fixedRidersPremium0 += ridersCalc.calculateSimpleRider(rk, sel.sum, term, frequency).riderPremium;
        }
      }
      const ciSel = ridersSelection.critical_illness;
      if ((ciSel == null ? void 0 : ciSel.enabled) && (ciSel.sum ?? 0) > 0) {
        fixedRidersPremium0 += ridersCalc.calculateCIRider(baseAge, term, t0, gender, ciSel.sum, frequency).riderPremium;
      }
    }
    let Vx = 0;
    for (let m = 0; m <= maxM; m++) {
      const ageM = baseAge + m;
      const remainingTerm = term - m;
      if (remainingTerm < 1) break;
      if (ageM + remainingTerm > (config.maxExitAge ?? 70)) {
        break;
      }
      const saM = initialSumAssured * Math.pow(1 + indexRate, m);
      const G2 = m >= 1 ? 0 : rawG2G3.G2;
      const G3 = m >= 2 ? 0 : rawG2G3.G3;
      const Dx = D(ageM);
      const F1 = A_(m);
      const F2 = aN_(m);
      const F3 = isSingle ? Dx > 0 ? (N(ageM) - N(ageM + 1)) / Dx : 0 : F2;
      const den = F3 - G6 * F3 - (G2 + G3 * D(baseAge + 1) / Dx);
      const BP = den > 0 ? (F1 + G7 * F2) / den : 0;
      const denF9 = F1 + G7 * F2;
      const F9 = m > 0 && denF9 > 0 ? roundHalfUp(Vx / denF9) : 0;
      const mainPremium = roundHalfUp(BP * (saM - F9) * freqFactor);
      let ridersPremium = fixedRidersPremium0;
      if (ridersSelection && ridersCalc) {
        const tCur = isSingle ? 1 : remainingTerm;
        for (const rk of SA_LINKED_KEYS$1) {
          if ((_a = ridersSelection[rk]) == null ? void 0 : _a.enabled) {
            ridersPremium += ridersCalc.calculateSimpleRider(rk, saM, remainingTerm, frequency).riderPremium;
          }
        }
        if ((_b = ridersSelection.premium_waiver) == null ? void 0 : _b.enabled) {
          ridersPremium += ridersCalc.calculateWaiverRider(ageM, remainingTerm, tCur, gender, saM, BP, frequency).riderPremium;
        }
      }
      const premium = mainPremium + ridersPremium;
      const k = m + 1;
      const alfa = k === 1 ? G3 : 0;
      const Ak = A_(k);
      const Irate = Ak + G7 * aN_(k) - BP * (aT_(k) * (1 - G6) - alfa);
      const VxNext = roundHalfUp(Irate * (saM - F9) + F9 * Ak);
      const Lrate = Irate - (1 - Irate) * surrenderPenalty;
      const Jres = F9 * Ak;
      const Kres = Jres - (F9 - Jres) * surrenderPenalty;
      const reserve = Math.max(VxNext, 0);
      const surrender = remainingTerm === 1 ? saM : Math.max(roundHalfUp(Math.max(Lrate, 0) * (saM - F9) + Kres), 0);
      const reducedSA = Ak > 0 ? roundHalfUp(surrender / Ak) : 0;
      const date = new Date(baseDate.getTime());
      date.setFullYear(date.getFullYear() + m);
      const dateEnd = new Date(date.getTime());
      dateEnd.setFullYear(dateEnd.getFullYear() + 1);
      rows.push({
        year: m,
        date: date.toISOString().slice(0, 10),
        dateEnd: dateEnd.toISOString().slice(0, 10),
        age: ageM,
        remainingTerm,
        sumAssured: Math.round(saM * 100) / 100,
        mainPremium,
        ridersPremium,
        premium,
        BP_rate: BP,
        G2,
        G3,
        G6,
        G7,
        reserve: Math.round(reserve * 100) / 100,
        surrender: Math.round(surrender * 100) / 100,
        reducedSA
      });
      Vx = VxNext;
    }
    return rows;
  }
  const GROUP1 = ["accidental_death", "traffic_death"];
  const GROUP2 = ["premium_waiver", "disability_any_lumpsum", "disability_accident_lumpsum"];
  const GROUP3 = ["trauma", "trauma_extra", "temporary_disability", "hospitalization", "critical_illness"];
  const ALLOWED_RIDERS = [...GROUP1, ...GROUP2, ...GROUP3];
  const SA_LINKED_KEYS = [
    "accidental_death",
    "traffic_death",
    "disability_any_lumpsum",
    "disability_accident_lumpsum"
  ];
  const FIXED_SUM_KEYS = [
    "trauma",
    "trauma_extra",
    "temporary_disability",
    "hospitalization",
    "critical_illness"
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
  function getProductConfig() {
    return PRODUCT_CONFIG;
  }
  function validate(inputs) {
    return withReferenceDate(inputs, () => validateInner(inputs));
  }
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
      guaranteedPeriod
    } = inputs;
    const {
      minTerm,
      maxTerm,
      maxExitAge,
      minAge,
      minPremium,
      maxAnnuityTerm,
      maxAnnuityEndAge
    } = PRODUCT_CONFIG;
    const age = dob ? PolicyCalculator.calculateAge(dob) : null;
    if (!dob) {
      errors.push({ code: "dobRequired" });
    } else {
      if (age < 0) {
        errors.push({ code: "dobInvalid" });
      } else if (age < minAge) {
        errors.push({ code: "minAge", params: { age, min: minAge } });
      } else if (age + minTerm > maxExitAge) {
        errors.push({ code: "ageTooHigh", params: { age, maxAge: maxExitAge - minTerm, max: maxExitAge } });
      }
      const exitAge = age + (term || 0);
      if (term && exitAge > maxExitAge) {
        errors.push({ code: "exitAgeExceeds", params: { exitAge, max: maxExitAge } });
      }
    }
    if (!gender || !["male", "female"].includes(gender)) {
      errors.push({ code: "genderRequired" });
    }
    if (!term || term < minTerm || term > maxTerm) {
      errors.push({ code: "termRange", params: { min: minTerm, max: maxTerm } });
    }
    if (!frequency) {
      errors.push({ code: "frequencyRequired" });
    }
    if (mode === "sa_to_premium") {
      if (!sumAssured || sumAssured <= 0) {
        errors.push({ code: "sumAssuredRequired" });
      }
    } else if (!premium || premium <= 0) {
      errors.push({ code: "premiumRequired" });
    }
    if (mode === "premium_to_sa" && frequency && frequency !== "single") {
      const min = (minPremium == null ? void 0 : minPremium[frequency]) ?? 0;
      if (min > 0 && premium && premium < min) {
        errors.push({ code: "minPremium", params: { frequency, min } });
      }
    }
    if (enableAnnuity) {
      if (!annuityFrequency) errors.push({ code: "annuityFrequencyRequired" });
      if (!annuityTerm || annuityTerm <= 0) errors.push({ code: "annuityTermRequired" });
      if (guaranteedPeriod === void 0 || guaranteedPeriod === null || guaranteedPeriod < 0) {
        errors.push({ code: "guaranteedPeriodRequired" });
      }
      if ((annuityTerm || 0) > 0 && guaranteedPeriod > annuityTerm) {
        errors.push({ code: "guaranteedPeriodMax" });
      }
      if (maxAnnuityTerm && annuityTerm > maxAnnuityTerm) {
        errors.push({ code: "annuityTermMax", params: { max: maxAnnuityTerm } });
      }
      if (maxAnnuityEndAge && age !== null && age >= 0 && term > 0 && annuityTerm > 0) {
        const exitAge = age + term;
        const endAge = exitAge + annuityTerm;
        if (exitAge >= maxAnnuityEndAge) {
          errors.push({ code: "annuityNotAvailable", params: { exitAge, max: maxAnnuityEndAge } });
        } else if (endAge > maxAnnuityEndAge) {
          errors.push({
            code: "annuityEndAgeExceeds",
            params: { endAge, max: maxAnnuityEndAge, maxTerm: maxAnnuityEndAge - exitAge }
          });
        }
      }
    }
    return errors;
  }
  function calculate(inputs) {
    return withReferenceDate(inputs, () => calculateInner(inputs));
  }
  function calculateInner(inputs) {
    var _a;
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
      mode = "sa_to_premium",
      sumAssured,
      premium,
      enableAnnuity = false,
      annuityFrequency = "annual",
      annuityTerm = 0,
      guaranteedPeriod = 0,
      enableIndexation = false,
      indexRate = 6,
      // в процентах: 6 == 6 % (ставка фиксированная, выбора в UI нет)
      riders: ridersSelection = {},
      kMult = 1,
      lAdd = 0
    } = inputs;
    const allowedRidersSelection = Object.fromEntries(
      Object.entries(ridersSelection).filter(([key]) => ALLOWED_RIDERS.includes(key))
    );
    const effectiveAnnuityTerm = enableAnnuity ? annuityTerm : 0;
    const effectiveGuaranteedPeriod = enableAnnuity ? guaranteedPeriod : 0;
    const x = PolicyCalculator.calculateAge(dob);
    const t = frequency === "single" ? 1 : term;
    const saLinkedKeys = SA_LINKED_KEYS.filter((k) => {
      var _a2;
      return (_a2 = allowedRidersSelection[k]) == null ? void 0 : _a2.enabled;
    });
    const fixedRiders = FIXED_SUM_KEYS.filter((k) => {
      var _a2;
      return (_a2 = allowedRidersSelection[k]) == null ? void 0 : _a2.enabled;
    }).map((k) => [k, allowedRidersSelection[k].sum ?? 0]).filter(([, s]) => s > 0);
    const hasWaiver = !!((_a = allowedRidersSelection.premium_waiver) == null ? void 0 : _a.enabled);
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
      lAdd
    }, ridersCalc);
    let finalResult = baseResult;
    if (mode === "premium_to_sa" && (saLinkedKeys.length > 0 || fixedRiders.length > 0 || hasWaiver)) {
      finalResult = calculator.calculateSumAssuredWithRiders(
        dob,
        gender,
        term,
        frequency,
        premium,
        ridersCalc,
        saLinkedKeys,
        fixedRiders,
        hasWaiver,
        kMult,
        lAdd
      );
      const reserves = calculator.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        finalResult.sumAssured,
        kMult,
        lAdd
      );
      const annuity = calculator.calculateAnnuity(
        x,
        term,
        finalResult.sumAssured,
        annuityFrequency,
        effectiveAnnuityTerm,
        effectiveGuaranteedPeriod,
        gender,
        frequency,
        term,
        kMult,
        lAdd
      );
      finalResult = {
        ...finalResult,
        reserves,
        annuity,
        annuityPayment: annuity.annuityPayment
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
      lAdd
    });
    const totalRiderPremium = ALLOWED_RIDERS.reduce((sum, key) => {
      const rider = finalRidersResult.riders[key];
      return sum + ((rider == null ? void 0 : rider.riderPremium) ?? 0);
    }, 0);
    const totalPremium = finalResult.grossPremium + totalRiderPremium;
    const maturityAmount = finalResult.sumAssured;
    const finalSA = finalResult.sumAssured;
    const postErrs = [];
    const hasRiderOverSA = Object.values(allowedRidersSelection).some(
      (r) => (r == null ? void 0 : r.enabled) && typeof r.sum === "number" && r.sum > finalSA
    );
    if (hasRiderOverSA) postErrs.push({ code: "riderSumExceedsSA" });
    const CHILD_MIN_AGE = 7, CHILD_MAX_AGE = 17, CHILD_MAX_SA = 5e6;
    if (x >= CHILD_MIN_AGE && x <= CHILD_MAX_AGE && finalSA > CHILD_MAX_SA) {
      postErrs.push({
        code: "childMaxSA",
        params: { age: x, min: CHILD_MIN_AGE, max: CHILD_MAX_AGE, sa: CHILD_MAX_SA }
      });
    }
    if (postErrs.length > 0) {
      return { ok: false, errors: postErrs, result: null };
    }
    let indexationSchedule = [];
    if (enableIndexation && finalSA > 0 && indexRate > 0) {
      const { engine: e, ridersCalc: rc } = getEngine();
      indexationSchedule = calculateIndexationSchedule({
        dob,
        gender,
        term,
        frequency,
        initialSumAssured: finalSA,
        indexRate: indexRate / 100,
        engine: e,
        ridersSelection: allowedRidersSelection,
        ridersCalc: rc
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
        calcDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      }
    };
  }
  function calculateJson(inputsJson) {
    let parsed;
    try {
      parsed = JSON.parse(inputsJson);
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "badInput", params: { message: String(e && e.message) } }], result: null });
    }
    try {
      return JSON.stringify(calculate(parsed));
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "internal", params: { message: String(e && e.message) } }], result: null });
    }
  }
  exports.ALLOWED_RIDERS = ALLOWED_RIDERS;
  exports.GROUP1 = GROUP1;
  exports.GROUP2 = GROUP2;
  exports.GROUP3 = GROUP3;
  exports.calculate = calculate;
  exports.calculateJson = calculateJson;
  exports.getProductConfig = getProductConfig;
  exports.validate = validate;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
}({});
