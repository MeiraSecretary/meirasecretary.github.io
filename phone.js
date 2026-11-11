// The hero phone: a small, clickable copy of the app's own screens
// (Today, Trips, Tasks, the Menu sheet, chat and voice). Sample data only —
// nothing here talks to a server. Every string comes from T[L], so the Hebrew
// and English pages cannot drift apart in behaviour.
(function () {
  "use strict";
  const root = document.getElementById("app-phone");
  if (!root) return;
  const L = document.documentElement.lang === "he" ? "he" : "en";

  const T = {
    en: {
      wk: "SMTWTFS", tabs: ["Today", "Trips", "Tasks", "Menu"],
      days: ["Sun 11 Oct", "Mon 12 Oct", "Today", "Tomorrow", "Thu 15 Oct", "Fri 16 Oct", "Sat 17 Oct"],
      sub: ["Nothing planned", "Nothing planned", "Tue 13 Oct · {n} left", "Wed 14 Oct · 2 planned", "Nothing planned", "Nothing planned", "Nothing planned"],
      empty: "Nothing planned. Enjoy the quiet.",
      wake: "Wake up", wakem: "45 min to get ready, then leave at 08:28",
      prep: "Review your notes", prepm: "25 min · before the rush",
      leave: "🚪 Leave 08:28 · 🚌 Bus 29", arr: "arrive 09:44",
      ev: "Job interview", evm: "Ra'anana · 8 min walk from the stop", ok: "On time ✓",
      free: "Free 11:00–13:30", dur: "2h 30m",
      home: "🚪 Leave 13:30 · 🚌 Bus 29", homea: "home 14:38",
      t_wake: "Wake up", t_wakem: "45 min to get ready, then leave at 07:12",
      t_leg: "🚪 Leave 07:12 · 🚴 14 min", t_arr: "arrive 07:26",
      t_gym: "Gym", t_gymm: "Space Gym · ~60 min", t_zoom: "Team stand-up", t_zoomm: "Video call · no trip",
      trips: "Trips", tripsSub: "2 trips · 2h 24m on the way", next: "in 12 min",
      leg1: "To the interview", leg1m: "🚌 Bus 29 · 1h 16m · arrive 09:44",
      s1: "🚪 Leave home 08:28", s2: "🚶 8 min walk to the stop", s3: "🚌 Bus 29 · 08:36 → 09:36", s4: "📍 Ra'anana · on time",
      why: "Why this way? No train reaches Ra'anana, and Bus 29 gets you there 16 min early.",
      leg2: "Way home", leg2m: "🚌 Bus 29 · 1h 08m · home 14:38",
      tasks: "Tasks", tasksSub: "{n} to do today",
      tk: ["Print two copies of my CV", "Reply to the recruiter", "Book the dentist", "Buy a bus pass top-up"],
      tkm: ["Must · before 08:20", "Have to · 10 min", "Need to · this week", "Nice to do"],
      pts: "+10 ⭐",
      menu: "Menu", you: "Koral", youm: "Level 3 · On a Roll 🔥 · 12-day streak",
      m1: "Calendars", m1v: "Google · Outlook · phone", m2: "I have a car", m3: "Nudge meter", m3v: ["Gentle", "Steady", "Firm"],
      m4: "Study mode", m4v: "Blocks WhatsApp, Instagram, TikTok", m5: "AI assistants", m5v: "Claude · ChatGPT · Cursor",
      meira: "Meira", ph: "Message Meira",
      hi: "Hey! Ready to light up your day? 🌟 What's on your mind?",
      q1: "What's left today?", a1: "Three things: review your notes, leave at 08:28 for Bus 29, interview at 10:00 🎯",
      q2: "When do I leave?", a2: "08:28. Bus 29 leaves the stop at 08:36 and you arrive 09:44, 16 min early 🚌",
      q3: "Can I fit a coffee after?", a3: "Yes. You're free 11:00–13:30, and there's a café 4 min from the interview ☕",
      any: "Here I only play a sample day. In the app I answer from your real calendar 😊",
      gapHi: "You're free 11:00–13:30. Want me to put something there?",
      g1: "💪 Gym", g2: "📌 Groceries", g3: "Keep it free",
      gDone: "Done. I added {x} at 11:00 ✨", gKeep: "Got it. I'll keep 11:00–13:30 clear.",
      gym: "Gym", groc: "Groceries", addedm: "45 min · added by Meira",
      listening: "LISTENING", said: "Remind me to bring my CV", tapSend: "Tap Send when you're done",
      cancel: "Cancel", send: "Send ›", done: "Done",
      vReply: "Done. I'll remind you at 08:20, just before you leave ✓", vTask: "Bring my CV", vTaskm: "Must · reminder 08:20",
    },
    he: {
      wk: "אבגדהוש", tabs: ["היום", "נסיעות", "משימות", "תפריט"],
      days: ["יום א׳ 11.10", "יום ב׳ 12.10", "היום", "מחר", "יום ה׳ 15.10", "יום ו׳ 16.10", "שבת 17.10"],
      sub: ["אין תוכניות", "אין תוכניות", "יום ג׳ 13.10 · נשארו {n}", "יום ד׳ 14.10 · 2 מתוכננים", "אין תוכניות", "אין תוכניות", "אין תוכניות"],
      empty: "אין תוכניות. תיהנו מהשקט.",
      wake: "להתעורר", wakem: "45 דק׳ התארגנות, ואז יוצאים ב-08:28",
      prep: "לעבור על החומר", prepm: "25 דק׳ · לפני הלחץ",
      leave: "🚪 יוצאים 08:28 · 🚌 קו 29", arr: "מגיעים 09:44",
      ev: "ראיון עבודה", evm: "רעננה · 8 דק׳ הליכה מהתחנה", ok: "בזמן ✓",
      free: "פנוי 11:00–13:30", dur: "2:30 ש׳",
      home: "🚪 יוצאים 13:30 · 🚌 קו 29", homea: "בבית 14:38",
      t_wake: "להתעורר", t_wakem: "45 דק׳ התארגנות, ואז יוצאים ב-07:12",
      t_leg: "🚪 יוצאים 07:12 · 🚴 14 דק׳", t_arr: "מגיעים 07:26",
      t_gym: "אימון", t_gymm: "Space Gym · כ-60 דק׳", t_zoom: "ישיבת צוות", t_zoomm: "שיחת וידאו · בלי נסיעה",
      trips: "נסיעות", tripsSub: "2 נסיעות · 2:24 ש׳ בדרך", next: "בעוד 12 דק׳",
      leg1: "לראיון", leg1m: "🚌 קו 29 · 1:16 ש׳ · מגיעים 09:44",
      s1: "🚪 יוצאים מהבית 08:28", s2: "🚶 8 דק׳ הליכה לתחנה", s3: "🚌 קו 29 · 08:36 ← 09:36", s4: "📍 רעננה · בזמן",
      why: "למה ככה? אין רכבת לרעננה, וקו 29 מביא אתכם 16 דק׳ לפני.",
      leg2: "הדרך הביתה", leg2m: "🚌 קו 29 · 1:08 ש׳ · בבית 14:38",
      tasks: "משימות", tasksSub: "{n} לעשות היום",
      tk: ["להדפיס שני עותקים של קורות החיים", "לענות למגייסת", "לקבוע תור לרופא שיניים", "לטעון רב-קו"],
      tkm: ["חובה · לפני 08:20", "צריך · 10 דק׳", "כדאי · השבוע", "נחמד לעשות"],
      pts: "+10 ⭐",
      menu: "תפריט", you: "קורל", youm: "רמה 3 · בתנופה 🔥 · רצף של 12 ימים",
      m1: "יומנים", m1v: "Google · Outlook · הטלפון", m2: "יש לי רכב", m3: "מד הדחיפה", m3v: ["עדין", "יציב", "תקיף"],
      m4: "מצב לימוד", m4v: "חוסם WhatsApp, Instagram, TikTok", m5: "עוזרי AI", m5v: "Claude · ChatGPT · Cursor",
      meira: "מאירה", ph: "הודעה למאירה",
      hi: "היי! מוכנים להאיר את היום? 🌟 מה על הפרק?",
      q1: "מה נשאר היום?", a1: "שלושה דברים: לעבור על החומר, לצאת ב-08:28 לקו 29, וראיון ב-10:00 🎯",
      q2: "מתי אני יוצאת?", a2: "08:28. קו 29 יוצא מהתחנה ב-08:36 ואת מגיעה ב-09:44, 16 דק׳ לפני 🚌",
      q3: "יש זמן לקפה אחרי?", a3: "כן. את פנויה 11:00–13:30, ויש בית קפה 4 דק׳ מהראיון ☕",
      any: "כאן אני מציגה יום לדוגמה. באפליקציה אני עונה מהיומן האמיתי שלכם 😊",
      gapHi: "את פנויה 11:00–13:30. לשים שם משהו?",
      g1: "💪 אימון", g2: "📌 קניות", g3: "להשאיר פנוי",
      gDone: "בוצע. הוספתי {x} ב-11:00 ✨", gKeep: "סגור. 11:00–13:30 נשאר פנוי.",
      gym: "אימון", groc: "קניות", addedm: "45 דק׳ · נוסף על ידי מאירה",
      listening: "מקשיבה", said: "תזכירי לי להביא קורות חיים", tapSend: "לחצו שלח כשסיימתם",
      cancel: "ביטול", send: "שלח ›", done: "סיום",
      vReply: "בוצע. אזכיר לך ב-08:20, רגע לפני היציאה ✓", vTask: "להביא קורות חיים", vTaskm: "חובה · תזכורת 08:20",
    },
  }[L];

  const S = { tab: 0, day: 2, sheet: null, added: null, keep: false, done: {}, voiceTask: false, voice: 0, msgs: [], chips: [], car: false, nudge: 1, open: 0 };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const row = (t, ico, body, cls) => `<li class="r ${cls || ""}"><span class="t">${t}</span>${ico ? `<i class="ico">${ico}</i>` : '<i class="dotp"></i>'}<div>${body}</div></li>`;
  const card = (b, m, extra, cls) => `<div class="card ${cls || ""}">${extra || ""}<b>${b}</b><small>${m}</small></div>`;
  const leg = (chip, arr) => `<span class="chip">${chip}</span> <small class="arr">${arr}</small>`;

  function today() {
    if (S.day === 2) {
      const mid = S.added
        ? row("11:00", "", card(S.added === "gym" ? T.gym : T.groc, T.addedm, `<span class="cat">${S.added === "gym" ? "💪" : "📌"}</span>`))
        : S.keep ? "" : `<li class="r"><span class="t"></span><i class="dotp ghost"></i><button class="free" data-a="gap"><i>＋</i><b>${T.free}</b><small>${T.dur}</small></button></li>`;
      return row("07:10", "⏰", `<b>${T.wake}</b><small>${T.wakem}</small>`, "r-wake")
        + row("07:18", "", card(T.prep, T.prepm))
        + row("", "🚌", leg(T.leave, T.arr))
        + row("10:00", "", card(T.ev, T.evm, '<span class="cat">🎯</span>', "hot") .replace("</small></div>", `</small><span class="ok">${T.ok}</span></div>`))
        + mid
        + row("", "🚌", leg(T.home, T.homea));
    }
    if (S.day === 3) {
      return row("06:27", "⏰", `<b>${T.t_wake}</b><small>${T.t_wakem}</small>`, "r-wake")
        + row("", "🚴", leg(T.t_leg, T.t_arr))
        + row("07:30", "", card(T.t_gym, T.t_gymm, '<span class="cat">💪</span>'))
        + row("09:30", "", card(T.t_zoom, T.t_zoomm, '<span class="cat">💻</span>'));
    }
    return "";
  }
  function left() { return 4 - (S.done.ev ? 1 : 0) + (S.added ? 1 : 0); }

  function view() {
    if (S.tab === 1) {
      const leg1 = `<button class="tleg ${S.open === 0 ? "open" : ""}" data-a="leg" data-i="0"><span class="t">08:28</span><div><b>${T.leg1}</b><small>${T.leg1m}</small></div><em>${T.next}</em></button>`
        + (S.open === 0 ? `<ol class="steps2"><li>${T.s1}</li><li>${T.s2}</li><li>${T.s3}</li><li class="good">${T.s4}</li></ol><p class="why">${T.why}</p>` : "");
      const leg2 = `<button class="tleg ${S.open === 1 ? "open" : ""}" data-a="leg" data-i="1"><span class="t">13:30</span><div><b>${T.leg2}</b><small>${T.leg2m}</small></div></button>`;
      return `<div class="ah"><h3>${T.trips}</h3><p>${T.tripsSub}</p></div>
        <div class="map" aria-hidden="true"><svg viewBox="0 0 280 120" preserveAspectRatio="none"><path d="M0 84h280M0 36h280M70 0v120M190 0v120" stroke="#F1E8D6" stroke-width="6" fill="none"/><path class="route" d="M34 96C70 96 70 60 110 60s60 10 90-14 30-22 46-22" stroke="#E5A93A" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="34" cy="96" r="7" fill="#FFFDF7" stroke="#574326" stroke-width="3"/><circle cx="246" cy="24" r="8" fill="#F1C24E" stroke="#FFFDF7" stroke-width="3"/></svg><span class="pinl a">🏠</span><span class="pinl b">🎯</span></div>
        <div class="legs">${leg1}${leg2}</div>`;
    }
    if (S.tab === 2) {
      const items = T.tk.map((x, i) => [i, x, T.tkm[i]]);
      if (S.voiceTask) items.unshift(["v", T.vTask, T.vTaskm]);
      const n = items.filter((x) => !S.done[x[0]]).length;
      return `<div class="ah"><h3>${T.tasks}</h3><p>${T.tasksSub.replace("{n}", n)}</p></div><ul class="tk">`
        + items.map(([i, x, m]) => `<li><button class="${S.done[i] ? "done" : ""}" data-a="tick" data-i="${i}"><i>${S.done[i] ? "✓" : ""}</i><span><b>${x}</b><small>${m}</small></span></button></li>`).join("") + "</ul>";
    }
    const days = [...T.wk].map((c, i) => `<button class="wd${i === S.day ? " sel" : ""}${i < 2 ? " past" : ""}${i === 2 ? " now" : ""}" data-a="day" data-i="${i}"><i>${c}</i><b class="t">${11 + i}</b></button>`).join("");
    const rows = today();
    return `<div class="ah"><h3>${T.days[S.day]} <small>▾</small></h3><p>${T.sub[S.day].replace("{n}", left())}</p></div>
      <div class="week">${days}</div>
      ${rows ? `<ol class="rail">${rows}</ol>` : `<p class="empty"><span>🌤️</span>${T.empty}</p>`}`;
  }

  function sheet() {
    if (S.sheet === "menu") {
      return `<div class="sheet"><i class="grab"></i><div class="sh"><b>${T.menu}</b><button data-a="close" aria-label="✕">✕</button></div>
        <div class="me"><svg class="coin" aria-hidden="true"><use href="#coin"/></svg><div><b>${T.you}</b><small>${T.youm}</small></div></div>
        <div class="rows">
          <div><span>🗓️ ${T.m1}</span><small>${T.m1v}</small></div>
          <button data-a="car"><span>🚗 ${T.m2}</span><i class="sw ${S.car ? "on" : ""}"></i></button>
          <div><span>🔔 ${T.m3}</span><span class="seg3">${T.m3v.map((v, i) => `<button class="${i === S.nudge ? "on" : ""}" data-a="nudge" data-i="${i}">${v}</button>`).join("")}</span></div>
          <div><span>📵 ${T.m4}</span><small>${T.m4v}</small></div>
          <div><span>🤖 ${T.m5}</span><small>${T.m5v}</small></div>
        </div></div>`;
    }
    if (S.sheet === "chat") {
      return `<div class="sheet tall"><div class="sh"><svg class="coin" aria-hidden="true"><use href="#coin"/></svg><b>${T.meira}</b><button data-a="close" aria-label="✕">✕</button></div>
        <ol class="msgs">${S.msgs.map((m) => `<li class="${m.me ? "me" : ""}${m.dots ? " dots" : ""}">${m.dots ? "<i></i><i></i><i></i>" : esc(m.t)}</li>`).join("")}</ol>
        <div class="chips">${S.chips.map((c, i) => `<button data-a="chip" data-i="${i}">${c[0]}</button>`).join("")}</div>
        <form class="comp" data-a="say"><input placeholder="${T.ph}" aria-label="${T.ph}" maxlength="80"><button type="button" class="soft" data-a="voice" aria-label="🎙️">🎙️</button><button class="gold" aria-label="›">›</button></form></div>`;
    }
    if (S.sheet === "voice") {
      return S.voice < 2
        ? `<div class="sheet voice"><i class="grab"></i><p class="eye">${T.listening}</p><div class="wave" aria-hidden="true">${"<i></i>".repeat(9)}</div><p class="said" id="said"></p><small>${T.tapSend}</small><div class="two"><button class="ghost" data-a="close">${T.cancel}</button><button class="gold" data-a="vsend">${T.send}</button></div></div>`
        : `<div class="sheet voice"><i class="grab"></i><ol class="msgs"><li class="me">${T.said}</li><li>${T.vReply}</li></ol><div class="two"><button class="gold" data-a="close">${T.done}</button></div></div>`;
    }
    return "";
  }

  let typer = null;
  function draw() {
    clearInterval(typer);
    root.innerHTML = `<div class="screen app live" data-tab="${S.tab}">
      <div class="statusbar"><span class="t">07:10</span><span>▂▄▆ ◔</span></div>
      <div class="view">${view()}</div>
      <nav class="tabbar">
        <button class="${S.tab === 0 ? "on" : ""}" data-a="tab" data-i="0"><i>☀️</i>${T.tabs[0]}</button>
        <button class="${S.tab === 1 ? "on" : ""}" data-a="tab" data-i="1"><i>🗺️</i>${T.tabs[1]}</button>
        <span class="talk"><button data-a="voice" aria-label="🎙️">🎙️</button><u></u><button data-a="chat" aria-label="💬">💬</button></span>
        <button class="${S.tab === 2 ? "on" : ""}" data-a="tab" data-i="2"><i>☑️</i>${T.tabs[2]}</button>
        <button class="${S.sheet === "menu" ? "on" : ""}" data-a="menu"><i>☰</i>${T.tabs[3]}</button>
      </nav>
      ${S.sheet ? `<div class="scrim" data-a="close"></div>${sheet()}` : ""}
    </div>`;
    const ol = root.querySelector(".msgs"); if (ol) ol.scrollTop = ol.scrollHeight;
    const said = root.querySelector("#said");
    if (said) {
      if (S.voice === 1) said.textContent = T.said;
      else { let n = 0; typer = setInterval(() => { said.textContent = T.said.slice(0, ++n); if (n >= T.said.length) { clearInterval(typer); S.voice = 1; } }, 55); }
    }
  }

  function reply(text, after) {
    S.msgs.push({ dots: 1 }); draw();
    setTimeout(() => { S.msgs = S.msgs.filter((m) => !m.dots); S.msgs.push({ t: text }); if (after) after(); draw(); }, 800);
  }
  function openChat(gap) {
    S.sheet = "chat";
    S.msgs = [{ t: gap ? T.gapHi : T.hi }];
    S.chips = gap ? [[T.g1, "gym"], [T.g2, "groc"], [T.g3, "keep"]] : [[T.q1, T.a1], [T.q2, T.a2], [T.q3, T.a3]];
    S.gap = !!gap;
  }

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b || b.tagName === "FORM") return;
    const a = b.dataset.a, i = b.dataset.i;
    if (a === "tab") { S.tab = +i; S.sheet = null; }
    else if (a === "day") S.day = +i;
    else if (a === "menu") S.sheet = "menu";
    else if (a === "close") S.sheet = null;
    else if (a === "chat") openChat(false);
    else if (a === "gap") openChat(true);
    else if (a === "voice") { S.sheet = "voice"; S.voice = 0; }
    else if (a === "vsend") { S.voice = 2; S.voiceTask = true; }
    else if (a === "car") S.car = !S.car;
    else if (a === "nudge") S.nudge = +i;
    else if (a === "leg") S.open = S.open === +i ? -1 : +i;
    else if (a === "tick") { S.done[i] = !S.done[i]; if (S.done[i]) toast(); }
    else if (a === "chip") {
      const c = S.chips[+i]; S.msgs.push({ t: c[0], me: 1 });
      if (S.gap) {
        S.chips = [];
        if (c[1] === "keep") reply(T.gKeep, () => { S.keep = true; });
        else reply(T.gDone.replace("{x}", c[1] === "gym" ? T.gym : T.groc), () => { S.added = c[1]; S.tab = 0; S.day = 2; });
      } else { S.chips.splice(+i, 1); reply(c[1]); }
      return;
    }
    draw();
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = e.target.querySelector("input").value.trim(); if (!v) return;
    S.msgs.push({ t: v, me: 1 }); reply(T.any);
  });
  function toast() {
    const t = document.createElement("span"); t.className = "pts"; t.textContent = T.pts;
    setTimeout(() => { const s = root.querySelector(".screen"); if (s) { s.appendChild(t); setTimeout(() => t.remove(), 1200); } }, 0);
  }
  root.removeAttribute("role"); root.removeAttribute("aria-label");
  draw();
})();
