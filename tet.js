/* Hoàng Phúc Media — giao diện Tết Đinh Mùi 2027 cho website.
   Bật từ 29/12/2026 tới hết Rằm tháng Giêng (20/02/2027), sau đó trang tự về giao diện thường.
   ?tet=1 xem trước, ?tet=0 tắt. Thẻ html data-tet="on" bật luôn (bản xem trước). Hình vẽ là SVG tự dựng, không tải gì thêm. */
(function () {
  "use strict";
  var FROM = new Date(2026, 11, 29), TO = new Date(2027, 1, 21), NY = new Date(2027, 0, 1), MUNG1 = new Date(2027, 1, 6);
  var root = document.documentElement, q = new URLSearchParams(location.search).get("tet");
  var now = new Date();
  var on = q === "1" || root.dataset.tet === "on" || (q !== "0" && root.dataset.tet !== "off" && now >= FROM && now < TO);
  if (!on) return;
  root.classList.add("tet");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- hình vẽ ----------
  var petal5 = function (d, f) { return [0, 72, 144, 216, 288].map(function (a) { return '<path d="' + d + '" transform="rotate(' + a + ')" fill="' + f + '"/>'; }).join(""); };
  var stamens = function (n, r, c) { var o = ""; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n + .3, k = r * (i % 2 ? 1 : .74), x = (Math.sin(a) * k).toFixed(1), y = (-Math.cos(a) * k).toFixed(1); o += '<path d="M0 0L' + x + " " + y + '" stroke="' + c + '" stroke-width=".7"/><circle cx="' + x + '" cy="' + y + '" r="1.2" fill="#ffe27a"/>'; } return o; };
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<radialGradient id="tDao" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="19"><stop offset="0" stop-color="#d42a62"/><stop offset=".38" stop-color="#ff86a8"/><stop offset="1" stop-color="#ffe3ea"/></radialGradient>' +
    '<radialGradient id="tMai" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="19"><stop offset="0" stop-color="#e08a00"/><stop offset=".4" stop-color="#ffc91f"/><stop offset="1" stop-color="#fff0a0"/></radialGradient>' +
    '<linearGradient id="tGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#f2b93b"/><stop offset="1" stop-color="#b87413"/></linearGradient>' +
    '<radialGradient id="tLan" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffcf5c"/><stop offset=".35" stop-color="#ff5a33"/><stop offset="1" stop-color="#c30f18"/></radialGradient>' +
    '<symbol id="sDao" viewBox="-20 -20 40 40" overflow="visible">' + petal5("M0 0C-10-5-11-16-4-18.5C-2-18-1-17 0-15.5C1-17 2-18 4-18.5C11-16 10-5 0 0Z", "url(#tDao)") + stamens(10, 8.5, "#c21f55") + "</symbol>" +
    '<symbol id="sMai" viewBox="-20 -20 40 40" overflow="visible">' + petal5("M0 0C-11-5-12-15-6-18C-3-19.5 3-19.5 6-18C12-15 11-5 0 0Z", "url(#tMai)") + stamens(10, 7.5, "#b86a00") + "</symbol></defs></svg>";
  function branch(seed, starts, flower, bud) {
    var s = seed, rnd = function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }, wood = [], fl = [];
    function grow(x, y, a, len, w, depth) {
      var seg = 5, px = x, py = y;
      for (var i = 1; i <= seg; i++) {
        a += (rnd() - .5) * .42; var l = len / seg, nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l, ww = w * (1 - i / seg * .55);
        wood.push('<path d="M' + px.toFixed(1) + " " + py.toFixed(1) + "L" + nx.toFixed(1) + " " + ny.toFixed(1) + '" stroke-width="' + ww.toFixed(1) + '"/>');
        if (depth < 3 && rnd() < (depth ? .42 : .8)) grow(nx, ny, a + (rnd() < .5 ? -1 : 1) * (.45 + rnd() * .5), len * (.38 + rnd() * .2), ww * .62, depth + 1);
        if (depth > 0 && rnd() < .3) fl.push([nx + (rnd() - .5) * 8, ny + (rnd() - .5) * 8, rnd()]);
        px = nx; py = ny;
      }
      fl.push([px, py, rnd()]);
    }
    starts.forEach(function (b) { grow(b[0], b[1], b[2], b[3], b[4], 0); });
    var out = fl.map(function (f) { var x = f[0], y = f[1], r = f[2], z = 14 + r * 15; return r < .2 ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (3 + r * 8).toFixed(1) + '" fill="' + bud + '"/>' : '<use href="#' + flower + '" x="' + (x - z / 2).toFixed(1) + '" y="' + (y - z / 2).toFixed(1) + '" width="' + z.toFixed(1) + '" height="' + z.toFixed(1) + '" transform="rotate(' + (r * 720 % 72).toFixed(0) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"/>'; }).join("");
    return '<g fill="none" stroke="#3a1410" stroke-linecap="round">' + wood.join("") + "</g>" + out;
  }
  var LANTERN = '<path d="M27 0V26" stroke="#ffd772" stroke-width="1.6"/><rect x="17" y="25" width="20" height="6" rx="2" fill="url(#tGold)"/><ellipse cx="27" cy="54" rx="25" ry="24" fill="url(#tLan)"/>' +
    '<g fill="none" stroke="#ffd772" stroke-width="1.1" opacity=".85"><ellipse cx="27" cy="54" rx="16" ry="24"/><ellipse cx="27" cy="54" rx="6" ry="24"/></g><rect x="17" y="77" width="20" height="6" rx="2" fill="url(#tGold)"/>' +
    '<g stroke="#ffc845" stroke-width="1.5" stroke-linecap="round"><path d="M20 83v24M23.5 83v31M27 83v36M30.5 83v31M34 83v24"/></g>';
  var svg = function (vb, inner, par) { return '<svg viewBox="' + vb + '"' + (par ? ' preserveAspectRatio="' + par + '"' : "") + ' aria-hidden="true">' + inner + "</svg>"; };
  var art = function (cls, html, style) { var d = document.createElement("div"); d.className = "tet-art " + cls; d.innerHTML = html; if (style) d.setAttribute("style", style); return d; };
  var PATTERN = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" fill="none" stroke="#ffd772" stroke-width="1.4"><circle cx="28" cy="28" r="27"/><circle cx="0" cy="0" r="27"/><circle cx="56" cy="0" r="27"/><circle cx="0" cy="56" r="27"/><circle cx="56" cy="56" r="27"/></svg>') + '")';
  root.style.setProperty("--tet-pattern", PATTERN);
  var BRAND = '<span class="hpm-chu">HOÀNG PHÚC</span><span class="hpm-phu">MEDIA</span>';

  function phase(d) {
    if (d < NY) return { w: "Chào Đón Năm Mới 2027", to: NY, end: "tới Tết Dương lịch" };
    if (d < MUNG1) return { w: "Chúc Mừng Năm Mới 2027", to: MUNG1, end: "tới Tết Đinh Mùi" };
    var n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - MUNG1) / 864e5) + 1;
    return { w: "Chúc Mừng Xuân Đinh Mùi", day: n <= 10 ? "Hôm nay mùng " + n + " Tết · An khang thịnh vượng" : n === 15 ? "Hôm nay Rằm tháng Giêng · Vạn sự như ý" : "An khang thịnh vượng · Vạn sự như ý" };
  }

  function mount() {
    document.body.insertAdjacentHTML("afterbegin", DEFS);
    // chữ thương hiệu
    var hb = document.querySelector(".hero .brand");
    if (hb) { hb.classList.remove("glow"); hb.innerHTML = '<div class="hpm-brand">' + BRAND + "</div>"; }
    var lg = document.querySelector(".logo .glow"), sm = document.querySelector(".logo small");
    if (lg) { var b = document.createElement("span"); b.className = "hpm-brand hpm-brand--nho"; b.innerHTML = BRAND; lg.replaceWith(b); if (sm) sm.remove(); }
    // ảnh nền đầu trang tông đỏ vàng
    var im = document.querySelector(".hero .scene image"); if (im) im.setAttribute("href", "media/hero-tet.jpg");
    // dải chúc Tết + đếm ngược
    var hd = document.querySelector("header"), st = document.createElement("div");
    st.className = "tet-strip"; st.setAttribute("role", "note");
    st.innerHTML = '<span class="w"></span><span class="c"></span><a class="tb" href="thong-bao/nang-cap-tet-2027/">Thông báo nâng cấp phần mềm ›</a>';
    if (hd) hd.after(st);
    var shown = "", w = st.querySelector(".w"), c = st.querySelector(".c");
    var tick = function () {
      var t = new Date(), p = phase(t);
      if (shown !== p.w + (p.day || "")) { shown = p.w + (p.day || ""); w.textContent = p.w; c.innerHTML = p.to ? '<i>Còn</i><b></b>ngày<b></b>giờ<b></b>phút<b></b>giây<i style="margin-left:4px">' + p.end + "</i>" : ""; if (!p.to) c.textContent = p.day; }
      if (p.to) { var s = Math.max(0, Math.ceil((p.to - t) / 1000)), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; c.querySelectorAll("b").forEach(function (e, i) { e.textContent = i ? String(v[i]).padStart(2, "0") : v[i]; }); }
    };
    tick(); setInterval(tick, 1000);
    // đầu trang: cành đào + đèn lồng
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.appendChild(art("tet-dao", svg("0 0 400 236", branch(27, [[412, 20, 2.95, 225, 9], [410, 104, 2.7, 130, 6]], "sDao", "#e23c70"), "xMaxYMin meet")));
      [["48%", "0s", "", ""], ["56%", "-1.7s", " phu an", ""], ["64%", "-3s", "", ""], ["40%", "-.8s", " phu an", ""]].forEach(function (l) { hero.appendChild(art("tet-lan" + l[2], svg("0 0 54 122", LANTERN), "left:" + l[0] + ";animation-delay:" + l[1])); });
      var acts = hero.querySelector(".acts");
      if (acts) { var fb = document.createElement("button"); fb.type = "button"; fb.className = "b2 tet-fire-btn"; fb.textContent = "Bắn pháo hoa mừng năm mới"; fb.addEventListener("click", function () { fireworks(6, true); }); acts.appendChild(fb); }
    }
    var pm = document.getElementById("phan-mem"); if (pm) pm.appendChild(art("tet-mai", svg("0 0 330 236", branch(63, [[-10, 26, .16, 220, 8], [-10, 120, .42, 120, 6]], "sMai", "#8fb53a"), "xMinYMin meet")));
    var lh = document.getElementById("lien-he"); if (lh) lh.appendChild(art("tet-dao", svg("0 0 400 236", branch(41, [[412, 20, 2.95, 200, 8], [410, 110, 2.75, 120, 6]], "sDao", "#e23c70"), "xMaxYMin meet")));
    if (!calm) { sky(); if (!sessionStorage.getItem("hpmTetFire")) { sessionStorage.setItem("hpmTetFire", "1"); setTimeout(function () { fireworks(5); }, 1200); } }
  }

  // ---------- hoa đào, hoa mai rơi ----------
  function sky() {
    var cv = document.createElement("canvas"); cv.id = "tetSky"; document.body.appendChild(cv);
    var g = cv.getContext("2d"), W = 0, H = 0, raf = 0, last = 0, dpr = Math.min(2, devicePixelRatio || 1);
    var sprite = function (c1, c2) { var c = document.createElement("canvas"); c.width = c.height = 32; var x = c.getContext("2d"); x.translate(16, 28); var gr = x.createLinearGradient(0, 0, 0, -26); gr.addColorStop(0, c1); gr.addColorStop(1, c2); x.fillStyle = gr; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-13, -7, -12, -22, -4, -25); x.lineTo(0, -21); x.lineTo(4, -25); x.bezierCurveTo(12, -22, 13, -7, 0, 0); x.fill(); return c; };
    var kinds = [sprite("#f0558a", "#ffdbe5"), sprite("#ff86a8", "#fff0f4"), sprite("#f5a800", "#ffe98a")];
    var size = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; };
    size(); addEventListener("resize", size);
    var n = innerWidth < 760 ? 16 : 26, P = [];
    for (var i = 0; i < n; i++) P.push({ k: kinds[i % 5 === 4 ? 2 : i % 2], x: Math.random() * W, y: Math.random() * H, v: 22 + Math.random() * 30, s: 9 + Math.random() * 11, a: Math.random() * 7, w: .4 + Math.random() * .9, d: Math.random() * 7 });
    var draw = function (t) {
      raf = 0; if (document.hidden) return; raf = requestAnimationFrame(draw);
      if (last && t - last < 31) return;
      var dt = last ? Math.min(.1, (t - last) / 1000) : .03; last = t;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.y += p.v * dt; p.d += dt * p.w; p.a += dt * p.w; p.x += Math.sin(p.d) * 16 * dt - 7 * dt;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * (W + 80); } if (p.x < -20) p.x = W + 15;
        g.setTransform(dpr * Math.cos(p.a), dpr * Math.sin(p.a), -dpr * Math.sin(p.a) * Math.cos(p.d), dpr * Math.cos(p.a) * Math.cos(p.d), dpr * p.x, dpr * p.y);
        g.drawImage(p.k, -p.s / 2, -p.s / 2, p.s, p.s);
      });
    };
    document.addEventListener("visibilitychange", function () { if (!document.hidden && !raf) { last = 0; raf = requestAnimationFrame(draw); } });
    raf = requestAnimationFrame(draw);
  }

  // ---------- pháo hoa ----------
  function fireworks(sec, asked) {
    var old = document.getElementById("tetFire"); if (old) { if (asked) old.remove(); else return; }
    var cv = document.createElement("canvas"); cv.id = "tetFire"; var g = cv.getContext("2d"), W = cv.width = innerWidth, H = cv.height = innerHeight;
    document.body.appendChild(cv); requestAnimationFrame(function () { cv.classList.add("on"); });
    var COL = ["255,214,90", "255,110,70", "255,120,190", "255,245,215", "110,240,150", "255,180,80"], R = [], S = [], F = [], t0 = 0, last = 0, next = 0;
    var pick = function () { return COL[Math.floor(Math.random() * COL.length)]; };
    var burst = function (x, y) { var c = pick(), c2 = pick(), n = 90, rr = Math.min(W, H) * (.32 + Math.random() * .2); for (var i = 0; i < n; i++) { var a = i / n * 6.283, r = rr * (i % 3 === 0 ? .55 : 1) * (.9 + Math.random() * .2); S.push({ x: x, y: y, vx: Math.cos(a) * r, vy: Math.sin(a) * r, l: 1, d: .5 + Math.random() * .22, c: i % 3 === 0 ? c2 : c }); } F.push({ x: x, y: y, l: 1, c: c }); };
    [[.3, .3], [.55, .2], [.78, .34]].forEach(function (p, i) { setTimeout(function () { burst(W * p[0], H * p[1]); }, 60 + i * 260); });
    var step = function (t) {
      if (!cv.isConnected) return; if (!t0) t0 = last = t;
      var el = (t - t0) / 1000, dt = Math.min(.05, (t - last) / 1000); last = t;
      if (el < sec - 1.6 && el >= next) { next = el + .25 + Math.random() * .3; R.push({ x: W * (.12 + Math.random() * .76), y: H, to: H * (.12 + Math.random() * .36), v: H * 1.15 }); }
      g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0," + (1 - Math.exp(-7 * dt)).toFixed(3) + ")"; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "lighter";
      for (var i = R.length - 1; i >= 0; i--) { var r = R[i], oy = r.y; r.y -= r.v * dt; g.fillStyle = "rgba(255,230,160,.95)"; g.fillRect(r.x - 2, r.y, 4, oy - r.y + 2); if (r.y <= r.to) { burst(r.x, r.y); R.splice(i, 1); } }
      for (i = F.length - 1; i >= 0; i--) { var f = F[i]; f.l -= dt * 4; if (f.l <= 0) { F.splice(i, 1); continue; } var fr = Math.min(150, W * .2), qg = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, fr); qg.addColorStop(0, "rgba(255,255,240," + (f.l * .4).toFixed(2) + ")"); qg.addColorStop(1, "rgba(" + f.c + ",0)"); g.fillStyle = qg; g.fillRect(f.x - fr, f.y - fr, 2 * fr, 2 * fr); }
      g.lineCap = "round";
      for (i = S.length - 1; i >= 0; i--) { var s = S[i], k = Math.exp(-1.9 * dt); s.vx *= k; s.vy = s.vy * k + 70 * dt; var ox = s.x, oy2 = s.y; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= s.d * dt; if (s.l <= 0) { S.splice(i, 1); continue; } g.strokeStyle = "rgba(" + s.c + "," + Math.min(1, s.l * 1.6).toFixed(2) + ")"; g.lineWidth = 3.5; g.beginPath(); g.moveTo(ox, oy2); g.lineTo(s.x, s.y); g.stroke(); }
      if (el < sec + 1.8 && (el < sec - 1 || R.length || S.length)) requestAnimationFrame(step); else { cv.classList.remove("on"); setTimeout(function () { cv.remove(); }, 500); }
    };
    requestAnimationFrame(step); setTimeout(function () { cv.remove(); }, (sec + 4) * 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
