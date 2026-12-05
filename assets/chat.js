// "Ask our data" widget, from the BA777 starter kit. Demo mode answers from the FAQ below.
// For a real model on Vercel: add ANTHROPIC_API_KEY in Project Settings, then set CHAT_ENDPOINT = "/api/chat".
const CHAT_ENDPOINT = null;
const STARTERS = ["Is AI replacing workers?", "Did wages grow?", "Where is hiring holding up?"];
const FAQ = [
  [/\bunemploy\w*/i, "We didn't measure the unemployment rate. We looked at employment counts, wages, job openings and layoffs."],
  // \b word boundaries stop false hits inside other words ("because", "executives", "accurate", "follow")
  [/\b(caus\w*|replac\w*|tak(e|es|ing) (away )?(our |my |people'?s? )?jobs)\b/i, "Our results show what moved together, not cause and effect. Jobs grew in every exposure group, so we found no sign that AI is replacing workers overall from 2023 to 2025."],
  [/\b(advice|should i|job seekers?|careers?|avoid\w*)\b/i, "Don't avoid high-exposure fields. Look for roles where AI supports the work, and build skills that complement AI."],
  [/\b(wages?|pay\w*|salar\w*|earn\w*)\b/i, "High-exposure occupations paid the most, but their median wages grew the slowest: +6.00%, against +7.99% for Moderate and +7.53% for Low."],
  [/\b(openings?|hiring|hire[sd]?|demand)\b/i, "Job openings fell in all 16 industries from 2023 to 2025, but least in high-exposure industries (−17.80%), compared with Moderate (−24.09%) and Low (−33.76%)."],
  [/\b(layoffs?|laid off|fired|cuts?)\b/i, "Hardware had the most people laid off: 87,602 across 68 events. Its layoff events fell from 36 in 2023 to 14 in 2025. Layoffs.fyi mostly covers tech companies."],
  [/\b(lost|los(e|es|ing)|declin\w*|shrink\w*)\b/i, "The share of occupations that lost jobs was lowest in Moderate (40.1%), highest in Low (56.1%), with High in between (50.6%)."],
  [/\b(jobs?|employ\w*|grow\w*)\b/i, "Employment grew in all three groups. Moderate grew fastest (+2.59%, about 1.54 million jobs); High grew 0.73% and Low 0.76%."],
  [/\b(interest|rates?|fed|federal funds)\b/i, "Interest rates rose through 2023, peaking at 5.33%, and then came down. That likely slowed hiring too, which is one reason we can't say AI caused the changes."],
  [/\b(tiers?|exposure|high|moderate|low|groups?)\b/i, "We matched 667 occupations to AI exposure scores and split them by quartile: High (170), Moderate (324) and Low (173)."],
  [/\b(sources?|data\w*|where)\b/i, "BLS employment and wage data (OEWS), AI exposure scores by Felten, Raj and Seamans, BLS job openings (JOLTS), Layoffs.fyi, S&P 500 prices, SEC filings and the federal funds rate, 2023 to 2025."],
];
(function () {
  const btn = Object.assign(document.createElement("button"), { id: "chat-btn", textContent: "Ask our data" });
  const box = document.createElement("div"); box.id = "chat";
  box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Ask our data");
  box.innerHTML = '<div class="hd">Ask our data <small>demo bot</small></div><div class="log" aria-live="polite"></div><form><input placeholder="e.g. Did wages grow?" aria-label="Question"><button>Send</button></form>';
  document.body.append(btn, box);
  const log = box.querySelector(".log"), form = box.querySelector("form"), input = box.querySelector("input");
  const say = (t, who) => { const d = document.createElement("div"); d.className = "m " + who; d.textContent = t; log.append(d); log.scrollTop = log.scrollHeight; };
  btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "chat");
  const setOpen = (open) => {
    box.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open));
    if (!open) return btn.focus();
    if (!log.children.length) {
      say("Hi! I answer questions about how AI exposure relates to U.S. jobs, wages and hiring from 2023 to 2025. Try one of these:", "b");
      const chips = document.createElement("div"); chips.className = "starters";
      for (const s of STARTERS) {
        const c = Object.assign(document.createElement("button"), { type: "button", textContent: s });
        c.onclick = () => { input.value = s; form.requestSubmit(); };
        chips.append(c);
      }
      log.append(chips);
    }
    input.focus();
  };
  btn.onclick = () => setOpen(!box.classList.contains("open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) setOpen(false); });
  form.onsubmit = async (e) => {
    e.preventDefault(); const q = input.value.trim(); if (!q) return; input.value = ""; log.querySelector(".starters")?.remove(); say(q, "u");
    if (CHAT_ENDPOINT) {
      try { const r = await fetch(CHAT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
            const data = await r.json(); say(data.answer || "Sorry, I couldn't get an answer.", "b"); }
      catch { say("Sorry, the chat service is unavailable.", "b"); }
      return;
    }
    const hit = FAQ.find(([re]) => re.test(q));
    say(hit ? hit[1] : "I'm a demo bot. Try asking about jobs, wages, job openings, layoffs, interest rates or the data sources.", "b");
  };
})();
