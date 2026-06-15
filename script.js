const SITE_CONFIG = {
  fundingGoal: 12000000,
  currentFunds: 7650000,
  marketingBudgetRatio: 0.32,
  budgetBreakdown: [
    {
      label: "預告片與主視覺投放",
      ratio: 0.34,
      note: "短版預告、角色海報、串流與社群影音廣告。"
    },
    {
      label: "互動網站與角色訊號營運",
      ratio: 0.22,
      note: "文本互動、電子報分眾、觀眾任務與資料視覺維護。"
    },
    {
      label: "影展、公關與媒體試映",
      ratio: 0.18,
      note: "媒體包、試映場、專訪素材與影評人觸及。"
    },
    {
      label: "社群活動與實體快閃",
      ratio: 0.16,
      note: "折維爐體驗展、粉絲任務、校園與創作者合作。"
    },
    {
      label: "備援與成效優化",
      ratio: 0.1,
      note: "廣告 A/B 測試、成效追蹤與臨時聲量加碼。"
    }
  ],
  tiers: [
    {
      title: "觀測者",
      amount: 600,
      summary: "適合第一次進入折維世界的觀眾。",
      perks: ["數位感謝名單", "角色訊號電子報", "預告片優先觀看"]
    },
    {
      title: "錨點成員",
      amount: 1800,
      summary: "把你的名字固定在電影製作紀錄中。",
      perks: ["片尾感謝名單", "限定概念桌布", "線上主創映後 Q&A"]
    },
    {
      title: "折維協議",
      amount: 5200,
      summary: "參與上映前核心互動與收藏內容。",
      perks: ["限量海報", "劇本節選 PDF", "首映抽選資格"]
    },
    {
      title: "高維贊助",
      amount: 16800,
      summary: "給品牌、影迷社群與深度支持者的方案。",
      perks: ["雙人特映席次", "製作手札", "網站支持者專頁露出"]
    }
  ],
  characters: {
    lin: {
      name: "林晏",
      signal: "SIGNAL 07",
      opening: "折維爐不是機器，它更像一個正在被我們吵醒的器官。你想查看哪一段紀錄？",
      choices: [
        {
          label: "查看第一次物質化",
          reply: "白光結束後，艙內多出一克碳。所有人都在歡呼，只有監測器顯示：基地少了一條本來會存在的走廊。"
        },
        {
          label: "詢問錨點代價",
          reply: "錨點不是犧牲生命而已，是讓一個人替整個現實承受所有未完成的分岔。"
        }
      ]
    },
    shen: {
      name: "沈知白",
      signal: "ENGINEER LOG",
      opening: "我知道他們會把折維技術變成武器，但我也看過缺電城市裡的醫院。你要我先交出哪份資料？",
      choices: [
        {
          label: "公開企業壓力",
          reply: "曜核集團要的是一公斤稀有金屬樣本。投資人不在乎高維是不是疼痛，他們只看見成本歸零。"
        },
        {
          label: "保留林晏訊息",
          reply: "最後通訊裡她說：幫我記得，我不是公式。我把這句話藏在每一次系統啟動音裡。"
        }
      ]
    },
    eve: {
      name: "伊芙",
      signal: "NONLINEAR RESPONSE",
      opening: "你們稱我為來訪者，但你們一直在我們之內。請選擇一個你願意失去的可能性。",
      choices: [
        {
          label: "失去一座城市的記憶",
          reply: "城市仍在地圖上，卻沒有人記得為何建造它。它會成為一克鈦，冰冷、純淨、無辜。"
        },
        {
          label: "拒絕交換",
          reply: "拒絕是第一個真正的答案。當三維生命停止索取，高維也會停止回看。"
        }
      ]
    }
  }
};

const moneyFormatter = new Intl.NumberFormat("zh-TW", {
  maximumFractionDigits: 0
});

const percentFormatter = new Intl.NumberFormat("zh-TW", {
  style: "percent",
  maximumFractionDigits: 0
});

function formatMoney(value) {
  return `NT$ ${moneyFormatter.format(value)}`;
}

function renderFunding() {
  const percent = Math.min(SITE_CONFIG.currentFunds / SITE_CONFIG.fundingGoal, 1);
  const marketingBudget = SITE_CONFIG.fundingGoal * SITE_CONFIG.marketingBudgetRatio;

  document.querySelector("#currentFunds").textContent = formatMoney(SITE_CONFIG.currentFunds);
  document.querySelector("#fundingGoal").textContent = `目標 ${formatMoney(SITE_CONFIG.fundingGoal)}`;
  document.querySelector("#fundingPercent").textContent = percentFormatter.format(percent);
  document.querySelector("#marketingRatio").textContent = percentFormatter.format(SITE_CONFIG.marketingBudgetRatio);
  document.querySelector("#marketingBudget").textContent = formatMoney(marketingBudget);
  document.querySelector("#fundingStatus").textContent = percent >= 1 ? "FUNDED" : "ACTIVE";

  requestAnimationFrame(() => {
    document.querySelector("#fundingBar").style.width = `${percent * 100}%`;
  });
}

function renderTiers() {
  const tierGrid = document.querySelector("#tierGrid");
  tierGrid.innerHTML = SITE_CONFIG.tiers
    .map(
      (tier) => `
        <article class="tier-card">
          <div>
            <h3>${tier.title}</h3>
            <strong>${formatMoney(tier.amount)}</strong>
          </div>
          <p>${tier.summary}</p>
          <ul>${tier.perks.map((perk) => `<li>${perk}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");
}

function renderBudget() {
  const marketingBudget = SITE_CONFIG.fundingGoal * SITE_CONFIG.marketingBudgetRatio;
  const budgetList = document.querySelector("#budgetList");

  budgetList.innerHTML = SITE_CONFIG.budgetBreakdown
    .map((item) => {
      const amount = marketingBudget * item.ratio;
      return `
        <article class="budget-item">
          <header>
            <strong>${item.label}</strong>
            <span>${percentFormatter.format(item.ratio)}｜${formatMoney(amount)}</span>
          </header>
          <div class="budget-meter" aria-hidden="true"><span style="width: ${item.ratio * 100}%"></span></div>
          <p>${item.note}</p>
        </article>
      `;
    })
    .join("");
}

function renderCharacter(characterKey) {
  const character = SITE_CONFIG.characters[characterKey];
  const messageStack = document.querySelector("#messageStack");
  const choiceGrid = document.querySelector("#choiceGrid");

  document.querySelector("#characterName").textContent = character.name;
  document.querySelector("#signalState").textContent = character.signal;
  messageStack.innerHTML = `<div class="message">${character.opening}</div>`;
  choiceGrid.innerHTML = character.choices
    .map((choice, index) => `<button type="button" data-choice="${index}">${choice.label}</button>`)
    .join("");

  choiceGrid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = character.choices[Number(button.dataset.choice)];
      messageStack.innerHTML = `
        <div class="message">${character.opening}</div>
        <div class="message user">${choice.label}</div>
        <div class="message">${choice.reply}</div>
      `;
    });
  });
}

function bindCharacterTabs() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      renderCharacter(tab.dataset.character);
    });
  });
}

function drawSpacefield() {
  const canvas = document.querySelector("#spacefield");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let points = [];

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    points = Array.from({ length: Math.round((width * height) / 18000) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(105, 221, 255, 0.22)";
    ctx.lineWidth = 1;

    points.forEach((point, index) => {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;

      for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
        const next = points[nextIndex];
        const distance = Math.hypot(point.x - next.x, point.y - next.y);
        if (distance < 126) {
          ctx.globalAlpha = 1 - distance / 126;
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
      }
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  resize();
  animate();
  window.addEventListener("resize", resize);
}

renderFunding();
renderTiers();
renderBudget();
bindCharacterTabs();
renderCharacter("lin");
drawSpacefield();
