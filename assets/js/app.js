
      const tabs = document.querySelectorAll(".tab");
      const panels = document.querySelectorAll(".tab-panel[data-panel]");
      const subTabs = document.querySelectorAll(".subtab");
      const subPanels = document.querySelectorAll(".tab-panel[data-subpanel]");
      const toast = document.getElementById("toast");
      const stateButtons = Array.from(document.querySelectorAll(".panel-toolbar .btn"));
      const caseToolbar = document.getElementById("caseToolbar");
      const contactModalBody = document.getElementById("contactModalBody");
      const smsContent = document.getElementById("smsContent");
      const smsTarget = document.getElementById("smsTarget");
      const smsTemplate = document.getElementById("smsTemplate");
      const smsPhone = document.getElementById("smsPhone");
      const smsHistoryListEl = document.getElementById("smsHistoryList");
      const callTargetsEl = document.getElementById("callTargets");
      const callPreviewEl = document.getElementById("callPreview");
      const callNumberListEl = document.getElementById("callNumberList");
      const callHistoryListEl = document.getElementById("callHistoryList");
      const callDialpadEl = document.getElementById("callDialpad");
      const callDialedNumberEl = document.getElementById("callDialedNumber");
      const callDialpadHintEl = document.getElementById("callDialpadHint");
      const quickNoteTargetEl = document.getElementById("quickNoteTarget");
      const quickNoteResultEl = document.getElementById("quickNoteResult");
      const quickNoteTextEl = document.getElementById("quickNoteText");
      const callSoftphoneScreenEl = document.getElementById("callSoftphoneScreen");
      const callStatusBannerEl = document.getElementById("callStatusBanner");
      const callElapsedEl = document.getElementById("callElapsed");
      const noteTargetsEl = document.getElementById("noteTargets");
      const noteTargetHintEl = document.getElementById("noteTargetHint");
      const collectionSummaryEl = document.getElementById("collectionSummary");
      const collectionTimelineEl = document.getElementById("collectionTimeline");
      const contactOverview = document.getElementById("contactOverview");
      const callTargets = [
        { key: "本人", label: "本人" },
        { key: "亲属", label: "亲属" },
        { key: "同事", label: "同事" },
        { key: "担保人", label: "担保人" }
      ];
      const contactData = {
        本人: {
          name: "本人",
          number: "18******222",
          lastStatus: "承诺还款",
          lastTime: "2026-06-16 10:20",
          source: "主联系人",
          notes: "刚刚联系，承诺 2026-06-16 23:00 前先还一部分",
          related: "本人",
          nextAction: "2026-06-17 09:00 回访"
        },
        家人: {
          name: "家人",
          number: "15******700",
          lastStatus: "未接",
          lastTime: "2026-06-15 18:10",
          source: "家属号码",
          notes: "多次未接，建议切换时段再拨",
          related: "家人",
          nextAction: "改时段外呼"
        },
        同事: {
          name: "同事",
          number: "enc_01_...482",
          lastStatus: "已失联",
          lastTime: "2026-06-13 09:30",
          source: "工作联系人",
          notes: "号码可疑，暂未获得有效反馈",
          related: "同事",
          nextAction: "短信补触达"
        },
        担保人: {
          name: "担保人",
          number: "13******562",
          lastStatus: "无回应",
          lastTime: "暂无",
          source: "担保关系",
          notes: "还未正式触达，保留为后续联系对象",
          related: "担保人",
          nextAction: "先联系本人"
        }
      };
      const callTargetsMap = {
        本人: [
          { number: "08201234567", label: "主手机号", status: "可呼叫" },
          { number: "08201230001", label: "备用手机号", status: "可呼叫" }
        ],
        亲属: [
          { number: "08134567890", label: "家属号码", status: "未接" },
          { number: "08138889999", label: "亲属备用", status: "无回应" }
        ],
        同事: [
          { number: "08301234567", label: "工作号码", status: "已失联" }
        ],
        担保人: [
          { number: "08139998888", label: "担保人号码", status: "无回应" }
        ]
      };
      const callHistoryMap = {
        本人: [
          { time: "2026-06-16 10:20", text: "已接通，承诺 2026-06-16 23:00 前先还一部分。", result: "承诺还款" },
          { time: "2026-06-15 14:35", text: "催员提醒逾期后尽快处理，客户表示需要确认资金。", result: "跟进中" }
        ],
        亲属: [
          { time: "2026-06-15 18:10", text: "未接，建议晚些再拨。", result: "未接通" },
          { time: "2026-06-13 09:30", text: "联系到家属，反馈客户在外地。", result: "信息补充" }
        ],
        同事: [
          { time: "2026-06-13 09:30", text: "号码已失联，暂未获得有效反馈。", result: "已失联" }
        ],
        担保人: [
          { time: "暂无", text: "尚未正式触达。", result: "待触达" }
        ]
      };
      const smsHistoryMap = {
        本人: [
          { time: "2026-06-16 10:20", template: "还款提醒", phone: "18******222", text: "【还款提醒】您好，当前借据已进入催收阶段，请尽快安排还款。如已处理可忽略本条短信。" }
        ],
        家人: [],
        同事: [],
        担保人: []
      };
      const collectionTimeline = [
        { time: "2026-06-16 10:20", type: "短信", target: "本人", result: "已发送短信", title: "已发送短信", text: "已发送短信，等待本人回拨。" },
        { time: "2026-06-16 09:40", type: "催记", target: "本人", result: "承诺还款", title: "承诺还款", text: "本人承诺 11 点前先还一部分。" },
        { time: "2026-06-15 18:10", type: "外呼", target: "家人", result: "未接通", title: "外呼未接通", text: "家人未接，建议晚些再外呼。" },
        { time: "2026-06-15 14:35", type: "外呼", target: "本人", result: "跟进中", title: "外呼跟进中", text: "催员提醒逾期后尽快处理，客户表示需要确认资金。" },
        { time: "2026-06-13 09:30", type: "外呼", target: "同事", result: "已失联", title: "号码已失联", text: "号码已失联，暂未获得有效反馈。" }
      ];
      const quickNoteTemplates = {
        承诺还款: "已接通，承诺 2026-06-16 23:00 前先处理一部分。",
        跟进中: "正在跟进，等待客户确认回款安排。",
        未接通: "未接通，建议改时段再拨。",
        无还款诚意: "客户暂无明确还款意向，继续施压。",
        本人要账: "客户要求先看账单再回复，继续解释应还金额。",
        投诉: "客户反馈有异议，后续同步主管跟进。"
      };
      let activeCallTarget = "本人";
      let activeCallNumber = "08201234567";
      let activeCallStatus = "待呼出";
      let callDocked = false;
      let callStartedAt = null;
      let callTimerId = null;
      let activeNoteTarget = "本人";
      let quickNoteDirty = false;
      let noteConnectValue = "已接通";
      let noteIntentValue = "承诺还款";
      let noteActionValue = "发送还款链接";
      let activeReductionMode = "loan";
      let activeReductionLoan = "loan1";
      let activeReductionPeriod = "loan1-1";
      let activeReductionPeriods = new Set(["loan1-1", "loan1-2", "loan4-1", "loan4-2"]);
      let mergeReduceDirty = false;
      let reductionCurrency = "USDT";
      let latestActionText = collectionTimeline[0]?.title || "已发送短信";
      let latestActionAt = collectionTimeline[0]?.time || "2026-06-16 10:20";
      const reductionLoanData = {
        loan1: {
          id: "488469689546",
          label: "借据1",
          currency: "ARS",
          amount: "45000.00",
          overdue: "11天",
          periods: [
            { id: "loan1-1", label: "1期", due: "2024-03-21", amount: "22500.00", currency: "ARS", maxReduce: 58.11 },
            { id: "loan1-2", label: "2期", due: "2024-03-28", amount: "22500.00", currency: "ARS", maxReduce: 0 }
          ]
        },
        loan2: {
          id: "488469689547",
          label: "借据2",
          currency: "USDT",
          amount: "34.23",
          overdue: "3天",
          periods: [
            { id: "loan2-1", label: "1期", due: "2024-03-22", amount: "17.11", currency: "USDT", maxReduce: 0 },
            { id: "loan2-2", label: "2期", due: "2024-03-29", amount: "17.12", currency: "USDT", maxReduce: 0 }
          ]
        },
        loan4: {
          id: "488469689549",
          label: "借据4",
          currency: "USDT",
          amount: "41.55",
          overdue: "6天",
          periods: [
            { id: "loan4-1", label: "1期", due: "2024-03-18", amount: "20.95", currency: "USDT", maxReduce: 0.95 },
            { id: "loan4-2", label: "2期", due: "2024-03-25", amount: "20.60", currency: "USDT", maxReduce: 0.60 }
          ]
        },
        loan3: {
          id: "488469689548",
          label: "借据3",
          currency: "USDT",
          amount: "12.50",
          overdue: "7天",
          periods: [
            { id: "loan3-1", label: "1期", due: "2024-03-15", amount: "12.50", currency: "USDT", maxReduce: 0 }
          ]
        }
      };
      const reductionModeButtons = document.querySelectorAll(".reduction-mode");
      const reductionModePanels = document.querySelectorAll(".reduction-section[data-mode-panel]");
      const loanSelectList = document.getElementById("loanSelectList");
      const periodSelectList = document.getElementById("periodSelectList");
      const mergeSelectList = document.getElementById("mergeSelectList");
      const reductionPreview = document.getElementById("reductionPreview");
      const loanReduceAmount = document.getElementById("loanReduceAmount");
      const loanReduceCurrency = document.getElementById("loanReduceCurrency");
      const loanReduceReason = document.getElementById("loanReduceReason");
      const periodReduceAmount = document.getElementById("periodReduceAmount");
      const periodReduceRate = document.getElementById("periodReduceRate");
      const periodReduceReason = document.getElementById("periodReduceReason");
      const mergeReduceAmount = document.getElementById("mergeReduceAmount");
      const mergeReduceCurrency = document.getElementById("mergeReduceCurrency");
      const mergeSplitMethod = document.getElementById("mergeSplitMethod");
      const mergeReduceReason = document.getElementById("mergeReduceReason");
      const reductionConfirmBody = document.getElementById("reductionConfirmBody");
      const repaymentStatsEl = document.getElementById("repaymentStats");
      const reductionCurrencyUSDTBtn = document.getElementById("reductionCurrencyUSDT");
      const reductionCurrencyARSBtn = document.getElementById("reductionCurrencyARS");
      const activeCurrencyByLoan = { loan1: "ARS", loan2: "USDT", loan3: "USDT", loan4: "USDT" };
      const FX_RATE = 1428.5;
      let currentCaseLabel = "逾期";
      let summaryCurrency = "ARS";
      const loanStatusData = {
        loan1: { status: "逾期", paid: "0 ARS", remaining: "45000.00 ARS", period1: "逾期", period2: "正常", sub: "法币 · 45000.00 ARS · 逾期 11 天", settledAgo: "" },
        loan2: { status: "正常", paid: "0 USDT", remaining: "34.23 USDT", period1: "逾期结清", period2: "正常", sub: "USDT · 34.23 USDT · 逾期结清 3 天", settledAgo: "" },
        loan4: { status: "逾期", paid: "0 USDT", remaining: "41.55 USDT", period1: "逾期", period2: "逾期", sub: "USDT · 41.55 USDT · 逾期 6 天", settledAgo: "" },
        loan3: { status: "结清", paid: "12.50 USDT", remaining: "0.00 USDT", period1: "结清", period2: "结清", sub: "USDT · 12.50 USDT · 已结清 · 2024-03-08", settledAgo: "2024-03-08" }
      };
      const debtSummaryData = {
        loan1: {
          label: "借据1",
          id: "488469689546",
          baseCurrency: "ARS",
          due: "2024-03-21",
          pending: 45000
        },
        loan2: {
          label: "借据2",
          id: "488469689547",
          baseCurrency: "USDT",
          due: "2024-03-22",
          pending: 34.23
        },
        loan4: {
          label: "借据4",
          id: "488469689549",
          baseCurrency: "USDT",
          due: "2024-03-18",
          pending: 41.55
        },
        loan3: {
          label: "借据3",
          id: "488469689548",
          baseCurrency: "USDT",
          due: "2024-03-15",
          pending: 0
        }
      };
      const loanViewData = {
        loan1: {
          baseCurrency: "ARS",
          baseAmount: 30000,
          dueAmount: 45000,
          basePaid: 0,
          baseRemaining: 45000,
          method: "法币",
          days: "7天",
          card: "33934R938430883943",
          date: "2024-03-14",
          overdueDays: "11 天",
          periodCount: "2期",
          periodPaid: { 1: "0.00", 2: "0.00" },
          title: "借据1"
        },
        loan2: {
          baseCurrency: "USDT",
          baseAmount: 27,
          dueAmount: 34.23,
          basePaid: 0,
          baseRemaining: 34.23,
          method: "USDT",
          days: "7天",
          card: "33934R938430883944",
          date: "2024-03-15",
          overdueDays: "3 天",
          periodCount: "2期",
          periodPaid: { 1: "0.00", 2: "0.00" },
          settledAgo: "2024-03-15",
          title: "借据2"
        },
        loan4: {
          baseCurrency: "USDT",
          baseAmount: 30,
          dueAmount: 41.55,
          basePaid: 0,
          baseRemaining: 41.55,
          method: "USDT",
          days: "7天",
          card: "33934R938430883946",
          date: "2024-03-10",
          overdueDays: "6 天",
          periodCount: "2期",
          periodPaid: { 1: "0.00", 2: "0.00" },
          title: "借据4"
        },
        loan3: {
          baseCurrency: "USDT",
          baseAmount: 12.5,
          dueAmount: 12.5,
          basePaid: 12.5,
          baseRemaining: 0,
          method: "USDT",
          days: "7天",
          card: "33934R938430883945",
          date: "2024-03-08",
          overdueDays: "0 天",
          periodCount: "1期",
          periodPaid: { 1: "12.50" },
          settledAgo: "2024-03-08",
          title: "借据3"
        }
      };
      const caseLoanStatusMap = {
        正常: loanStatusData,
        逾期: loanStatusData,
        结清: loanStatusData,
        全部: loanStatusData
      };

      const loanTableData = {
        loan1: {
          baseCurrency: "ARS",
          rows: [
            { period: 1, date: "2024-03-21", principal: 15000, interest: 5000, penalty: 1000, fee: 1500, paid: 0, status: "逾期", actualTime: "" },
            { period: 2, date: "2024-03-28", principal: 15000, interest: 5000, penalty: 1000, fee: 1500, paid: 0, status: "正常", actualTime: "" }
          ],
          reduction: {
            period: 1,
            principal: 50,
            interest: 8,
            penalty: 0,
            fee: 0.11
          }
        },
        loan2: {
          baseCurrency: "USDT",
          rows: [
            { period: 1, date: "2024-03-22", principal: 13.5, interest: 2, penalty: 0.5, fee: 1.11, paid: 0, status: "逾期结清", actualTime: "2024-03-27 16:22" },
            { period: 2, date: "2024-03-29", principal: 13.5, interest: 2, penalty: 0, fee: 1.11, paid: 0, status: "正常", actualTime: "" }
          ]
        },
        loan4: {
          baseCurrency: "USDT",
          rows: [
            { period: 1, date: "2024-03-18", principal: 15, interest: 4, penalty: 0.95, fee: 1, paid: 0, status: "逾期", actualTime: "" },
            { period: 2, date: "2024-03-25", principal: 15, interest: 4, penalty: 0.6, fee: 1, paid: 0, status: "逾期", actualTime: "" }
          ]
        },
        loan3: {
          baseCurrency: "USDT",
          rows: [
            { period: 1, date: "2024-03-15", principal: 12.5, interest: 0, penalty: 0, fee: 0, paid: 12.5, status: "结清", actualTime: "2024-03-15" }
          ]
        }
      };

      const debtSummaryBody = document.getElementById("debtSummaryBody");
      const debtStatusPill = document.getElementById("debtStatusPill");
      const summaryCurrencyToggle = document.getElementById("summaryCurrencyToggle");
      const softphoneNumberEl = document.getElementById("softphoneNumber");
      const softphoneTargetEl = document.getElementById("softphoneTarget");
      const softphoneStatusEl = document.getElementById("softphoneStatus");
      const railSummaryCard = document.querySelector(".rail-card .rail-list");

      const caseStates = {
        正常: {
          loanAmount: "45000.00 ARS",
          status: "正常",
          paid: "0 ARS",
          remaining: "45000.00 ARS",
          period: "2期",
          stage: "待跟进",
          recent: "已发送短信",
          firstPeriod: "正常",
          reduction: "5.00"
        },
        逾期: {
          loanAmount: "45000.00 ARS",
          status: "逾期",
          paid: "0 ARS",
          remaining: "45000.00 ARS",
          period: "2期",
          stage: "待跟进",
          recent: "已发送短信",
          firstPeriod: "逾期",
          reduction: "5.00"
        },
        结清: {
          loanAmount: "12.50 USDT",
          status: "结清",
          paid: "12.50 USDT",
          remaining: "0.00 USDT",
          period: "已结清",
          stage: "已完成",
          recent: "已结清",
          firstPeriod: "已结清",
          reduction: "0.00"
        },
        全部: {
          loanAmount: "组合视图",
          status: "全部",
          paid: "0 ARS",
          remaining: "45000.00 ARS",
          period: "2期",
          stage: "综合视图",
          recent: "综合视图",
          firstPeriod: "逾期",
          reduction: "5.00"
        }
      };

      function formatAmount(value, currency) {
        return `${Number(value).toFixed(2)} ${currency}`;
      }

      function formatPlainAmount(value) {
        return `${Number(value).toFixed(2)}`;
      }

      function appendCollectionTimeline(entry) {
        const nextEntry = {
          time: entry.time || new Date().toISOString().slice(0, 16).replace("T", " "),
          type: entry.type || "记录",
          target: entry.target || "本人",
          result: entry.result || entry.type || "记录",
          title: entry.title || entry.result || entry.type || "记录",
          text: entry.text || ""
        };
        collectionTimeline.unshift(nextEntry);
        latestActionText = nextEntry.title;
        latestActionAt = nextEntry.time;
        const contact = contactData[nextEntry.target];
        if (contact) {
          contact.lastTime = nextEntry.time;
          contact.lastStatus = nextEntry.result;
          if (nextEntry.text) contact.notes = nextEntry.text;
        }
        renderCollectionSummary();
        renderCollectionTimeline();
        renderRailSummary(caseLoanStatusMap[currentCaseLabel] || caseLoanStatusMap["正常"], caseStates[currentCaseLabel] || caseStates["正常"]);
      }

      function appendCallHistory(target, result, text, time = new Date().toISOString().slice(0, 16).replace("T", " ")) {
        if (!callHistoryMap[target]) callHistoryMap[target] = [];
        callHistoryMap[target].unshift({ time, text, result });
        appendCollectionTimeline({
          time,
          type: "外呼",
          target,
          result,
          title: result,
          text
        });
      }

      function appendSmsHistory(target, template, phone, text, time = new Date().toISOString().slice(0, 16).replace("T", " ")) {
        if (!smsHistoryMap[target]) smsHistoryMap[target] = [];
        smsHistoryMap[target].unshift({ time, target, template, phone, text });
        appendCollectionTimeline({
          time,
          type: "短信",
          target,
          result: "已发送短信",
          title: template,
          text: `短信类型：${template} · 发送对象：${target} · 发送号码：${phone || "—"} · 发送内容：${text}`
        });
      }

      function appendNoteHistory(target, result, text, time = new Date().toISOString().slice(0, 16).replace("T", " "), meta = {}) {
        appendCollectionTimeline({
          time,
          type: "催记",
          target,
          result,
          title: result || "催记",
          text,
          ...meta
        });
      }

      function getNoteModalMeta() {
        const noteModal = document.getElementById("noteModal");
        const readChip = (group) => noteModal?.querySelector(`[data-chip-group="${group}"] .note-chip.active`)?.dataset?.value || "";
        const readAction = () => noteModal?.querySelector('[data-chip-group="action"] .note-chip.active')?.textContent?.trim() || "";
        return {
          connectStatus: readChip("connect") || noteConnectValue,
          intentStatus: readChip("intent") || noteIntentValue,
          quickAction: readAction() || noteActionValue
        };
      }

      function formatCallDuration(startAt) {
        if (!startAt) return "00:00";
        const totalSeconds = Math.max(0, Math.floor((Date.now() - startAt) / 1000));
        const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        return `${minutes}:${seconds}`;
      }

      function stopCallTimer() {
        if (callTimerId) {
          clearInterval(callTimerId);
          callTimerId = null;
        }
      }

      function startCallTimer() {
        stopCallTimer();
        if (!callStartedAt) return;
        const tick = () => {
          if (callElapsedEl) callElapsedEl.textContent = formatCallDuration(callStartedAt);
        };
        tick();
        callTimerId = setInterval(tick, 1000);
      }

      function convertAmount(value, fromCurrency, toCurrency) {
        if (fromCurrency === toCurrency) return Number(value);
        return fromCurrency === "USDT" ? Number(value) * FX_RATE : Number(value) / FX_RATE;
      }

      function getDebtStatus(loanStates) {
        const states = Object.values(loanStates || {}).map((item) => item.status);
        if (states.includes("逾期")) return { label: "逾期", className: "overdue" };
        if (states.every((state) => state === "结清")) return { label: "结清", className: "settled" };
        if (states.every((state) => state === "正常")) return { label: "正常", className: "normal" };
        return { label: "跟进中", className: "normal" };
      }

      function renderLoanTable(loanKey, loanState) {
        const card = document.querySelector(`.loan-card[data-loan="${loanKey}"]`);
        const table = card?.querySelector("table");
        const cfg = loanTableData[loanKey];
        if (!card || !table || !cfg) return;
        const displayCurrency = activeCurrencyByLoan[loanKey] || cfg.baseCurrency;
        const headerTexts = [
          "期次",
          "还款日",
          "本金",
          "利息",
          "罚息",
          "服务费",
          "应还总额",
          "实还总额",
          "实际还款时间",
          "期次状态"
        ];
        table.querySelectorAll("thead th").forEach((th, index) => {
          th.textContent = headerTexts[index] || th.textContent;
        });
        const rowsHtml = cfg.rows.map((row) => {
          const principal = convertAmount(row.principal, cfg.baseCurrency, displayCurrency);
          const interest = convertAmount(row.interest, cfg.baseCurrency, displayCurrency);
          const penalty = convertAmount(row.penalty, cfg.baseCurrency, displayCurrency);
          const fee = convertAmount(row.fee, cfg.baseCurrency, displayCurrency);
          const total = convertAmount(row.principal + row.interest + row.penalty + row.fee, cfg.baseCurrency, displayCurrency);
          const paid = convertAmount(row.paid, cfg.baseCurrency, displayCurrency);
          const statusClass = row.status === "逾期" ? "red" : row.status === "结清" || row.status === "已逾期结清" || row.status === "逾期结清" ? "orange" : "green";
          return `
            <tr>
              <td>${row.period}</td>
              <td data-period-date="${loanKey}-${row.period}">${row.date}</td>
              <td>${formatPlainAmount(principal)}</td>
              <td>${formatPlainAmount(interest)}</td>
              <td>${formatPlainAmount(penalty)}</td>
              <td>${formatPlainAmount(fee)}</td>
              <td>${formatPlainAmount(total)}</td>
              <td data-period-paid="${loanKey}-${row.period}">${formatPlainAmount(paid)}</td>
              <td data-period-actual="${loanKey}-${row.period}">${row.actualTime || "—"}</td>
              <td class="${statusClass}" data-period-status="${loanKey}-${row.period}">${row.status}</td>
            </tr>
          `;
        });
        if (cfg.reduction) {
          const row = cfg.rows.find((item) => item.period === cfg.reduction.period);
          const principalBefore = convertAmount(row.principal, cfg.baseCurrency, displayCurrency);
          const interestBefore = convertAmount(row.interest, cfg.baseCurrency, displayCurrency);
          const penaltyBefore = convertAmount(row.penalty, cfg.baseCurrency, displayCurrency);
          const feeBefore = convertAmount(row.fee, cfg.baseCurrency, displayCurrency);
          const principalReduce = convertAmount(cfg.reduction.principal, cfg.baseCurrency, displayCurrency);
          const interestReduce = convertAmount(cfg.reduction.interest, cfg.baseCurrency, displayCurrency);
          const penaltyReduce = convertAmount(cfg.reduction.penalty, cfg.baseCurrency, displayCurrency);
          const feeReduce = convertAmount(cfg.reduction.fee, cfg.baseCurrency, displayCurrency);
          const afterTotal = Math.max(0, principalBefore + interestBefore + penaltyBefore + feeBefore - (principalReduce + interestReduce + penaltyReduce + feeReduce));
          const totalReduce = principalReduce + interestReduce + penaltyReduce + feeReduce;
          rowsHtml.splice(1, 0, `
            <tr class="reduction-summary-row">
              <td>
                <span class="reduction-label">已减免 · 第${cfg.reduction.period}期</span>
                <span class="muted">减免后应还 ${formatPlainAmount(afterTotal)}</span>
              </td>
              <td>${row.date}</td>
              <td><span class="reduction-before">${formatPlainAmount(principalBefore)}</span><span class="reduction-after">减免 ${formatPlainAmount(principalReduce)}</span></td>
              <td><span class="reduction-before">${formatPlainAmount(interestBefore)}</span><span class="reduction-after">减免 ${formatPlainAmount(interestReduce)}</span></td>
              <td><span class="reduction-before">${formatPlainAmount(penaltyBefore)}</span><span class="reduction-after">减免 ${formatPlainAmount(penaltyReduce)}</span></td>
              <td><span class="reduction-before">${formatPlainAmount(feeBefore)}</span><span class="reduction-after">减免 ${formatPlainAmount(feeReduce)}</span></td>
              <td><span class="reduction-before">${formatPlainAmount(principalBefore + interestBefore + penaltyBefore + feeBefore)}</span><span class="reduction-after">减免后 ${formatPlainAmount(afterTotal)}</span></td>
              <td>${formatPlainAmount(0)}</td>
              <td>—</td>
              <td class="reduction-rest">已减免 ${formatPlainAmount(totalReduce)}</td>
            </tr>
          `);
        }
        table.querySelector("tbody").innerHTML = rowsHtml.join("");
      }

      function renderRepaymentStats() {
        if (!repaymentStatsEl) return;
        const entries = Object.entries(loanViewData);
        const activeTotal = entries.reduce((sum, [loanKey, view]) => {
          const state = loanStatusData[loanKey] || loanStatusData.loan1;
          if (state.status === "结清") return sum;
          return sum + convertAmount(view.baseRemaining || view.dueAmount || 0, view.baseCurrency, summaryCurrency);
        }, 0);
        const overdueTotal = entries.reduce((sum, [loanKey, view]) => {
          const state = loanStatusData[loanKey] || loanStatusData.loan1;
          if (state.status !== "逾期") return sum;
          return sum + convertAmount(view.baseRemaining || view.dueAmount || 0, view.baseCurrency, summaryCurrency);
        }, 0);
        const overdueCount = entries.filter(([loanKey]) => (loanStatusData[loanKey] || loanStatusData.loan1).status === "逾期").length;
        const normalCount = entries.filter(([loanKey]) => (loanStatusData[loanKey] || loanStatusData.loan1).status === "正常").length;
        const settledCount = entries.filter(([loanKey]) => (loanStatusData[loanKey] || loanStatusData.loan1).status === "结清").length;
        repaymentStatsEl.innerHTML = `
          <div class="repayment-stat">
            <div class="repayment-stat-label">在贷应还未还总额</div>
            <div class="repayment-stat-value">${formatAmount(activeTotal, summaryCurrency)}</div>
          </div>
          <div class="repayment-stat">
            <div class="repayment-stat-label">逾期待催总额</div>
            <div class="repayment-stat-value">${formatAmount(overdueTotal, summaryCurrency)}</div>
          </div>
          <div class="repayment-stat">
            <div class="repayment-stat-label">借据分布</div>
            <div class="repayment-stat-value compact">
              <span class="repayment-chip"><strong>${overdueCount}</strong> 逾期</span>
              <span class="repayment-chip"><strong>${normalCount}</strong> 正常</span>
              <span class="repayment-chip"><strong>${settledCount}</strong> 结清</span>
            </div>
          </div>
          <div class="repayment-stat">
            <div class="repayment-stat-label">结清借据</div>
            <div class="repayment-stat-value">${settledCount}</div>
          </div>
        `;
      }

      function renderDebtSummary() {
        if (!debtSummaryBody || !debtStatusPill || !summaryCurrencyToggle) return;
        const loanStates = loanStatusData;
        const statusInfo = getDebtStatus(loanStates);
        const rows = Object.entries(debtSummaryData).map(([loanKey, loan]) => {
          const loanState = loanStates[loanKey] || loanStates.loan1;
          const pending = loanState.status === "结清" ? 0 : convertAmount(loan.pending, loan.baseCurrency, summaryCurrency);
          const statusClass = loanState.status === "逾期" ? "red" : loanState.status === "结清" ? "orange" : "green";
          return `
            <tr>
              <td>
                <div style="font-weight:800;">${loan.label}</div>
                <div class="hint" style="margin-top:2px;">${loan.id} · 最近到期 ${loan.due}</div>
              </td>
              <td class="${statusClass}">${loanState.status}</td>
              <td>${loanState.status === "结清" ? "—" : formatPlainAmount(pending)}</td>
              <td>${loan.due}</td>
            </tr>
          `;
        });
        const totalPending = Object.entries(debtSummaryData).reduce((sum, [loanKey, loan]) => {
          const loanState = loanStates[loanKey] || loanStates.loan1;
          if (loanState.status === "结清") return sum;
          return sum + convertAmount(loan.pending, loan.baseCurrency, summaryCurrency);
        }, 0);

        debtSummaryBody.innerHTML = `
          ${rows.join("")}
          <tr class="summary-total">
            <td>待催合计</td>
            <td></td>
            <td>${formatPlainAmount(totalPending)}</td>
            <td></td>
          </tr>
        `;
        debtStatusPill.textContent = `债务状态：${statusInfo.label}`;
        debtStatusPill.className = `debt-status-pill ${statusInfo.className}`;
        summaryCurrencyToggle.textContent = summaryCurrency === "ARS" ? "切换USDT" : "切换ARS";
        renderRepaymentStats();
      }

      function renderRailSummary(loanStates, cfg) {
        if (!railSummaryCard) return;
        const debtStatus = getDebtStatus(loanStates);
        const loanRows = Object.entries(loanStates)
          .map(([key, item]) => {
          const label = item.status === "逾期" ? "逾期" : item.status === "结清" || item.status === "已逾期结清" ? "结清" : item.status === "逾期结清" ? "逾期结清" : "正常";
          return `<div><strong>${key.replace("loan", "借据")}：</strong> ${label}</div>`;
        })
          .join("");
        railSummaryCard.innerHTML = `
          <div><strong>债务状态：</strong> ${debtStatus.label}</div>
          <div><strong>案件阶段：</strong> ${cfg.stage}</div>
          ${loanRows}
          <div><strong>最近动作：</strong> ${latestActionAt ? `${latestActionAt} · ${latestActionText}` : latestActionText}</div>
        `;
      }

      function renderCollectionSummary() {
        if (!collectionSummaryEl) return;
        const latest = collectionTimeline[0];
        const debtStatus = getDebtStatus(loanStatusData);
        collectionSummaryEl.innerHTML = `
          <div class="loan-metric"><strong>债务状态：</strong><span class="value ${debtStatus.className === "overdue" ? "red" : debtStatus.className === "settled" ? "orange" : "green"}">${debtStatus.label}</span></div>
          <div class="loan-metric"><strong>案件阶段：</strong><span class="value">综合视图</span></div>
          <div class="loan-metric"><strong>最近动作：</strong><span class="value">${latest ? `${latest.time} · ${latest.title}` : latestActionText}</span></div>
          <div class="loan-metric"><strong>最新跟进：</strong><span class="value">${latest ? `${latest.time} · ${latest.text || latest.title}` : "—"}</span></div>
        `;
      }

      function renderCollectionTimeline() {
        if (!collectionTimelineEl) return;
        const badgeClassMap = {
          外呼: "type",
          短信: "type",
          催记: "type",
          减免: "type"
        };
        const entryClassMap = {
          外呼: "type-call",
          短信: "type-sms",
          催记: "type-note",
          减免: "type-reduction"
        };
        const resultClassMap = (result) => {
          if (["承诺还款", "已发送短信", "已接通", "结清", "积极"].includes(result)) return "ok";
          if (["跟进中", "待呼出", "已申请减免", "已挂机", "未接通", "无回应", "信息补充", "消极"].includes(result)) return "warn";
          return "bad";
        };
        const sorted = [...collectionTimeline].sort((a, b) => b.time.localeCompare(a.time));
        const typeLabelMap = {
          外呼: "外呼记录",
          短信: "短信发送",
          催记: "催记记录",
          减免: "减免申请"
        };
        collectionTimelineEl.innerHTML = sorted.map((item) => `
          <div class="timeline-entry ${entryClassMap[item.type] || ""}">
            <div class="timeline-entry-head">
              <div class="timeline-tags">
                <span class="timeline-tag ${badgeClassMap[item.type] || "type"}">${item.type}</span>
                <span class="timeline-tag">${item.target}</span>
                <span class="timeline-tag result ${resultClassMap(item.result)}">${item.result}</span>
                ${item.connectStatus ? `<span class="timeline-tag">${item.connectStatus}</span>` : ""}
                ${item.intentStatus ? `<span class="timeline-tag">${item.intentStatus}</span>` : ""}
                ${item.quickAction ? `<span class="timeline-tag">${item.quickAction}</span>` : ""}
              </div>
              <div class="timeline-time">${item.time}</div>
            </div>
            <div class="timeline-type-line">${typeLabelMap[item.type] || item.type}</div>
            <div class="timeline-title">${item.title}</div>
            ${item.text ? `<div class="timeline-text">${item.text}</div>` : ""}
          </div>
        `).join("");
      }

      function renderSmsHistory() {
        if (!smsHistoryListEl) return;
        const activeHistory = smsHistoryMap[smsTarget?.value || "本人"] || smsHistoryMap["本人"] || [];
        smsHistoryListEl.innerHTML = activeHistory.length
          ? activeHistory.map((item) => `
              <div class="sms-history-entry">
                <div class="sms-history-head">
                  <span class="sms-history-type">${item.template}</span>
                  <span class="sms-history-time">${item.time}</span>
                </div>
                <div class="meta">发送对象：${item.target || smsTarget?.value || "本人"} · 号码：${item.phone || "—"}</div>
                <div class="body">发送内容：${item.text}</div>
              </div>
            `).join("")
          : `<div class="hint">暂无发送记录</div>`;
      }

      function updateLoanCard(loanKey, loanState) {
        const view = loanViewData[loanKey];
        if (!view) return;
        const displayCurrency = activeCurrencyByLoan[loanKey] || view.baseCurrency;
        const displayPrincipal = convertAmount(view.baseAmount, view.baseCurrency, displayCurrency);
        const displayDue = convertAmount(view.dueAmount ?? view.baseAmount, view.baseCurrency, displayCurrency);
        const displayPaid = convertAmount(view.basePaid ?? 0, view.baseCurrency, displayCurrency);
        const displayRemaining = loanState.status === "结清" ? 0 : Math.max(0, displayDue - displayPaid);
        const methodText = displayCurrency === "ARS" ? "法币" : "USDT";
        const subStatusText = loanState.status === "结清"
          ? `已结清 · ${view.settledAgo || view.date}`
          : loanState.period1 === "逾期结清" || loanState.period1 === "已逾期结清"
            ? `逾期结清 ${view.overdueDays}`
            : `${loanState.status} ${view.overdueDays}`;
        const subText = `${methodText} · ${formatAmount(displayDue, displayCurrency)} · ${subStatusText}`;

        document.querySelectorAll(`[data-loan-method="${loanKey}"]`).forEach((el) => {
          el.textContent = methodText;
        });
        document.querySelectorAll(`[data-loan-amount="${loanKey}"], [data-loan-principal="${loanKey}"]`).forEach((el) => {
          el.textContent = formatAmount(displayPrincipal, displayCurrency);
        });
        document.querySelectorAll(`[data-loan-due="${loanKey}"]`).forEach((el) => {
          el.textContent = formatAmount(displayDue, displayCurrency);
        });
        document.querySelectorAll(`[data-loan-days="${loanKey}"]`).forEach((el) => {
          el.textContent = view.days;
        });
        document.querySelectorAll(`[data-loan-periods="${loanKey}"]`).forEach((el) => {
          el.textContent = view.periodCount || "1期";
        });
        document.querySelectorAll(`[data-loan-card="${loanKey}"]`).forEach((el) => {
          el.textContent = view.card;
        });
        document.querySelectorAll(`[data-loan-paid="${loanKey}"]`).forEach((el) => {
          el.textContent = formatAmount(displayPaid, displayCurrency);
        });
        document.querySelectorAll(`[data-loan-date="${loanKey}"]`).forEach((el) => {
          el.textContent = view.date;
        });
        document.querySelectorAll(`[data-loan-remaining="${loanKey}"]`).forEach((el) => {
          el.textContent = formatAmount(displayRemaining, displayCurrency);
        });
        document.querySelectorAll(`[data-loan-sub="${loanKey}"]`).forEach((el) => {
          el.textContent = subText;
        });
        document.querySelectorAll(`[data-loan-state="${loanKey}"]`).forEach((el) => {
          el.textContent = loanState.status;
          el.classList.toggle("red", loanState.status === "逾期");
          el.classList.toggle("green", loanState.status === "正常");
          el.classList.toggle("orange", loanState.status === "结清" || loanState.status === "逾期结清" || loanState.period1 === "逾期结清");
        });
        const card = document.querySelector(`.loan-card[data-loan="${loanKey}"]`);
        if (card) {
          const toggleBtn = card.querySelector(`[data-currency-toggle="${loanKey}"]`);
          if (toggleBtn) toggleBtn.textContent = displayCurrency === "ARS" ? "转换USDT" : "转换ARS";
          card.querySelectorAll("[data-reduction-mode]").forEach((btn) => {
            btn.disabled = loanState.status !== "逾期";
            btn.title = loanState.status === "逾期" ? "" : "仅逾期借据可申请减免";
          });
        }
        renderLoanTable(loanKey, loanState);
      }

      function setCaseState(label) {
        currentCaseLabel = label;
        const cfg = caseStates[label] || caseStates["正常"];
        const loans = loanStatusData;
        stateButtons.forEach((btn) => btn.classList.toggle("active", btn.textContent.trim() === label));
        renderRailSummary(loanStatusData, cfg);
        renderDebtSummary();

        Object.entries(loanStatusData).forEach(([loanKey, loan]) => {
          updateLoanCard(loanKey, loan);
        });

        document.querySelectorAll(".loan-card[data-loan]").forEach((card) => {
          const loanKey = card.dataset.loan;
          const loanState = loanStatusData[loanKey];
          const shouldShow = label === "全部" || loanState?.status === label;
          card.style.display = shouldShow ? "" : "none";
        });
      }

      function openModal(id) {
        const layer = document.getElementById(id);
        layer.classList.add("show");
        if (id === "callModal") {
          document.body.classList.add("call-modal-open");
          document.body.classList.remove("reduction-modal-open");
        }
        if (id === "reductionModal") {
          document.body.classList.add("reduction-modal-open");
          document.body.classList.remove("call-modal-open");
        }
        document.body.classList.add("modal-open");
      }

      function syncModalState() {
        const anyOpen = Array.from(document.querySelectorAll(".modal-layer")).some((layer) => layer.classList.contains("show"));
        document.body.classList.toggle("modal-open", anyOpen);
      }

      function closeModal(id) {
        const layer = document.getElementById(id);
        layer.classList.remove("show");
        if (id === "callModal") {
          stopCallTimer();
          document.body.classList.remove("call-modal-open");
        }
        if (id === "reductionModal") {
          document.body.classList.remove("reduction-modal-open");
        }
        syncModalState();
      }

      function setCallDocked(nextDocked) {
        callDocked = nextDocked;
        const callModalLayer = document.getElementById("callModal");
        if (callModalLayer) {
          callModalLayer.classList.toggle("docked", callDocked);
        }
        const dockBtn = document.getElementById("toggleCallDock");
        if (dockBtn) {
          dockBtn.textContent = callDocked ? "展开外呼" : "挂起外呼";
        }
      }

      function syncToolbarVisibility(tabKey = "loan") {
        if (!caseToolbar) return;
        caseToolbar.classList.toggle("hidden", tabKey !== "loan");
      }

      function renderContactModal(key) {
        const c = contactData[key];
        if (!c) return;
        contactModalBody.innerHTML = `
          <div class="detail-grid">
            <div class="detail-card">
              <h4>${c.name}</h4>
              <div>号码：<strong>${c.number}</strong></div>
              <div>最近结果：<strong>${c.lastStatus}</strong></div>
              <div>最近时间：<strong>${c.lastTime}</strong></div>
              <div>来源：<strong>${c.source}</strong></div>
              <div>最近跟进时间：<strong>${c.lastTime}</strong></div>
            </div>
            <div class="detail-card">
              <h4>跟进说明</h4>
              <div><strong>${c.lastTime}</strong> · ${c.notes}</div>
              <div style="margin-top:10px;">当前关系：<strong>${c.related}</strong></div>
              <div>建议下一步：<strong>${c.nextAction}</strong></div>
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:14px;">
            <button class="btn ghost" data-close="contactModal">关闭</button>
            <button class="btn" id="contactCallBtn">立即呼叫</button>
          </div>
        `;
        document.getElementById("contactCallBtn").addEventListener("click", () => {
          const callTargetKey = key === "家人" ? "亲属" : key;
          activeCallTarget = callTargetKey === "本人" ? "本人" : callTargetKey;
          activeCallNumber = (callTargetsMap[activeCallTarget] || [])[0]?.number || c.number;
          activeCallStatus = "待呼出";
          quickNoteDirty = false;
          setCallDocked(false);
          renderCallModal();
          openModal("callModal");
          closeModal("contactModal");
        });
      }

      function renderCallModal() {
        setCallDocked(callDocked);
        const activeNumbers = callTargetsMap[activeCallTarget] || [];
        if (!activeNumbers.find((item) => item.number === activeCallNumber)) {
          activeCallNumber = activeNumbers[0]?.number || "";
        }
        callTargetsEl.innerHTML = callTargets.map((target) => `
          <button class="call-target ${target.key === activeCallTarget ? "active" : ""}" data-target="${target.key}">
            ${target.label}
          </button>
        `).join("");

        if (callPreviewEl) {
          callPreviewEl.innerHTML = `
            <div><strong>当前对象：</strong>${activeCallTarget}</div>
            <div><strong>呼出方式：</strong>系统外呼</div>
            <div><strong>当前号码：</strong>${activeCallNumber || "待选择号码"}</div>
            <div><strong>规则：</strong>点击号码即可切换，默认不允许手输</div>
          `;
        }

        callNumberListEl.innerHTML = activeNumbers.map((item) => `
          <div class="call-number-item ${item.number === activeCallNumber ? "selected" : ""}" data-number="${item.number}">
            <div>
              <div style="font-weight:700;">${item.number}</div>
              <div class="hint" style="margin-top:3px;">${item.label} · ${item.status}</div>
            </div>
            <button data-number="${item.number}">呼出</button>
          </div>
        `).join("");

        if (softphoneNumberEl) softphoneNumberEl.textContent = activeCallNumber || "待选择号码";
        if (softphoneTargetEl) softphoneTargetEl.textContent = activeCallTarget;
        if (softphoneStatusEl) softphoneStatusEl.textContent = activeCallNumber ? activeCallStatus : "待选择";
        if (callSoftphoneScreenEl) {
          callSoftphoneScreenEl.classList.toggle("calling", activeCallStatus === "呼叫中");
        }
        if (callStatusBannerEl) {
          callStatusBannerEl.dataset.status = activeCallStatus || "待呼出";
          const statusLabelMap = {
            待呼出: "待呼出",
            呼叫中: "呼叫中",
            已挂断: "已挂断"
          };
          callStatusBannerEl.querySelector("span").textContent = statusLabelMap[activeCallStatus] || activeCallStatus || "待呼出";
        }
        if (callElapsedEl) {
          callElapsedEl.textContent = activeCallStatus === "呼叫中" ? formatCallDuration(callStartedAt) : "00:00";
          if (activeCallStatus === "呼叫中") {
            startCallTimer();
          } else {
            stopCallTimer();
          }
        }
        if (callDialedNumberEl) callDialedNumberEl.textContent = activeCallNumber || "——";
        if (callDialpadHintEl) {
          callDialpadHintEl.textContent = activeCallTarget === "本人"
            ? "当前默认呼出本人号码，点击下方角色可切换。"
            : "角色已切换，点击右侧呼出对应号码。";
        }
        if (quickNoteTargetEl) {
          const current = contactData[activeCallTarget] || contactData["本人"];
          quickNoteTargetEl.textContent = `${current.name} · ${current.number}`;
        }
        if (quickNoteResultEl && !quickNoteResultEl.value) {
          quickNoteResultEl.value = "跟进中";
        }
        if (callHistoryListEl) {
          const history = callHistoryMap[activeCallTarget] || [];
          callHistoryListEl.innerHTML = history.map((item) => `
            <div class="call-history-entry">
              <div class="time">${item.time} · ${item.result}</div>
              <div>${item.text}</div>
            </div>
          `).join("");
        }
        if (quickNoteTextEl && !quickNoteDirty) {
          const result = quickNoteResultEl?.value || "跟进中";
          quickNoteTextEl.value = quickNoteTemplates[result] || quickNoteTemplates["跟进中"];
        }
        const confirmCallBtn = document.getElementById("confirmCall");
        const hangUpCallBtn = document.getElementById("hangUpCall");
        if (confirmCallBtn && hangUpCallBtn) {
          if (activeCallStatus === "呼叫中") {
            confirmCallBtn.style.display = "none";
            hangUpCallBtn.style.display = "";
            hangUpCallBtn.textContent = "挂机";
          } else if (activeCallStatus === "已挂断") {
            confirmCallBtn.style.display = "";
            hangUpCallBtn.style.display = "none";
            confirmCallBtn.textContent = "重新呼叫";
            hangUpCallBtn.textContent = "挂机";
          } else {
            confirmCallBtn.style.display = "";
            hangUpCallBtn.style.display = "none";
            confirmCallBtn.textContent = "开始呼叫";
            hangUpCallBtn.textContent = "挂机";
          }
        }

        callTargetsEl.querySelectorAll(".call-target").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCallTarget = btn.dataset.target;
            activeCallNumber = (callTargetsMap[activeCallTarget] || [])[0]?.number || "";
            activeCallStatus = "待呼出";
            renderCallModal();
          });
        });

        callNumberListEl.querySelectorAll("button[data-number]").forEach((btn) => {
          btn.addEventListener("click", (event) => {
            event.stopPropagation();
            activeCallNumber = btn.dataset.number;
            activeCallStatus = "待呼出";
            renderCallModal();
            showToast(`准备呼叫 ${activeCallTarget} · ${activeCallNumber}`);
          });
        });

        callNumberListEl.querySelectorAll(".call-number-item").forEach((item) => {
          item.addEventListener("click", () => {
            activeCallNumber = item.querySelector("button[data-number]")?.dataset.number || activeCallNumber;
            activeCallStatus = "待呼出";
            renderCallModal();
            showToast(`已选号码：${activeCallTarget} · ${activeCallNumber}`);
          });
        });

        if (callDialpadEl) {
          callDialpadEl.querySelectorAll("[data-dial-key]").forEach((keyBtn) => {
            keyBtn.addEventListener("click", () => {
              showToast(`拨号盘：${keyBtn.dataset.dialKey}`);
            });
          });
        }
      }

      function renderNoteTargets() {
        if (!noteTargetsEl) return;
        noteTargetsEl.innerHTML = callTargets.map((target) => `
          <button class="note-chip ${target.key === activeNoteTarget ? "active" : ""}" data-note-target="${target.key}">${target.label}</button>
        `).join("");
        if (noteTargetHintEl) {
          const current = contactData[activeNoteTarget] || contactData["本人"];
          noteTargetHintEl.textContent = `当前记录对象：${current.name} · ${current.number}`;
        }
        noteTargetsEl.querySelectorAll("[data-note-target]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeNoteTarget = btn.dataset.noteTarget;
            renderNoteTargets();
          });
        });
      }

      function getReductionPreview() {
        if (activeReductionMode === "loan") {
          const loan = reductionLoanData[activeReductionLoan];
          const loanStatus = loanStatusData[activeReductionLoan] || loanStatusData.loan1;
          if (loanStatus.status !== "逾期") {
            return `
              <div><strong>模式：</strong> 借据减免</div>
              <div><strong>目标借据：</strong> ${loan.label} · ${loan.id}</div>
              <div><strong>提示：</strong> 该借据当前不可申请减免</div>
            `;
          }
          const reduceAmount = Number(loanReduceAmount?.value || 0);
          const reduceCurrency = reductionCurrency || loan.currency;
          const original = convertAmount(Number(loan.amount), loan.currency, reduceCurrency);
          const after = Math.max(0, original - convertAmount(reduceAmount, reduceCurrency, reduceCurrency));
          return `
            <div><strong>模式：</strong> 借据减免</div>
            <div><strong>目标借据：</strong> ${loan.label} · ${loan.id}</div>
            <div><strong>原应还：</strong> ${formatAmount(original, reduceCurrency)}</div>
            <div><strong>减免金额：</strong> ${formatAmount(reduceAmount, reduceCurrency)}</div>
            <div><strong>减免后应还：</strong> ${formatAmount(after, reduceCurrency)}</div>
            <div><strong>说明：</strong> ${loanReduceReason?.value || "无"}</div>
          `;
        }
        if (activeReductionMode === "period") {
          const [periodLoanKey, periodIndex] = activeReductionPeriod.split("-");
          const periodLoan = reductionLoanData[periodLoanKey];
          const periodInfo = periodLoan?.periods.find((item) => item.id === activeReductionPeriod);
          const loanStatus = loanStatusData[periodLoanKey] || loanStatusData.loan1;
          const periodState = loanStatus?.[`period${periodIndex}`];
          if (loanStatus.status !== "逾期" || periodState !== "逾期") {
            return `
              <div><strong>模式：</strong> 单期减免</div>
              <div><strong>目标期次：</strong> ${periodLoan?.label || "未知借据"} · ${periodInfo?.label || periodIndex}</div>
              <div><strong>提示：</strong> 该期次当前不可申请减免</div>
            `;
          }
          const reduceAmount = Number(periodReduceAmount?.value || 0);
          const reduceCurrency = reductionCurrency || periodLoan?.currency || "USDT";
          const original = Number(periodInfo?.amount || 0);
          const originalDisplay = convertAmount(original, periodLoan?.currency || "USDT", reduceCurrency);
          const after = Math.max(0, originalDisplay - reduceAmount);
          return `
            <div><strong>模式：</strong> 单期减免</div>
            <div><strong>目标期次：</strong> ${periodLoan?.label || "未知借据"} · ${periodInfo?.label || periodIndex}</div>
            <div><strong>原应还：</strong> ${formatAmount(originalDisplay, reduceCurrency)}</div>
            <div><strong>减免金额：</strong> ${formatAmount(reduceAmount, reduceCurrency)}</div>
            <div><strong>减免后应还：</strong> ${formatAmount(after, reduceCurrency)}</div>
            <div><strong>减免比例：</strong> ${periodReduceRate?.value || "0%"}</div>
            <div><strong>说明：</strong> ${periodReduceReason?.value || "无"}</div>
          `;
        }
        const eligiblePeriods = Array.from(activeReductionPeriods).filter((periodId) => {
          const [loanKey, periodIndex] = periodId.split("-");
          const loanStatus = loanStatusData[loanKey] || loanStatusData.loan1;
          return loanStatus.status === "逾期" && loanStatus[`period${periodIndex}`] === "逾期";
        });
        const selectedPeriods = eligiblePeriods;
        const selectedText = selectedPeriods.length
          ? selectedPeriods.map((periodId) => {
              const [loanKey, periodIndex] = periodId.split("-");
              const loan = reductionLoanData[loanKey];
              const period = loan?.periods.find((item) => item.id === periodId);
              return `${loan?.label || loanKey} · ${period?.label || periodIndex}`;
            }).join("、")
          : "未选择";
        const mergeCurrency = reductionCurrency || mergeReduceCurrency?.value || "USDT";
        const totalMergeAmount = selectedPeriods.reduce((sum, periodId) => {
          const [loanKey] = periodId.split("-");
          const loan = reductionLoanData[loanKey];
          const period = loan?.periods.find((item) => item.id === periodId);
          if (!loan || !period) return sum;
          return sum + convertAmount(Number(period.maxReduce || 0), period.currency, mergeCurrency);
        }, 0);
          const inputReduce = Number(mergeReduceAmount?.value || 0);
        return `
          <div><strong>模式：</strong> 合并减免</div>
          <div><strong>目标期次：</strong> ${selectedText}</div>
          <div><strong>最高可减免金额：</strong> ${formatAmount(totalMergeAmount || 0, mergeCurrency)}</div>
          <div><strong>当前填写：</strong> ${formatAmount(inputReduce || totalMergeAmount || 0, mergeCurrency)}</div>
          <div><strong>分摊方式：</strong> ${mergeSplitMethod?.value || "按借据比例"}</div>
          <div><strong>说明：</strong> ${mergeReduceReason?.value || "无"}</div>
        `;
      }

      function getReductionConfirmContent() {
        if (activeReductionMode === "loan") {
          const loan = reductionLoanData[activeReductionLoan];
          const loanStatus = loanStatusData[activeReductionLoan] || loanStatusData.loan1;
          const reduceAmount = Number(loanReduceAmount?.value || 0);
          const reduceCurrency = reductionCurrency || loan.currency;
          const original = convertAmount(Number(loan.amount), loan.currency, reduceCurrency);
          const after = Math.max(0, original - reduceAmount);
          return `
            <div><strong>模式：</strong> 借据减免</div>
            <div><strong>目标借据：</strong> ${loan.label} · ${loan.id}</div>
            <div><strong>借据状态：</strong> ${loanStatus.status}</div>
            <div><strong>申请金额：</strong> ${formatAmount(reduceAmount, reduceCurrency)}</div>
            <div><strong>减免后应还：</strong> ${formatAmount(after, reduceCurrency)}</div>
            <div><strong>原因：</strong> ${loanReduceReason?.value || "无"}</div>
            <div><strong>提交后状态：</strong> 待审批</div>
          `;
        }
        if (activeReductionMode === "period") {
          const [periodLoanKey, periodIndex] = activeReductionPeriod.split("-");
          const periodLoan = reductionLoanData[periodLoanKey];
          const periodInfo = periodLoan?.periods.find((item) => item.id === activeReductionPeriod);
          const loanStatus = loanStatusData[periodLoanKey] || loanStatusData.loan1;
          const reduceAmount = Number(periodReduceAmount?.value || 0);
          const reduceCurrency = reductionCurrency || periodLoan?.currency || "USDT";
          const original = convertAmount(Number(periodInfo?.amount || 0), periodLoan?.currency || "USDT", reduceCurrency);
          const after = Math.max(0, original - reduceAmount);
          return `
            <div><strong>模式：</strong> 单期减免</div>
            <div><strong>目标期次：</strong> ${periodLoan?.label || "未知借据"} · ${periodInfo?.label || periodIndex}</div>
            <div><strong>借据状态：</strong> ${loanStatus.status} · ${loanStatus[`period${periodIndex}`] || "未知"}</div>
            <div><strong>申请金额：</strong> ${formatAmount(reduceAmount, reduceCurrency)}</div>
            <div><strong>减免后应还：</strong> ${formatAmount(after, reduceCurrency)}</div>
            <div><strong>原因：</strong> ${periodReduceReason?.value || "无"}</div>
            <div><strong>提交后状态：</strong> 待审批</div>
          `;
        }
        const selectedPeriods = Array.from(activeReductionPeriods).filter((periodId) => {
          const [loanKey, periodIndex] = periodId.split("-");
          const loanStatus = loanStatusData[loanKey] || loanStatusData.loan1;
          return loanStatus.status === "逾期" && loanStatus[`period${periodIndex}`] === "逾期";
        });
        const selectedText = selectedPeriods.length
          ? selectedPeriods.map((periodId) => {
              const [loanKey, periodIndex] = periodId.split("-");
              const loan = reductionLoanData[loanKey];
              const period = loan?.periods.find((item) => item.id === periodId);
              return `${loan?.label || loanKey} · ${period?.label || periodIndex}`;
            }).join("、")
          : "未选择";
        const mergeCurrency = reductionCurrency || mergeReduceCurrency?.value || "USDT";
        const totalMergeAmount = selectedPeriods.reduce((sum, periodId) => {
          const [loanKey] = periodId.split("-");
          const loan = reductionLoanData[loanKey];
          const period = loan?.periods.find((item) => item.id === periodId);
          if (!loan || !period) return sum;
          return sum + convertAmount(Number(period.maxReduce || 0), period.currency, mergeCurrency);
        }, 0);
        const inputReduce = Number(mergeReduceAmount?.value || 0);
        return `
          <div><strong>模式：</strong> 合并减免</div>
          <div><strong>目标期次：</strong> ${selectedText}</div>
          <div><strong>最高可减免金额：</strong> ${formatAmount(totalMergeAmount || 0, mergeCurrency)}</div>
          <div><strong>当前填写：</strong> ${formatAmount(inputReduce || totalMergeAmount || 0, mergeCurrency)}</div>
          <div><strong>分摊方式：</strong> ${mergeSplitMethod?.value || "按借据比例"}</div>
          <div><strong>提交后状态：</strong> 待审批</div>
        `;
      }

      function updateReductionPreview() {
        reductionPreview.innerHTML = getReductionPreview();
      }

      function updateReductionConfirmPreview() {
        if (reductionConfirmBody) {
          reductionConfirmBody.innerHTML = getReductionConfirmContent();
        }
      }

      function renderReductionModal() {
        const currentLoanStates = loanStatusData;
        const eligibleLoanKeys = Object.entries(currentLoanStates)
          .filter(([, loan]) => loan.status === "逾期")
          .map(([key]) => key);
        const eligiblePeriodIds = Object.entries(reductionLoanData).flatMap(([loanKey, loan]) => {
          const loanState = currentLoanStates[loanKey];
          if (!loanState || loanState.status !== "逾期") return [];
          return loan.periods
            .filter((period) => loanState[`period${period.id.split("-")[1]}`] === "逾期")
            .map((period) => period.id);
        });
        if (!eligibleLoanKeys.length) {
          loanSelectList.innerHTML = `<div class="hint">当前没有可申请减免的借据。</div>`;
          periodSelectList.innerHTML = `<div class="hint">请先选择借据。</div>`;
          mergeSelectList.innerHTML = `<div class="hint">请先选择借据。</div>`;
          if (mergeReduceAmount) mergeReduceAmount.value = "0.00";
          updateReductionPreview();
          return;
        }
        if (!eligibleLoanKeys.includes(activeReductionLoan)) {
          activeReductionLoan = eligibleLoanKeys[0];
        }
        if (activeReductionMode === "merge") {
          activeReductionPeriods = new Set(Array.from(activeReductionPeriods).filter((periodId) => eligiblePeriodIds.includes(periodId)));
        } else {
          activeReductionPeriods = new Set(Array.from(activeReductionPeriods).filter((periodId) => eligiblePeriodIds.includes(periodId)));
        }
        if (mergeReduceCurrency && !mergeReduceCurrency.value) mergeReduceCurrency.value = "USDT";
        reductionModeButtons.forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.mode === activeReductionMode);
        });
        reductionModePanels.forEach((panel) => {
          panel.classList.toggle("active", panel.dataset.modePanel === activeReductionMode);
        });
        if (reductionCurrencyUSDTBtn && reductionCurrencyARSBtn) {
          reductionCurrencyUSDTBtn.classList.toggle("active", reductionCurrency === "USDT");
          reductionCurrencyARSBtn.classList.toggle("active", reductionCurrency === "ARS");
        }
        if (loanReduceCurrency) loanReduceCurrency.value = reductionCurrency;
        if (mergeReduceCurrency) mergeReduceCurrency.value = reductionCurrency;
        const displayCurrency = reductionCurrency || "USDT";

        loanSelectList.innerHTML = Object.entries(reductionLoanData)
          .filter(([key]) => eligibleLoanKeys.includes(key))
          .map(([key, loan]) => `
          <button class="loan-select ${key === activeReductionLoan ? "active" : ""}" data-loan="${key}">
            <div class="loan-select-top">
              <span>${loan.label} · ${loan.id}</span>
              <span>${formatAmount(convertAmount(Number(loan.amount), loan.currency, displayCurrency), displayCurrency)}</span>
            </div>
            <div class="loan-select-bottom">状态：${currentLoanStates[key]?.status || "正常"} · ${loan.overdue}</div>
          </button>
          `).join("");

        periodSelectList.innerHTML = Object.entries(reductionLoanData).flatMap(([key, loan]) => {
          const loanStatus = currentLoanStates[key];
          return loan.periods.map((period) => {
            const periodIndex = period.id.split("-")[1];
            const periodState = loanStatus?.[`period${periodIndex}`];
            if (loanStatus.status !== "逾期" || periodState !== "逾期") return "";
            return `
            <button class="period-select ${period.id === activeReductionPeriod ? "active" : ""}" data-period="${period.id}">
              <div class="period-select-top">
                <span>${loan.label} · ${period.label}</span>
                <span>${formatAmount(convertAmount(Number(period.amount), period.currency, displayCurrency), displayCurrency)}</span>
              </div>
              <div class="period-select-bottom">${loan.id} · 到期 ${period.due}</div>
            </button>
            `;
          }).join("");
        }).join("");
        if (eligiblePeriodIds.length && !eligiblePeriodIds.includes(activeReductionPeriod)) {
          activeReductionPeriod = eligiblePeriodIds[0];
        }

        mergeSelectList.innerHTML = Object.entries(reductionLoanData)
          .filter(([loanKey]) => eligibleLoanKeys.includes(loanKey))
          .map(([loanKey, loan]) => `
            <div class="detail-card" style="padding: 10px 12px;">
            <div class="loan-select-top" style="margin-bottom: 8px;">
              <span>${loan.label} · ${loan.id}</span>
              <span>${formatAmount(convertAmount(Number(loan.amount), loan.currency, displayCurrency), displayCurrency)}</span>
            </div>
            <div class="period-select-list">
              ${loan.periods.filter((period) => currentLoanStates[loanKey][`period${period.id.split("-")[1]}`] === "逾期").map((period) => `
                <button class="period-select ${activeReductionPeriods.has(period.id) ? "active" : ""}" data-merge-period="${period.id}">
                  <div class="period-select-top">
                    <span>${period.label} · 到期 ${period.due}</span>
                    <span>${formatAmount(convertAmount(Number(period.amount), period.currency, displayCurrency), displayCurrency)}</span>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        `).join("");

        const maxMergeAmount = Array.from(activeReductionPeriods).reduce((sum, periodId) => {
          const [loanKey, periodIndex] = periodId.split("-");
          const loan = reductionLoanData[loanKey];
          const period = loan?.periods.find((item) => item.id === periodId);
          if (!period) return sum;
          const loanStatus = currentLoanStates[loanKey];
          if (loanStatus.status !== "逾期" || loanStatus[`period${periodIndex}`] !== "逾期") return sum;
          const targetCurrency = mergeReduceCurrency?.value || "USDT";
          return sum + convertAmount(Number(period.maxReduce || 0), period.currency, targetCurrency);
        }, 0);
        if (mergeReduceAmount) {
          if (!mergeReduceDirty) {
            mergeReduceAmount.value = maxMergeAmount.toFixed(2);
          } else if (Number(mergeReduceAmount.value || 0) > maxMergeAmount) {
            mergeReduceAmount.value = maxMergeAmount.toFixed(2);
          }
        }

        updateReductionPreview();

        loanSelectList.querySelectorAll(".loan-select").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeReductionLoan = btn.dataset.loan;
            activeReductionPeriod = `${btn.dataset.loan}-1`;
            renderReductionModal();
          });
        });

        periodSelectList.querySelectorAll(".period-select").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeReductionPeriod = btn.dataset.period;
            renderReductionModal();
          });
        });

        mergeSelectList.querySelectorAll(".period-select").forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.dataset.mergePeriod;
            const [loanKey, periodIndex] = key.split("-");
            const loanStatus = currentLoanStates[loanKey];
            if (!loanStatus || loanStatus.status !== "逾期" || loanStatus[`period${periodIndex}`] !== "逾期") return;
            if (activeReductionPeriods.has(key)) activeReductionPeriods.delete(key);
            else activeReductionPeriods.add(key);
            if (mergeReduceAmount) mergeReduceDirty = false;
            renderReductionModal();
          });
        });
      }

      function toggleLoanCurrency(loanKey) {
        const nextCurrency = activeCurrencyByLoan[loanKey] === "ARS" ? "USDT" : "ARS";
        activeCurrencyByLoan[loanKey] = nextCurrency;
        const status = (caseLoanStatusMap[currentCaseLabel] || caseLoanStatusMap["正常"])[loanKey];
        updateLoanCard(loanKey, status);
        const loanLabelMap = { loan1: "借据1", loan2: "借据2", loan3: "借据3", loan4: "借据4" };
        showToast(`${loanLabelMap[loanKey] || loanKey}已切换为${nextCurrency}视图`);
      }

      function openReductionModal(mode = "loan", loanKey = "loan1") {
        closeModal("callModal");
        activeReductionMode = mode;
        activeReductionLoan = loanKey;
        activeReductionPeriod = `${loanKey}-1`;
        mergeReduceDirty = false;
        reductionCurrency = reductionLoanData[loanKey]?.currency || reductionCurrency;
        renderReductionModal();
        openModal("reductionModal");
      }

      const showToast = (text) => {
        toast.textContent = text;
        toast.classList.add("show");
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => toast.classList.remove("show"), 1400);
      };

      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          tabs.forEach((item) => item.classList.toggle("active", item === tab));
          panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === tab.dataset.tab));
          syncToolbarVisibility(tab.dataset.tab);
        });
      });

      subTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          subTabs.forEach((item) => item.classList.toggle("active", item === tab));
          subPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.subpanel === tab.dataset.subtab));
        });
      });

      document.addEventListener("click", (event) => {
        const closeBtn = event.target.closest("[data-close]");
        if (closeBtn?.dataset?.close) {
          closeModal(closeBtn.dataset.close);
        }
      });

      document.querySelectorAll(".modal-layer").forEach((layer) => {
        layer.addEventListener("click", (e) => {
          if (e.target === layer) {
            closeModal(layer.id);
          }
        });
      });

      document.getElementById("openNote").addEventListener("click", () => {
        activeNoteTarget = activeCallTarget;
        renderNoteTargets();
        openModal("noteModal");
        showToast("已打开记录催记");
      });
      document.getElementById("openSms").addEventListener("click", () => {
        renderSmsHistory();
        openModal("smsModal");
        showToast("已打开发送短信");
      });
      document.getElementById("openCall").addEventListener("click", () => {
        activeCallTarget = "本人";
        activeCallNumber = callTargetsMap["本人"][0].number;
        activeCallStatus = "待呼出";
        callStartedAt = null;
        stopCallTimer();
        activeNoteTarget = activeCallTarget;
        quickNoteDirty = false;
        setCallDocked(false);
        renderCallModal();
        openModal("callModal");
        showToast("已打开智能外呼");
      });

      document.getElementById("confirmLink").addEventListener("click", () => {
        document.getElementById("linkValue").textContent = `https://pay.link/${Math.random().toString(36).slice(2, 8)}`;
        showToast("已生成还款链接");
      });
      const pickPhoneBtn = document.getElementById("pickPhone");
      if (pickPhoneBtn) {
        pickPhoneBtn.addEventListener("click", () => {
          if (smsPhone) {
            showToast(`已选择号码：${smsPhone.value}`);
          }
        });
      }

      const smsTemplateMap = {
        repay: "【还款提醒】您好，当前借据已进入催收阶段，请尽快安排还款。如已处理可忽略本条短信。",
        overdue: "【逾期催收】您的借据已逾期，请尽快联系处理，以免影响后续安排。",
        link: "【还款链接】请点击以下链接完成还款： https://pay.link/3Xg1dR",
        polite: "【温和提醒】您好，我们再次跟进您的还款安排，方便时请尽快回复。"
      };

      if (smsTemplate && smsContent) {
        smsTemplate.addEventListener("change", () => {
          smsContent.value = smsTemplateMap[smsTemplate.value] || smsTemplateMap.repay;
        });
      }

      if (smsTarget && smsPhone) {
        smsTarget.addEventListener("change", () => {
          const targetToPhone = {
            本人: "18******222",
            家人: "15******700",
            同事: "enc_01_...482",
            担保人: "13******562"
          };
          smsPhone.value = targetToPhone[smsTarget.value] || "18******222";
          renderSmsHistory();
        });
      }

      document.getElementById("sendSms").addEventListener("click", () => {
        const templateLabelMap = {
          repay: "还款提醒",
          overdue: "逾期催收",
          link: "还款链接",
          polite: "温和提醒"
        };
        const templateLabel = templateLabelMap[smsTemplate.value] || smsTemplate.value;
        const time = new Date().toISOString().slice(0, 16).replace("T", " ");
        appendSmsHistory(
          smsTarget.value,
          templateLabel,
          smsPhone?.value || "",
          smsContent?.value || "",
          time
        );
        showToast(`短信已发送：${smsTarget.value} · ${templateLabel}`);
        closeModal("smsModal");
      });

      document.querySelectorAll("[data-currency-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => toggleLoanCurrency(btn.dataset.currencyToggle));
      });

      stateButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          setCaseState(btn.textContent.trim());
          showToast(`切换到：${btn.textContent.trim()}案件`);
        });
      });

      if (summaryCurrencyToggle) {
        summaryCurrencyToggle.addEventListener("click", () => {
          summaryCurrency = summaryCurrency === "ARS" ? "USDT" : "ARS";
          renderDebtSummary();
          showToast(`顶部汇总已切换为${summaryCurrency}`);
        });
      }

      reductionModeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeReductionMode = btn.dataset.mode;
          renderReductionModal();
        });
      });

      const setReductionCurrency = (currency) => {
        reductionCurrency = currency;
        if (loanReduceCurrency) loanReduceCurrency.value = currency;
        if (mergeReduceCurrency) mergeReduceCurrency.value = currency;
        renderReductionModal();
      };
      if (reductionCurrencyUSDTBtn) reductionCurrencyUSDTBtn.addEventListener("click", () => setReductionCurrency("USDT"));
      if (reductionCurrencyARSBtn) reductionCurrencyARSBtn.addEventListener("click", () => setReductionCurrency("ARS"));
      if (loanReduceCurrency) {
        loanReduceCurrency.addEventListener("change", () => setReductionCurrency(loanReduceCurrency.value));
      }
      if (mergeReduceCurrency) {
        mergeReduceCurrency.addEventListener("change", () => setReductionCurrency(mergeReduceCurrency.value));
      }

      document.querySelectorAll("[data-reduction-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openReductionModal(btn.dataset.reductionMode, btn.dataset.loan || activeReductionLoan);
        });
      });

      [loanReduceAmount, loanReduceCurrency, loanReduceReason, periodReduceAmount, periodReduceRate, periodReduceReason, mergeReduceAmount, mergeReduceCurrency, mergeSplitMethod, mergeReduceReason]
        .filter(Boolean)
        .forEach((el) => {
          el.addEventListener("input", () => {
            if (el === mergeReduceAmount) mergeReduceDirty = true;
            if (document.getElementById("reductionModal").classList.contains("show")) {
              updateReductionPreview();
            }
          });
          el.addEventListener("change", () => {
            if (el === mergeReduceAmount) mergeReduceDirty = true;
            if (document.getElementById("reductionModal").classList.contains("show")) {
              updateReductionPreview();
            }
          });
        });

      document.querySelectorAll(".float-action")[0].addEventListener("click", () => {
        activeNoteTarget = activeCallTarget;
        renderNoteTargets();
        openModal("noteModal");
        showToast("已打开记录催记");
      });
      document.querySelectorAll(".float-action")[1].addEventListener("click", () => {
        renderSmsHistory();
        openModal("smsModal");
        showToast("已打开发送短信");
      });
      document.querySelectorAll(".float-action")[2].addEventListener("click", () => {
        activeCallTarget = "本人";
        activeCallNumber = callTargetsMap["本人"][0].number;
        activeCallStatus = "待呼出";
        activeNoteTarget = activeCallTarget;
        quickNoteDirty = false;
        setCallDocked(false);
        renderCallModal();
        openModal("callModal");
        showToast("已打开智能外呼");
      });

      const railCallBtn = document.getElementById("railCall");
      if (railCallBtn) {
        railCallBtn.addEventListener("click", () => {
          activeCallTarget = "本人";
          activeCallNumber = callTargetsMap["本人"][0].number;
          activeCallStatus = "待呼出";
          callStartedAt = null;
          stopCallTimer();
          activeNoteTarget = activeCallTarget;
          quickNoteDirty = false;
          setCallDocked(false);
          renderCallModal();
          openModal("callModal");
        });
      }
      const railSmsBtn = document.getElementById("railSms");
      if (railSmsBtn) railSmsBtn.addEventListener("click", () => {
        renderSmsHistory();
        openModal("smsModal");
        showToast("已打开发送短信");
      });
      const railNoteBtn = document.getElementById("railNote");
      if (railNoteBtn) railNoteBtn.addEventListener("click", () => {
        activeNoteTarget = activeCallTarget;
        renderNoteTargets();
        openModal("noteModal");
        showToast("已打开记录催记");
      });
      const railReductionBtn = document.getElementById("railReduction");
      if (railReductionBtn) {
        railReductionBtn.addEventListener("click", () => {
          openReductionModal("loan", activeReductionLoan || "loan1");
          showToast("已打开减免申请");
        });
      }
      const railLinkBtn = document.getElementById("railLink");
      if (railLinkBtn) railLinkBtn.addEventListener("click", () => {
        openModal("repaymentModal");
        showToast("已打开还款链接");
      });
      const sendLinkSmsBtn = document.getElementById("sendLinkSms");
      if (sendLinkSmsBtn) {
        sendLinkSmsBtn.addEventListener("click", () => {
          const linkPhoneValue = document.getElementById("linkPhone")?.value || "18******222";
          const phoneToTarget = {
            "18******222": "本人",
            "15******700": "家人",
            "13******562": "担保人"
          };
          const target = phoneToTarget[linkPhoneValue] || activeCallTarget;
          const time = new Date().toISOString().slice(0, 16).replace("T", " ");
          appendSmsHistory(target, "还款链接", linkPhoneValue, `已发送还款链接：${document.getElementById("linkValue")?.value || ""}`, time);
          showToast(`还款链接已发送：${linkPhoneValue}`);
          closeModal("repaymentModal");
        });
      }
      document.getElementById("submitReduction").addEventListener("click", () => {
        updateReductionConfirmPreview();
        openModal("reductionConfirmModal");
      });
      const confirmReductionSubmit = document.getElementById("confirmReductionSubmit");
      if (confirmReductionSubmit) {
        confirmReductionSubmit.addEventListener("click", () => {
          const modeLabel = activeReductionMode === "loan" ? "借据减免" : activeReductionMode === "period" ? "单期减免" : "合并减免";
          const time = new Date().toISOString().slice(0, 16).replace("T", " ");
          showToast(`${modeLabel}申请已提交`);
          appendCollectionTimeline({
            time,
            type: "减免",
            target: activeReductionLoan,
            result: "已申请减免",
            title: modeLabel,
            text: `${modeLabel}申请已提交，等待审批。`
          });
          closeModal("reductionConfirmModal");
          closeModal("reductionModal");
        });
      }
      document.getElementById("saveNote").addEventListener("click", () => {
        const followText = document.getElementById("followText")?.value || "";
        const noteResult = document.getElementById("noteResult")?.value || "积极";
        appendNoteHistory(activeNoteTarget, noteResult, followText, undefined, getNoteModalMeta());
        showToast(`催记已提交 · ${activeNoteTarget}`);
        closeModal("noteModal");
      });

      const saveQuickNoteBtn = document.getElementById("saveQuickNote");
      if (saveQuickNoteBtn) {
        saveQuickNoteBtn.addEventListener("click", () => {
          const result = quickNoteResultEl?.value || "跟进中";
          const noteText = quickNoteTextEl?.value || quickNoteTemplates[result] || quickNoteTemplates["跟进中"];
          appendCallHistory(activeCallTarget, result, noteText);
          showToast(`外呼记录已保存 · ${activeCallTarget} · ${result}`);
          renderRailSummary(caseLoanStatusMap[currentCaseLabel] || caseLoanStatusMap["正常"], caseStates[currentCaseLabel] || caseStates["正常"]);
          quickNoteDirty = false;
          renderCallModal();
        });
      }
      const callToNoteBtn = document.getElementById("callToNote");
      if (callToNoteBtn) {
        callToNoteBtn.addEventListener("click", () => {
          activeNoteTarget = activeCallTarget;
          renderNoteTargets();
          setCallDocked(true);
          renderCallModal();
          openModal("noteModal");
        });
      }
      if (quickNoteResultEl) {
        quickNoteResultEl.addEventListener("change", () => {
          if (!quickNoteDirty && quickNoteTextEl) {
            quickNoteTextEl.value = quickNoteTemplates[quickNoteResultEl.value] || quickNoteTemplates["跟进中"];
          }
          renderCallModal();
        });
      }
      if (quickNoteTextEl) {
        quickNoteTextEl.addEventListener("input", () => {
          quickNoteDirty = true;
        });
      }

      document.querySelectorAll(".modal-close").forEach((btn) => {
        btn.addEventListener("click", (event) => {
          const target = btn.dataset.close;
          if (target) closeModal(target);
          event.stopPropagation();
        });
      });

      // Hook chip groups inside the note modal
      document.querySelectorAll('.note-chips[data-chip-group]').forEach((group) => {
        group.addEventListener('click', (event) => {
          const btn = event.target.closest('.note-chip');
          if (!btn) return;
          group.querySelectorAll('.note-chip').forEach((item) => item.classList.toggle('active', item === btn));
        });
      });

      contactOverview.addEventListener("click", (event) => {
        const item = event.target.closest(".contact-overview-item");
        if (!item) return;
        const key = item.dataset.contactId;
        renderContactModal(key);
        openModal("contactModal");
      });
      document.querySelectorAll(".contact-overview-item").forEach((item) => {
        item.addEventListener("click", () => {
          renderContactModal(item.dataset.contactId);
          openModal("contactModal");
        });
      });

      document.getElementById("confirmCall").addEventListener("click", () => {
        showToast(`已发起呼叫：${activeCallTarget} · ${activeCallNumber}`);
        latestActionText = "呼叫中";
        activeCallStatus = "呼叫中";
        callStartedAt = Date.now();
        startCallTimer();
        if (quickNoteResultEl && quickNoteTextEl) {
          const result = quickNoteResultEl.value || "跟进中";
          appendCallHistory(activeCallTarget, result, quickNoteTextEl.value || quickNoteTemplates[result] || quickNoteTemplates["跟进中"]);
        }
        renderCallModal();
        renderRailSummary(caseLoanStatusMap[currentCaseLabel] || caseLoanStatusMap["正常"], caseStates[currentCaseLabel] || caseStates["正常"]);
      });

      const hangUpCallBtn = document.getElementById("hangUpCall");
      if (hangUpCallBtn) {
        hangUpCallBtn.addEventListener("click", () => {
          if (activeCallStatus !== "呼叫中") return;
          const durationText = formatCallDuration(callStartedAt);
          showToast(`已挂机：${activeCallTarget} · ${activeCallNumber}`);
          stopCallTimer();
          activeCallStatus = "已挂断";
          callStartedAt = null;
          latestActionText = "已挂机";
          appendCollectionTimeline({
            type: "外呼",
            target: activeCallTarget,
            result: "已挂机",
            title: "已挂机",
            text: `本次呼叫结束，用时 ${durationText}。`
          });
          renderCallModal();
          renderRailSummary(caseLoanStatusMap[currentCaseLabel] || caseLoanStatusMap["正常"], caseStates[currentCaseLabel] || caseStates["正常"]);
        });
      }

      const toggleCallDockBtn = document.getElementById("toggleCallDock");
      if (toggleCallDockBtn) {
        toggleCallDockBtn.addEventListener("click", () => {
          setCallDocked(!callDocked);
          renderCallModal();
          showToast(callDocked ? "外呼已挂起" : "外呼已展开");
        });
      }

      renderCallModal();
      renderNoteTargets();
      renderSmsHistory();
      renderCollectionSummary();
      renderCollectionTimeline();

      syncToolbarVisibility("loan");
      setCaseState("逾期");
    