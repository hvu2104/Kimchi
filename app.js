// U-PGEON, bản thử nghiệm chạy hoàn toàn trên trình duyệt.
// Mọi thứ người dùng tạo ra (tài khoản, review, câu hỏi, hạn đã lưu) nằm trong localStorage của chính máy đó.
(() => {
  "use strict";
  const UP = window.UP;
  const PAGE = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "");
  // Từ ngắn (dưới 4 ký tự) phải khớp ở đầu một từ: "am" khớp "âm" nhưng không khớp "tham".
  const has = (text, w) => w.length >= 4 ? text.includes(w) : (" " + text.replace(/[^a-z0-9]+/g, " ")).includes(" " + w.replace(/[^a-z0-9]/g, ""));
  const vn = n => n.toFixed(1).replace(".", ",");
  const fmt = iso => iso.slice(0, 10).split("-").reverse().join("/");
  const todayISO = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const daysLeft = iso => Math.round((new Date(iso) - new Date(todayISO())) / 864e5);
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- Lưu trữ cục bộ ----------
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem("up-" + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("up-" + k, JSON.stringify(v)); } catch { toast("Trình duyệt không cho lưu dữ liệu (chế độ ẩn danh?)."); } },
    clearAll() { Object.keys(localStorage).filter(k => k.startsWith("up-")).forEach(k => localStorage.removeItem(k)); }
  };
  const user = () => store.get("user", null);
  const nameOf = (anon) => anon ? "Ẩn danh" : (user()?.name || "Ẩn danh");

  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3600);
  }
  // Chuyển tới trang đăng nhập, quay lại đúng chỗ sau khi đăng nhập
  const needLogin = () => { location.href = "dang-nhap.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search + location.hash); };

  // ---------- Kiểm duyệt nội dung (chạy trước khi lưu) ----------
  // So khớp CÓ DẤU: bỏ dấu thì "ngữ âm", "ngôn ngữ" thành "ngu" và bị chặn nhầm.
  const BAD = ["ngu", "ngu học", "đồ ngu", "đần", "đần độn", "óc chó", "vcl", "vkl", "vl", "đm", "dm", "đmm", "clm", "cút", "khốn nạn", "mất dạy", "thằng điên"];
  function moderate(text, min = 20) {
    const t = text.trim(), n = " " + t.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ") + " ";
    if (t.length < min) return `Viết ít nhất ${min} ký tự để người đọc hiểu rõ.`;
    if (BAD.some(w => n.includes(" " + w + " "))) return "Nội dung có từ ngữ xúc phạm. Hãy nhận xét về môn học và cách học, không nhắm vào cá nhân.";
    if (/(\+84|0)\d{9,10}\b/.test(t.replace(/[\s.]/g, "")) || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)) return "Không đăng số điện thoại hay email của bạn hoặc người khác.";
    return "";
  }
  function showErr(form, msg) {
    const e = $(".form-err", form); if (e) e.textContent = msg;
    return !msg;
  }

  // ---------- Thanh điều hướng ----------
  if (user()) $$(".nav .account").forEach(a => { a.textContent = "Góc của tôi"; a.href = "ca-nhan.html"; if (PAGE === "ca-nhan") a.setAttribute("aria-current", "page"); });
  const mb = $(".menu-btn");
  if (mb) mb.addEventListener("click", () => { const o = document.body.classList.toggle("menu-open"); mb.setAttribute("aria-expanded", o); });
  $$(".nav details").forEach(d => document.addEventListener("click", e => { if (!d.contains(e.target)) d.open = false; }));

  // ---------- Hạn đã lưu và nhắc hạn ----------
  const deadlines = () => store.get("deadlines", []).sort((a, b) => a.due.localeCompare(b.due));
  function saveDeadline(d) {
    const list = store.get("deadlines", []);
    if (list.some(x => x.id === d.id)) return false;
    list.push(d); store.set("deadlines", list); return true;
  }
  function ics(items) {
    const dt = iso => iso.replace(/-/g, "");
    const next = iso => { const d = new Date(iso); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10).replace(/-/g, ""); };
    const fold = s => s.replace(/[,;\\]/g, m => "\\" + m).replace(/\n/g, "\\n");
    const ev = items.map(d => [
      "BEGIN:VEVENT", `UID:${d.id}@u-pgeon`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${dt(d.due)}`, `DTEND;VALUE=DATE:${next(d.due)}`, `SUMMARY:${fold("Hạn: " + d.title)}`,
      d.src ? `URL:${d.src}` : "", `DESCRIPTION:${fold("Lưu từ U-PGEON. Kiểm tra lại văn bản gốc của trường.")}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-P3D", `DESCRIPTION:${fold("Còn 3 ngày: " + d.title)}`, "END:VALARM",
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-P1D", `DESCRIPTION:${fold("Còn 1 ngày: " + d.title)}`, "END:VALARM",
      "END:VEVENT"].filter(Boolean).join("\r\n"));
    const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//U-PGEON//VI", "CALSCALE:GREGORIAN", ...ev, "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
    a.download = items.length === 1 ? `han-${items[0].id}.ics` : "u-pgeon-han.ics";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  // Nhắc trên trang khi một hạn đã lưu còn 3 ngày trở xuống
  const bar = $("#due-bar");
  if (bar && !sessionStorage.getItem("up-due-hide")) {
    const soon = deadlines().filter(d => daysLeft(d.due) >= 0 && daysLeft(d.due) <= 3);
    if (soon.length) {
      const d = soon[0], n = daysLeft(d.due);
      bar.innerHTML = `<p><b>${n === 0 ? "Hôm nay hết hạn" : `Còn ${n} ngày`}:</b> ${esc(d.title)}${soon.length > 1 ? ` và ${soon.length - 1} hạn khác` : ""}. <a href="ca-nhan.html#han">Xem hạn đã lưu</a></p><button type="button" aria-label="Ẩn nhắc hạn">Ẩn</button>`;
      bar.hidden = false;
      $("button", bar).addEventListener("click", () => { bar.hidden = true; sessionStorage.setItem("up-due-hide", 1); });
    }
  }

  // ---------- Review: điểm tính từ phân bố + review của chính người dùng ----------
  const myReviews = () => store.get("reviews", []);
  function stats(c) {
    const dist = [...c.dist];
    myReviews().filter(r => r.code === c.code).forEach(r => dist[5 - r.rating]++);
    const count = dist.reduce((a, b) => a + b, 0);
    const sum = dist.reduce((a, n, i) => a + n * (5 - i), 0);
    return { dist, count, rating: count >= 5 ? sum / count : null };
  }

  // ---------- Câu hỏi: dữ liệu mẫu + câu hỏi/câu trả lời người dùng ----------
  function allQuestions() {
    const extraA = store.get("answers", {}), solved = store.get("solved", {});
    return [...store.get("questions", []), ...UP.questions].map(q => {
      const answers = [...q.answers || [], ...(extraA[q.id] || [])];
      const s = solved[q.id];
      return { ...q, answers: answers.map(a => ({ ...a, accepted: s ? s === a.id : a.accepted })), solved: s ? true : q.solved };
    });
  }
  const votes = () => store.get("votes", {});
  const voteCount = a => (a.votes || 0) + (votes()[a.id] ? 1 : 0);

  const allDocs = () => [...store.get("docs", []).map(d => ({ ...d, mine: true })), ...UP.docs];
  const courseName = code => UP.courses.find(c => c.code === code)?.name || code;

  // ---------- Tìm kiếm toàn hệ thống ----------
  function buildIndex() {
    const idx = [
      ...UP.courses.map(c => { const s = stats(c); return { cat: "course", label: "Môn học", title: c.name, meta: `${c.code} · ${c.credits} tín chỉ · ` + (s.rating ? `${vn(s.rating)}/5 (${s.count} đánh giá)` : "chưa đủ đánh giá"), text: `${c.code} ${c.tags.join(" ")} ${c.faculty}`, href: `hoc-phan.html#${c.code}`, official: false }; }),
      ...[...new Set(UP.courses.map(c => c.teacher))].map(t => ({ cat: "teacher", label: "Giảng viên", title: t, meta: "Phụ trách " + UP.courses.filter(c => c.teacher === t).map(c => c.name).join(", "), text: UP.courses.filter(c => c.teacher === t).map(c => c.code).join(" "), href: `hoc-phan.html?gv=${encodeURIComponent(t)}`, official: false })),
      ...UP.notices.map(n => ({ cat: "notice", label: n.cat === "Học bổng" ? "Học bổng" : "Thông báo", title: n.title, meta: `${n.unit} · ${fmt(n.date)}`, text: n.cat + " " + n.body, href: `thong-bao.html#${n.id}`, official: n.kind === "official" })),
      ...allDocs().map(d => ({ cat: "doc", label: "Tài liệu", title: d.title, meta: `${d.type} · ${courseName(d.course)}`, text: `${d.course} ${courseName(d.course)} ${d.desc}`, href: `tai-lieu.html#${d.id}`, official: false })),
      ...allQuestions().map(q => ({ cat: "qa", label: "Hỏi đáp", title: q.title, meta: `${q.topic} · ${q.answers.length} trả lời` + (q.solved ? " · đã giải đáp" : ""), text: q.topic + " " + q.body, href: `hoi-dap.html#${q.id}`, official: false }))
    ];
    idx.forEach(i => (i.key = norm(`${i.title} ${i.meta} ${i.text}`)));
    return idx;
  }
  function search(idx, q, cat) {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    // điểm cao hơn khi khớp ở tiêu đề hoặc đúng mã học phần
    return idx.filter(i => (cat === "all" || i.cat === cat) && words.every(w => has(i.key, w)))
      .map(i => ({ i, s: words.reduce((a, w) => a + (has(norm(i.title), w) ? 2 : 0) + (i.key.startsWith(w) ? 1 : 0), 0) }))
      .sort((a, b) => b.s - a.s).map(x => x.i);
  }
  function mountSearch(root) {
    const input = $("input", root), box = $(".results", root), chips = $$("[data-cat]", root);
    let cat = "all", active = -1, idx = null;
    const recent = () => store.get("recent", []);
    const remember = q => store.set("recent", [q, ...recent().filter(x => x !== q)].slice(0, 5));
    const row = (i, n) => `<a role="option" id="${root.id}-o${n}" class="r-item" href="${i.href}"><span class="r-kind">${i.label}</span><span class="r-title">${esc(i.title)}</span><span class="r-meta">${esc(i.meta)}</span></a>`;
    function render() {
      idx ||= buildIndex();
      const q = input.value.trim();
      active = -1; input.removeAttribute("aria-activedescendant");
      if (!q) {
        const r = recent();
        box.innerHTML = (r.length ? `<p class="r-head">Bạn vừa tìm</p>` + r.map(x => `<button type="button" class="r-suggest">${esc(x)}</button>`).join("") : "") +
          `<p class="r-head">Sinh viên hay tìm</p>` + UP.popular.map(x => `<button type="button" class="r-suggest">${esc(x)}</button>`).join("");
      } else {
        const items = search(idx, q, cat), off = items.filter(i => i.official), com = items.filter(i => !i.official);
        let n = 0;
        box.innerHTML = !items.length
          ? `<div class="r-empty"><svg aria-hidden="true" viewBox="0 0 64 48"><use href="#pigeon"/></svg><p>Chưa có kết quả cho “${esc(q)}”. Thử mã học phần, ví dụ <b>ENG3051</b>, hoặc <a href="hoi-dap.html#hoi">đặt câu hỏi</a> để cộng đồng trả lời.</p></div>`
          : (off.length ? `<p class="r-head">Thông tin chính thức của trường <span>có dẫn nguồn</span></p>` + off.slice(0, 6).map(i => row(i, n++)).join("") : "") +
            (com.length ? `<p class="r-head">Từ sinh viên <span>review, tài liệu, hỏi đáp</span></p>` + com.slice(0, 10).map(i => row(i, n++)).join("") : "");
      }
      box.hidden = false; input.setAttribute("aria-expanded", "true");
    }
    const close = () => { box.hidden = true; input.setAttribute("aria-expanded", "false"); };
    function move(d) {
      const opts = $$(".r-item", box); if (!opts.length) return;
      opts[active]?.classList.remove("on");
      active = (active + d + opts.length) % opts.length;
      opts[active].classList.add("on"); opts[active].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", opts[active].id);
    }
    input.addEventListener("input", render);
    input.addEventListener("focus", render);
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Escape") { close(); input.blur(); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const q = input.value.trim(); if (q) remember(q);
        const pick = $$(".r-item", box)[Math.max(active, 0)];
        if (pick) location.href = pick.href;
      }
    });
    box.addEventListener("click", e => {
      const s = e.target.closest(".r-suggest");
      if (s) { input.value = s.textContent; input.focus(); render(); }
      else if (e.target.closest(".r-item") && input.value.trim()) remember(input.value.trim());
    });
    chips.forEach(c => c.addEventListener("click", () => {
      chips.forEach(x => x.setAttribute("aria-pressed", x === c)); cat = c.dataset.cat; input.focus(); render();
    }));
    document.addEventListener("click", e => { if (!root.contains(e.target)) close(); });
    root.addEventListener("submit", e => e.preventDefault());
  }
  $$("form.search").forEach(mountSearch);
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      const i = $$("form.search input").find(x => x.offsetParent); if (i) { e.preventDefault(); i.focus(); }
    }
  });

  // ---------- Thông báo ----------
  const tags = n => {
    const b = [n.kind === "official" ? `<span class="tag tag-off">Thông tin chính thức</span>` : `<span class="tag tag-ref">Thông tin tham khảo</span>`];
    if (n.due) {
      const d = daysLeft(n.due);
      if (d >= 0 && d <= 10) b.push(`<span class="tag tag-due">Sắp hết hạn · ${d === 0 ? "hôm nay" : `còn ${d} ngày`}</span>`);
      else if (d < 0) b.push(`<span class="tag tag-ref">Đã hết hạn</span>`);
    }
    return b.join("");
  };
  const noticeRow = (n, full) => `<li class="n-row" id="${n.id}">
      <time datetime="${n.date}">${fmt(n.date)}</time>
      <div class="n-main"><a href="thong-bao.html#${n.id}">${esc(n.title)}</a><span class="n-unit">${esc(n.unit)} · ${esc(n.cat)}</span></div>
      <div class="n-tags">${tags(n)}</div>
      ${full ? `<p class="n-body">${esc(n.body)}</p>
      <p class="n-src">${n.src ? `Nguồn: <a href="${n.src}" rel="noopener" target="_blank">văn bản gốc trên website ULIS</a>` : "Nội dung do nhóm U-PGEON tổng hợp, không thay thế văn bản của trường."}${n.due ? ` · Hạn: ${fmt(n.due)}` : ""}</p>
      ${n.due && daysLeft(n.due) >= 0 ? `<div class="n-act"><button type="button" class="btn-sm" data-save="${n.id}">Lưu hạn</button><button type="button" class="btn-sm ghost" data-ics="${n.id}">Thêm vào lịch (.ics)</button></div>` : ""}` : ""}</li>`;

  const latest = $("#latest");
  if (latest) latest.innerHTML = UP.notices.slice(0, 4).map(n => noticeRow(n, false)).join("");

  const nAll = $("#notice-list");
  if (nAll) {
    const cats = ["Tất cả", ...new Set(UP.notices.map(n => n.cat))];
    const bar = $("#notice-filter");
    let cur = "Tất cả", onlyOff = false, onlyOpen = false;
    bar.innerHTML = cats.map(c => `<button type="button" class="chip" aria-pressed="${c === cur}">${c}</button>`).join("") +
      `<label class="check"><input type="checkbox" id="only-off"> Chỉ tin chính thức</label><label class="check"><input type="checkbox" id="only-open"> Còn hạn</label>`;
    const draw = () => {
      const list = UP.notices.filter(n => (cur === "Tất cả" || n.cat === cur) && (!onlyOff || n.kind === "official") && (!onlyOpen || (n.due && daysLeft(n.due) >= 0)));
      nAll.innerHTML = list.map(n => noticeRow(n, true)).join("") || `<li class="empty"><p>Không có thông báo nào khớp bộ lọc.</p></li>`;
      $("#notice-count").textContent = `${list.length} thông báo`;
      if (location.hash) $(location.hash)?.classList.add("hit");
    };
    $$(".chip", bar).forEach(b => b.addEventListener("click", () => { cur = b.textContent; $$(".chip", bar).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); }));
    $("#only-off").addEventListener("change", e => { onlyOff = e.target.checked; draw(); });
    $("#only-open").addEventListener("change", e => { onlyOpen = e.target.checked; draw(); });
    nAll.addEventListener("click", e => {
      const s = e.target.closest("[data-save]"), c = e.target.closest("[data-ics]");
      const n = UP.notices.find(x => x.id === (s || c)?.dataset.save || x.id === (s || c)?.dataset.ics);
      if (!n) return;
      const d = { id: n.id, title: n.title, due: n.due, src: n.src || "" };
      if (s) toast(saveDeadline(d) ? "Đã lưu hạn. Xem ở Góc của tôi." : "Hạn này đã được lưu trước đó.");
      else ics([d]);
    });
    draw();
    if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView({ block: "center" }), 50);
  }

  // ---------- Học phần ----------
  const cList = $("#course-list");
  if (cList) {
    const qIn = $("#course-q"), fac = $("#course-fac"), sort = $("#course-sort"), detail = $("#course-detail");
    const gv = new URLSearchParams(location.search).get("gv");
    [...new Set(UP.courses.map(c => c.faculty))].forEach(f => fac.add(new Option(f, f)));
    if (gv) qIn.value = gv;
    const score = c => { const s = stats(c); return s.rating ? `<b>${vn(s.rating)}</b>/5 · ${s.count} đánh giá` : `Chưa đủ đánh giá (${s.count}/5)`; };
    const list = () => {
      const w = norm(qIn.value).split(/\s+/).filter(Boolean);
      let cs = UP.courses.filter(c => (!fac.value || c.faculty === fac.value) && w.every(x => has(norm(`${c.code} ${c.name} ${c.teacher} ${c.faculty} ${c.tags.join(" ")}`), x)));
      const k = sort.value;
      cs = cs.sort((a, b) => k === "rating" ? (stats(b).rating || 0) - (stats(a).rating || 0) : k === "count" ? stats(b).count - stats(a).count : a.code.localeCompare(b.code));
      cList.innerHTML = cs.map(c => `<tr${location.hash === "#" + c.code ? ' class="on"' : ""}><td class="code">${c.code}</td><th scope="row"><a href="#${c.code}">${c.name}</a></th><td>${c.credits}</td><td>${score(c)}</td><td class="hide-s">${c.difficulty}</td></tr>`).join("") ||
        `<tr><td colspan="5">Không tìm thấy học phần. Thử mã học phần hoặc một phần tên môn.</td></tr>`;
    };
    const show = () => {
      const c = UP.courses.find(x => x.code === location.hash.slice(1)) || UP.courses[0];
      const s = stats(c), mine = myReviews().filter(r => r.code === c.code);
      const reviews = [...mine.map(r => ({ ...r, who: r.anon ? "Ẩn danh" : r.who, own: true })), ...c.reviews];
      const docs = allDocs().filter(d => d.course === c.code);
      const max = Math.max(...s.dist, 1);
      $("#cd-title").textContent = c.name;
      detail.innerHTML = `
        <p class="cd-meta"><span class="code">${c.code}</span> · ${c.credits} tín chỉ · ${esc(c.teacher)} · cập nhật ${fmt(c.updated)}</p>
        <dl class="cd-facts">
          <div><dt>Điểm review</dt><dd>${s.rating ? `${vn(s.rating)}<small>/5</small>` : "—"}</dd><dd class="sub">${s.rating ? `${s.count} sinh viên đã đánh giá` : `Mới có ${s.count} đánh giá, cần ít nhất 5 để hiện điểm.`}</dd></div>
          <div><dt>Độ khó</dt><dd>${c.difficulty}</dd><dd class="sub">theo đa số review</dd></div>
          <div><dt>Khối lượng học</dt><dd>${c.load}</dd><dd class="sub">bài tập, thuyết trình, kiểm tra</dd></div>
        </dl>
        <div class="bars wide" aria-label="Phân bố điểm">${s.dist.map((n, i) => `<div><span>${5 - i} sao</span><i><b style="width:${n / max * 100}%"></b></i><span class="num">${n}</span></div>`).join("")}</div>
        <h3>Sinh viên nói gì</h3>
        ${reviews.length ? `<ul class="reviews">${reviews.map((r, i) => `<li><p class="stars" aria-label="${r.rating} trên 5 sao">${"★".repeat(r.rating)}<span>${"★".repeat(5 - r.rating)}</span></p><p>${esc(r.text)}</p>
          <p class="r-foot">${esc(r.who)} · ${r.own ? "của bạn, chỉ lưu trên trình duyệt này" : "đã xác minh"} · ${esc(r.term)} · Độ khó: ${esc(r.difficulty)}
          ${r.own ? `<button type="button" class="link-btn" data-del-review="${r.id}">Xóa</button>` : `<button type="button" class="link-btn" data-report="${c.code}-${i}">Báo cáo</button>`}</p></li>`).join("")}</ul>` : `<p class="muted">Chưa có review chi tiết cho môn này. Bạn có thể là người đầu tiên.</p>`}
        <h3>Tài liệu của môn</h3>
        ${docs.length ? `<ul class="docs-mini">${docs.map(d => `<li><a href="tai-lieu.html#${d.id}"><b>${esc(d.title)}</b></a><span>${d.type} · ${esc(d.by)} · ${fmt(d.date)}</span></li>`).join("")}</ul>` : `<p class="muted">Chưa có tài liệu nào. <a href="tai-lieu.html#gop">Đóng góp tài liệu</a>.</p>`}
        <p class="cd-note">Review là trải nghiệm cá nhân, không phải đánh giá chính thức của trường. Xem <a href="quy-dinh.html">quy định cộng đồng</a>.</p>`;
      $("#rv-code").value = c.code;
      $("#rv-course").textContent = c.name;
      $$("#course-list tr").forEach(tr => tr.classList.toggle("on", tr.querySelector("a")?.getAttribute("href") === "#" + c.code));
    };
    detail.addEventListener("click", e => {
      const r = e.target.closest("[data-report]"), d = e.target.closest("[data-del-review]");
      if (r) { const rep = store.get("reports", []); if (!rep.includes(r.dataset.report)) store.set("reports", [...rep, r.dataset.report]); r.textContent = "Đã báo cáo"; r.disabled = true; toast("Cảm ơn bạn. Ban kiểm duyệt sẽ xem lại review này."); }
      if (d && confirm("Xóa review này?")) { store.set("reviews", myReviews().filter(x => x.id !== d.dataset.delReview)); show(); list(); }
    });
    [qIn, fac, sort].forEach(el => el.addEventListener("input", list));
    addEventListener("hashchange", () => { if (UP.courses.some(c => "#" + c.code === location.hash)) { show(); $("#course-detail-sec").scrollIntoView({ behavior: "smooth" }); } });
    list(); show();

    // Form viết review
    const f = $("#review-form");
    const gate = $("#review-gate");
    if (!user()) { f.hidden = true; gate.hidden = false; $("button", gate).addEventListener("click", needLogin); }
    else $("#rv-anon").checked = user().anon !== false;
    f.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(f), code = fd.get("code"), term = fd.get("term");
      const text = String(fd.get("text") || "");
      const ok = showErr(f, !fd.get("rating") ? "Chọn số sao." :
        myReviews().some(r => r.code === code && r.term === term) ? "Bạn đã review môn này cho học kỳ đó. Mỗi người một review cho mỗi môn mỗi học kỳ." :
        moderate(text, 30));
      if (!ok) return;
      store.set("reviews", [{ id: uid("r"), code, rating: +fd.get("rating"), difficulty: fd.get("difficulty"), load: fd.get("load"), term, text: text.trim(), anon: !!fd.get("anon"), who: user().name, date: todayISO() }, ...myReviews()]);
      f.reset(); $("#rv-code").value = code; $("#rv-anon").checked = user().anon !== false;
      show(); list(); toast("Đã đăng review. Cảm ơn bạn đã chia sẻ.");
    });
  }

  // ---------- Tài liệu ----------
  const dList = $("#doc-list");
  if (dList) {
    const qIn = $("#doc-q"), fac = $("#doc-fac"), crs = $("#doc-course"), typ = $("#doc-type");
    [...new Set(allDocs().map(d => d.faculty))].forEach(v => fac.add(new Option(v, v)));
    UP.courses.forEach(c => { crs.add(new Option(`${c.code} · ${c.name}`, c.code)); $("#gd-course").add(new Option(`${c.code} · ${c.name}`, c.code)); });
    UP.docTypes.forEach(t => { typ.add(new Option(t, t)); $("#gd-type").add(new Option(t, t)); });
    const draw = () => {
      const w = norm(qIn.value).split(/\s+/).filter(Boolean);
      const ds = allDocs().filter(d => (!fac.value || d.faculty === fac.value) && (!crs.value || d.course === crs.value) && (!typ.value || d.type === typ.value) &&
        w.every(x => has(norm(`${d.title} ${d.desc} ${d.course} ${courseName(d.course)} ${d.by}`), x)));
      $("#doc-count").textContent = `${ds.length} tài liệu`;
      dList.innerHTML = ds.map(d => `<li class="doc" id="${d.id}">
        <h3>${esc(d.title)}</h3>
        <p class="doc-type">${esc(d.type)}${d.mine ? ` · <span class="tag tag-due">Chờ duyệt · chỉ bạn thấy</span>` : ""}</p>
        <p>${esc(d.desc)}</p>
        <dl class="doc-meta"><div><dt>Môn</dt><dd><a href="hoc-phan.html#${d.course}">${esc(courseName(d.course))}</a></dd></div><div><dt>Người đóng góp</dt><dd>${esc(d.by)}</dd></div><div><dt>Cập nhật</dt><dd>${fmt(d.date)}</dd></div><div><dt>Nguồn</dt><dd>${esc(d.src)}</dd></div></dl>
        ${d.mine ? `<button type="button" class="link-btn" data-del-doc="${d.id}">Rút lại</button>` : `<p class="note">Tệp gốc chưa được tải lên bản thử nghiệm. <button type="button" class="link-btn" data-report="${d.id}">Báo cáo vi phạm bản quyền</button></p>`}
      </li>`).join("") || `<li class="empty"><p>Không có tài liệu khớp bộ lọc. <a href="#gop">Đóng góp tài liệu</a> nếu bạn có.</p></li>`;
      if (location.hash) $(location.hash)?.classList.add("hit");
    };
    [qIn, fac, crs, typ].forEach(el => el.addEventListener("input", draw));
    $("#doc-reset").addEventListener("click", () => { qIn.value = fac.value = crs.value = typ.value = ""; draw(); });
    dList.addEventListener("click", e => {
      const r = e.target.closest("[data-report]"), d = e.target.closest("[data-del-doc]");
      if (r) { r.textContent = "Đã gửi báo cáo"; r.disabled = true; toast("Nhóm sẽ kiểm tra và gỡ nếu tài liệu vi phạm."); }
      if (d) { store.set("docs", store.get("docs", []).filter(x => x.id !== d.dataset.delDoc)); draw(); }
    });
    draw();
    if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView({ block: "center" }), 50);

    const f = $("#doc-form"), gate = $("#doc-gate");
    if (!user()) { f.hidden = true; gate.hidden = false; $("button", gate).addEventListener("click", needLogin); }
    f.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(f), c = UP.courses.find(x => x.code === fd.get("course"));
      const ok = showErr(f, String(fd.get("title")).trim().length < 6 ? "Đặt tên tài liệu rõ ràng hơn." :
        !String(fd.get("src")).trim() ? "Ghi nguồn tài liệu (tự soạn, phát tại lớp, giảng viên cho phép...)." :
        !fd.get("allowed") ? "Bạn cần xác nhận tài liệu được phép chia sẻ." : moderate(String(fd.get("desc")), 15));
      if (!ok) return;
      store.set("docs", [{ id: uid("d"), title: fd.get("title").trim(), type: fd.get("type"), course: c.code, faculty: c.faculty, by: nameOf(false), date: todayISO(), src: fd.get("src").trim(), desc: fd.get("desc").trim() }, ...store.get("docs", [])]);
      f.reset(); draw(); toast("Đã gửi. Tài liệu hiện ở trạng thái chờ duyệt.");
    });
  }

  // ---------- Hỏi đáp ----------
  const qList = $("#q-list");
  if (qList) {
    const qIn = $("#q-q"), status = $("#q-status"), sort = $("#q-sort"), chipsBox = $("#q-topics"), view = $("#q-view");
    let topic = "";
    chipsBox.innerHTML = ["", ...UP.topics].map(t => `<button type="button" class="chip" aria-pressed="${t === topic}" data-t="${t}">${t || "Tất cả"}</button>`).join("");
    UP.topics.forEach(t => $("#ask-topic").add(new Option(t, t)));
    const draw = () => {
      const w = norm(qIn.value).split(/\s+/).filter(Boolean);
      let qs = allQuestions().filter(q => (!topic || q.topic === topic) && (!status.value || (status.value === "solved") === q.solved) && w.every(x => has(norm(q.title + " " + q.body), x)));
      qs = qs.sort((a, b) => sort.value === "answers" ? b.answers.length - a.answers.length : b.date.localeCompare(a.date));
      qList.innerHTML = qs.map(q => `<li class="q-row"><a href="#${q.id}"><b>${esc(q.title)}</b></a>
        <span>${esc(q.topic)} · ${q.answers.length} trả lời · ${fmt(q.date)} · ${q.solved ? '<span class="solved">Đã giải đáp</span>' : "Đang thảo luận"}${q.mine ? " · câu hỏi của bạn" : ""}</span></li>`).join("") ||
        `<li class="empty"><p>Chưa có câu hỏi nào khớp. <a href="#hoi">Đặt câu hỏi mới</a>.</p></li>`;
      $("#q-count").textContent = `${qs.length} câu hỏi`;
    };
    const showQ = () => {
      const q = allQuestions().find(x => x.id === location.hash.slice(1));
      if (!q) { view.hidden = true; return; }
      const me = user(), canAccept = q.mine;
      const ans = [...q.answers].sort((a, b) => (b.accepted ? 1e6 : 0) + voteCount(b) - (a.accepted ? 1e6 : 0) - voteCount(a));
      view.hidden = false;
      view.innerHTML = `<article class="q-detail" aria-labelledby="qd-title">
        <p class="note"><a href="hoi-dap.html" class="link">Tất cả câu hỏi</a></p>
        <h2 id="qd-title">${esc(q.title)}</h2>
        <p class="q-meta">${esc(q.topic)} · ${esc(q.by)} · ${fmt(q.date)} · ${q.solved ? '<span class="solved">Đã giải đáp</span>' : "Đang thảo luận"}</p>
        <p class="q-body">${esc(q.body)}</p>
        <h3>${ans.length} câu trả lời</h3>
        <ol class="answers">${ans.map(a => `<li class="${a.accepted ? "accepted" : ""}">
          <div class="vote"><button type="button" data-vote="${a.id}" aria-pressed="${!!votes()[a.id]}" aria-label="Bình chọn hữu ích">▲</button><span>${voteCount(a)}</span></div>
          <div><p>${esc(a.text)}</p><p class="r-foot">${esc(a.by)} · ${fmt(a.date)}${a.accepted ? ' · <span class="solved">Được người hỏi chọn</span>' : ""}
          ${canAccept && !a.accepted ? `<button type="button" class="link-btn" data-accept="${a.id}">Chọn là câu trả lời đúng</button>` : ""}</p></div></li>`).join("")}</ol>
        ${me ? `<form class="form" id="answer-form" novalidate>
            <label for="ans-text">Câu trả lời của bạn</label>
            <textarea id="ans-text" name="text" rows="4" required placeholder="Trả lời cụ thể, ghi nguồn nếu dẫn quy định của trường."></textarea>
            <label class="check"><input type="checkbox" name="anon" ${me.anon !== false ? "checked" : ""}> Trả lời ẩn danh</label>
            <p class="form-err" role="alert"></p>
            <button class="btn btn-blue" type="submit">Gửi câu trả lời</button></form>`
          : `<p class="gate">Đăng nhập bằng email sinh viên để trả lời. <button type="button" class="btn btn-blue" data-login>Đăng nhập</button></p>`}
      </article>`;
      view.scrollIntoView({ block: "start" });
    };
    view.addEventListener("click", e => {
      const v = e.target.closest("[data-vote]"), a = e.target.closest("[data-accept]");
      if (e.target.closest("[data-login]")) return needLogin();
      if (v) {
        if (!user()) return needLogin();
        const vs = votes(); vs[v.dataset.vote] ? delete vs[v.dataset.vote] : (vs[v.dataset.vote] = 1); store.set("votes", vs); showQ();
      }
      if (a) { const s = store.get("solved", {}); s[location.hash.slice(1)] = a.dataset.accept; store.set("solved", s); showQ(); draw(); toast("Đã đánh dấu câu hỏi là đã giải đáp."); }
    });
    view.addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target, fd = new FormData(f), text = String(fd.get("text"));
      if (!showErr(f, moderate(text, 15))) return;
      const all = store.get("answers", {}), id = location.hash.slice(1);
      all[id] = [...(all[id] || []), { id: uid("a"), text: text.trim(), by: nameOf(!!fd.get("anon")), date: todayISO(), votes: 0 }];
      store.set("answers", all); showQ(); draw(); toast("Đã gửi câu trả lời.");
    });
    chipsBox.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; topic = b.dataset.t; $$(".chip", chipsBox).forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); });
    [qIn, status, sort].forEach(el => el.addEventListener("input", draw));
    addEventListener("hashchange", () => { if (location.hash !== "#hoi") showQ(); });
    draw(); if (location.hash && location.hash !== "#hoi") showQ();

    const f = $("#ask-form"), gate = $("#ask-gate");
    if (!user()) { f.hidden = true; gate.hidden = false; $("button", gate).addEventListener("click", needLogin); }
    else $("#ask-anon").checked = user().anon !== false;
    f.addEventListener("submit", e => {
      e.preventDefault();
      const fd = new FormData(f), title = String(fd.get("title")).trim();
      const dup = allQuestions().find(q => norm(q.title) === norm(title));
      const ok = showErr(f, title.length < 12 ? "Tiêu đề nên là một câu hỏi đầy đủ (ít nhất 12 ký tự)." :
        dup ? `Đã có câu hỏi giống hệt: “${dup.title}”.` : moderate(title, 12) || moderate(String(fd.get("body")), 20));
      if (!ok) return;
      const q = { id: uid("q"), title, topic: fd.get("topic"), body: String(fd.get("body")).trim(), by: nameOf(!!fd.get("anon")), date: todayISO(), solved: false, answers: [], mine: true };
      store.set("questions", [q, ...store.get("questions", [])]);
      f.reset(); location.hash = q.id; draw(); toast("Đã đăng câu hỏi.");
    });
  }

  // ---------- Lộ trình và tín chỉ ----------
  const planBox = $("#plan");
  if (planBox) {
    const cfg = store.get("plan", { cohort: "QH2024", major: "ngon-ngu-anh", term: 3 });
    const coh = $("#pl-cohort"), maj = $("#pl-major"), term = $("#pl-term");
    UP.cohorts.forEach(c => coh.add(new Option(c, c)));
    UP.majors.forEach(([v, t]) => { const o = new Option(t, v); o.disabled = !v; maj.add(o); });
    for (let i = 1; i <= 8; i++) term.add(new Option(`Học kỳ ${i}`, i));
    coh.value = cfg.cohort; maj.value = cfg.major; term.value = cfg.term;
    const done = () => new Set(store.get("done", []));
    const draw = () => {
      const p = UP.programs[maj.value], d = done(), cur = +term.value;
      const all = p.terms.flat(), got = all.filter(c => d.has(c[0])).reduce((a, c) => a + c[2], 0);
      const req = all.filter(c => c[3] === "Bắt buộc"), reqGot = req.filter(c => d.has(c[0])).reduce((a, c) => a + c[2], 0), reqAll = req.reduce((a, c) => a + c[2], 0);
      const missing = p.terms.slice(0, cur - 1).flat().filter(c => !d.has(c[0]) && c[3] === "Bắt buộc");
      $("#pl-sum").innerHTML = `<p class="big"><b>${got}</b>/${p.total}</p><p>tín chỉ đã tích lũy · ${vn(got / p.total * 100)}% · còn ${p.total - got}</p>
        <div class="meter" aria-hidden="true"><i style="transform:scaleX(${got / p.total})"></i></div>
        <dl class="pl-facts"><div><dt>Bắt buộc</dt><dd>${reqGot}/${reqAll}</dd></div><div><dt>Tự chọn</dt><dd>${got - reqGot}/${p.total - reqAll}</dd></div><div><dt>Kỳ hiện tại</dt><dd>${cur}/8</dd></div></dl>
        ${missing.length ? `<p class="warn">Còn ${missing.length} học phần bắt buộc của các kỳ trước chưa đánh dấu xong: ${missing.slice(0, 4).map(c => esc(c[1])).join(", ")}${missing.length > 4 ? ` và ${missing.length - 4} học phần khác` : ""}.</p>` : `<p class="okline">Không còn nợ học phần bắt buộc ở các kỳ trước.</p>`}`;
      planBox.innerHTML = p.terms.map((t, i) => {
        const sum = t.reduce((a, c) => a + c[2], 0), gotT = t.filter(c => d.has(c[0])).reduce((a, c) => a + c[2], 0);
        return `<section class="term${i + 1 === cur ? " now" : ""}${i + 1 === cur + 1 ? " next" : ""}" aria-labelledby="t${i}">
          <h3 id="t${i}">Học kỳ ${i + 1}${i + 1 === cur ? " · đang học" : i + 1 === cur + 1 ? " · kỳ tới" : ""}</h3>
          <p class="note">${gotT}/${sum} tín chỉ xong</p>
          <ul>${t.map(c => { const known = UP.courses.some(x => x.code === c[0]); return `<li><label class="check"><input type="checkbox" data-code="${c[0]}" ${d.has(c[0]) ? "checked" : ""}>
            <span>${known ? `<a href="hoc-phan.html#${c[0]}">${esc(c[1])}</a>` : esc(c[1])}<small>${c[0]} · ${c[2]} TC · ${c[3]}</small></span></label></li>`; }).join("")}</ul></section>`;
      }).join("");
      store.set("plan", { cohort: coh.value, major: maj.value, term: cur });
    };
    planBox.addEventListener("change", e => {
      const cb = e.target.closest("[data-code]"); if (!cb) return;
      const d = done(); cb.checked ? d.add(cb.dataset.code) : d.delete(cb.dataset.code); store.set("done", [...d]); draw();
    });
    [coh, maj, term].forEach(el => el.addEventListener("input", draw));
    $("#pl-auto").addEventListener("click", () => {
      const p = UP.programs[maj.value], d = done();
      p.terms.slice(0, +term.value - 1).flat().forEach(c => d.add(c[0])); store.set("done", [...d]); draw(); toast("Đã đánh dấu xong các kỳ trước kỳ hiện tại.");
    });
    $("#pl-clear").addEventListener("click", () => { if (confirm("Bỏ đánh dấu tất cả học phần?")) { store.set("done", []); draw(); } });
    draw();
  }

  // Thanh kéo tín chỉ ở trang chủ
  const ct = $("#credits");
  if (ct) {
    const total = 129, out = $("#credits-out"), b = $("#credits-bar");
    const upd = () => { const v = +ct.value; out.innerHTML = `<b>${v}</b>/${total} tín chỉ · đã xong ${vn(v / total * 100)}% · còn ${total - v}`; b.style.transform = `scaleX(${v / total})`; };
    ct.addEventListener("input", upd); upd();
  }

  // Hỏi đáp mới nhất ở trang chủ
  const qaHome = $("#qa-home");
  if (qaHome) qaHome.innerHTML = allQuestions().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(q => `<li><a href="hoi-dap.html#${q.id}"><b>${esc(q.title)}</b></a><span>${esc(q.topic)} · ${q.answers.length} trả lời · ${q.solved ? '<span class="solved">Đã giải đáp</span>' : "đang thảo luận"}</span></li>`).join("");

  // ---------- Đăng nhập ----------
  const lf = $("#login");
  if (lf) {
    const next = new URLSearchParams(location.search).get("next");
    const safeNext = next && /^[\w.-]+\.html([?#].*)?$/.test(next) ? next : "ca-nhan.html"; // chỉ cho quay về trang nội bộ
    if (user()) $("#login-already").hidden = false;
    lf.addEventListener("submit", e => {
      e.preventDefault();
      const em = $("#em"), v = em.value.trim().toLowerCase(), nm = $("#nm").value.trim();
      const err = !/^[a-z0-9._-]+@vnu\.edu\.vn$/.test(v) ? "Dùng email sinh viên có đuôi @vnu.edu.vn." : nm.length < 2 ? "Nhập tên hiển thị (ít nhất 2 ký tự)." : moderate(nm, 2);
      em.setAttribute("aria-invalid", !!err && err.startsWith("Dùng"));
      if (!showErr(lf, err)) return;
      store.set("user", { email: v, name: nm, anon: true, joined: todayISO() });
      location.href = safeNext;
    });
  }

  // ---------- Đăng ký trải nghiệm (trang chủ) ----------
  const rf = $("#reg-form");
  if (rf) rf.addEventListener("submit", e => {
    e.preventDefault();
    const name = rf.name.value.trim(), email = rf.email.value.trim().toLowerCase();
    const list = store.get("signups", []);
    const err = name.length < 2 ? "Nhập họ và tên (ít nhất 2 ký tự)." : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email) ? "Email chưa đúng định dạng." : !rf.agree.checked ? "Vui lòng tích vào ô đồng ý tham gia." : list.some(x => x.email === email) ? "Email này đã đăng ký." : moderate(name, 2);
    if (!showErr(rf, err)) return;
    store.set("signups", [...list, { name, email, date: todayISO() }]);
    rf.reset();
    const ok = $("#reg-ok"); ok.textContent = `Cảm ơn ${name}, bạn đã đăng ký thành công. Nhóm sẽ gửi thông tin tới ${email}.`; ok.hidden = false;
  });

  // ---------- Góc cá nhân ----------
  const me = $("#me");
  if (me) {
    const u = user();
    if (!u) { $("#me-gate").hidden = false; me.hidden = true; }
    else {
      $("#me-name").textContent = u.name;
      $("#me-email").textContent = u.email;
      $("#me-joined").textContent = fmt(u.joined);
      const pf = $("#profile-form");
      pf.name.value = u.name; pf.anon.checked = u.anon !== false;
      pf.addEventListener("submit", e => {
        e.preventDefault();
        const n = pf.name.value.trim();
        if (!showErr(pf, n.length < 2 ? "Tên hiển thị ít nhất 2 ký tự." : moderate(n, 2))) return;
        store.set("user", { ...user(), name: n, anon: pf.anon.checked }); $("#me-name").textContent = n; toast("Đã lưu hồ sơ.");
      });

      const drawDue = () => {
        const ds = deadlines();
        $("#due-list").innerHTML = ds.map(d => { const n = daysLeft(d.due); return `<li><div><b>${esc(d.title)}</b><span>Hạn ${fmt(d.due)} · ${n < 0 ? "đã qua" : n === 0 ? "hôm nay" : `còn ${n} ngày`}</span></div>
          <div class="row-act"><button type="button" class="btn-sm ghost" data-ics="${d.id}">.ics</button><button type="button" class="link-btn" data-rm="${d.id}">Bỏ</button></div></li>`; }).join("") ||
          `<li class="empty"><p>Chưa lưu hạn nào. Mở <a href="thong-bao.html?han=1">Thông báo</a> và bấm “Lưu hạn”, hoặc thêm hạn riêng bên dưới.</p></li>`;
        $("#due-all").disabled = !ds.length;
      };
      $("#due-list").addEventListener("click", e => {
        const r = e.target.closest("[data-rm]"), c = e.target.closest("[data-ics]");
        if (r) { store.set("deadlines", deadlines().filter(d => d.id !== r.dataset.rm)); drawDue(); }
        if (c) ics(deadlines().filter(d => d.id === c.dataset.ics));
      });
      $("#due-all").addEventListener("click", () => ics(deadlines().filter(d => daysLeft(d.due) >= 0)));
      const df = $("#due-form");
      df.due.min = todayISO();
      df.addEventListener("submit", e => {
        e.preventDefault();
        const t = df.title.value.trim();
        if (!showErr(df, t.length < 4 ? "Nhập tên việc cần nhớ." : !df.due.value ? "Chọn ngày hết hạn." : daysLeft(df.due.value) < 0 ? "Ngày này đã qua." : "")) return;
        saveDeadline({ id: uid("h"), title: t, due: df.due.value, src: "" }); df.reset(); drawDue(); toast("Đã thêm hạn.");
      });
      drawDue();

      const rv = myReviews();
      $("#my-reviews").innerHTML = rv.map(r => `<li><a href="hoc-phan.html#${r.code}"><b>${esc(courseName(r.code))}</b></a><span>${r.rating}/5 · ${esc(r.term)} · ${r.anon ? "ẩn danh" : "hiện tên"}</span></li>`).join("") || `<li class="empty"><p>Bạn chưa viết review nào. <a href="hoc-phan.html#viet">Viết review đầu tiên</a>.</p></li>`;
      const myQ = store.get("questions", []);
      $("#my-questions").innerHTML = myQ.map(q => `<li><a href="hoi-dap.html#${q.id}"><b>${esc(q.title)}</b></a><span>${esc(q.topic)} · ${fmt(q.date)}</span></li>`).join("") || `<li class="empty"><p>Chưa có câu hỏi nào. <a href="hoi-dap.html#hoi">Đặt câu hỏi</a>.</p></li>`;
      const myD = store.get("docs", []);
      $("#my-docs").innerHTML = myD.map(d => `<li><a href="tai-lieu.html#${d.id}"><b>${esc(d.title)}</b></a><span>${esc(d.type)} · chờ duyệt</span></li>`).join("") || `<li class="empty"><p>Chưa gửi tài liệu nào.</p></li>`;
      const rec = store.get("recent", []);
      $("#my-recent").textContent = rec.length ? rec.join(" · ") : "Chưa có.";
      $("#clear-recent").addEventListener("click", () => { store.set("recent", []); $("#my-recent").textContent = "Chưa có."; toast("Đã xóa lịch sử tìm kiếm."); });
      $("#logout").addEventListener("click", () => { localStorage.removeItem("up-user"); location.href = "index.html"; });
      $("#wipe").addEventListener("click", () => { if (confirm("Xóa toàn bộ dữ liệu U-PGEON trên trình duyệt này? Review, câu hỏi, hạn đã lưu sẽ mất và không khôi phục được.")) { store.clearAll(); location.href = "index.html"; } });
    }
  }

  // ---------- Hiện dần khi cuộn ----------
  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      $$("[data-r]", e.target).forEach((el, i) => (el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`));
      e.target.classList.add("in"); io.unobserve(e.target);
    }), { threshold: 0.08 });
    $$("[data-reveal]").forEach(s => io.observe(s));
  } else $$("[data-reveal]").forEach(s => s.classList.add("in"));
})();
