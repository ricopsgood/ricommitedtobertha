(() => {
  const C = window.CONFIG;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const params = new URLSearchParams(location.search);
  const guest = (params.get("to") || C.defaultGuest).slice(0, 80);
  const session = (params.get("s") || C.qr.session).slice(0, 30);
  const couple = `${C.nickname.bride} & ${C.nickname.groom}`;
  const link = (url, label, cls = "") => `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`;

  // Theme and fonts
  const root = document.documentElement.style;
  Object.entries(C.theme).forEach(([k, v]) => root.setProperty(`--${k}`, v));
  Object.entries(C.fonts).forEach(([k, v]) => root.setProperty(`--${k}`, `"${v}"`));
  const families = [
    `family=${C.fonts.display.replace(/ /g, "+")}:ital,wght@0,500;0,600;1,500`,
    `family=${C.fonts.script.replace(/ /g, "+")}`,
    `family=${C.fonts.body.replace(/ /g, "+")}:wght@300;400;500`,
  ];
  document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.join("&")}&display=swap">`);
  document.title = `Undangan ${couple}`;

  const calendarUrl = () => {
    const fmt = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const start = new Date(C.date);
    const end = new Date(+start + C.calendar.durationHours * 36e5);
    return "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: C.calendar.title, location: C.calendar.location, dates: `${fmt(start)}/${fmt(end)}`,
    });
  };

  const views = {
    verse: () => `<blockquote>${esc(C.verse.text)}</blockquote><p>${esc(C.verse.source)}</p>`,
    couple: () => `<h2>Mempelai</h2>` + C.couple.map((p) => `
      <div class="person"><img src="${esc(p.photo)}" alt="${esc(p.name)}"><h3>${esc(p.name)}</h3>
      <p>${esc(p.role)}<br>${esc(p.parents)}</p>${p.instagram ? link(`https://instagram.com/${p.instagram}`, "Instagram", "ghost") : ""}</div>`).join(""),
    story: () => `<h2>Kisah Kami</h2><ul class="timeline">${C.story.map((s) => `<li><small>${esc(s.date)}</small><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ul>`,
    countdown: () => `<h2>Save the Date</h2><div class="count" id="count"></div>${link(calendarUrl(), "Simpan ke Kalender")}`,
    events: () => `<h2>Acara</h2><p>${esc(C.dateLabel)}</p><br>` + C.events.map((e) => `
      <div class="card"><h3>${esc(e.name)}</h3><p><b>${esc(e.time)}</b><br>${esc(e.place)}<br>${esc(e.address)}</p>${link(e.maps, "Buka Maps")}</div>`).join(""),
    qr: () => `<h2>Kartu Akses</h2><div class="card"><h3>${esc(guest)}</h3><p>Sesi: ${esc(session)}</p><div id="qrBox"></div><p>${esc(C.qr.note)}</p><button class="btn" id="dlQr">Unduh Kartu</button></div>`,
    dresscode: () => `<h2>Dress Code</h2><p>${esc(C.dresscode.note)}</p><div class="swatches">${C.dresscode.colors.map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</div>`,
    live: () => `<h2>Live Streaming</h2><p>${esc(C.live.time)}</p>${link(C.live.url, "Tonton Siaran")}`,
    frame: () => `<h2>Wedding Frame</h2><p>${esc(C.frame.text)}</p>${link(C.frame.url, "Pakai Bingkai")}`,
    gallery: () => `<h2>Our Moment</h2><blockquote>${esc(C.gallery.quote)}</blockquote><div class="grid">${C.gallery.photos.map((src) => `<img src="${esc(src)}" alt="Foto ${esc(couple)}" loading="lazy">`).join("")}</div>`,
    rsvp: () => `<h2>RSVP & Ucapan</h2><form id="rsvpForm">
      <input name="name" value="${params.has("to") ? esc(guest) : ""}" placeholder="Nama" maxlength="80" required>
      <select name="attend" required><option value="">Konfirmasi kehadiran</option><option>Hadir</option><option>Tidak Hadir</option></select>
      <textarea name="message" rows="3" placeholder="Ucapan & doa" maxlength="500" required></textarea>
      <button class="btn">Kirim</button><p id="status" role="status"></p></form><div id="wishes"></div>`,
    gift: () => `<h2>Wedding Gift</h2>` + C.gift.accounts.map((a) => `
      <div class="card"><h3>${esc(a.bank)}</h3><p>${esc(a.number)}<br>a.n. ${esc(a.holder)}</p><button class="btn" data-copy="${esc(a.number)}">Salin Nomor</button></div>`).join("") +
      `<div class="card"><h3>Kirim Kado</h3><p>${esc(C.gift.address)}</p><button class="btn" data-copy="${esc(C.gift.address)}">Salin Alamat</button></div>
      <div class="card"><h3>Daftar Kado</h3>${C.gift.registry.map((r) => `<p>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name)}</p>`).join("")}</div>
      ${link(`https://wa.me/${C.gift.whatsapp}?text=${encodeURIComponent(`Halo, saya ${guest} ingin konfirmasi hadiah pernikahan.`)}`, "Konfirmasi via WhatsApp")}`,
    closing: () => `<h2>Terima Kasih</h2><p>${esc(C.closing.text)}</p><p class="names">${esc(couple)}</p><p>${esc(C.closing.hashtag)}</p><small>${esc(C.closing.footer)}</small>`,
    souvenir: () => `<h2>Souvenir Card</h2><p>Simpan kartu kenang-kenangan dari kami.</p><button class="btn" id="dlCard">Unduh Kartu</button>`,
  };

  $("#app").innerHTML = C.sections.filter((id) => views[id]).map((id) => `<section id="${id}"><div class="reveal">${views[id]()}</div></section>`).join("");

  // Cover
  const cover = $("#cover");
  cover.style.backgroundImage = `url("${C.cover}")`;
  cover.innerHTML = `<div><p class="eyebrow">The Wedding of</p><h1 class="names">${esc(couple)}</h1><p>${esc(C.dateLabel)}</p></div>
    <div><p>Kepada Yth.</p><p class="guest">${esc(guest)}</p><button class="btn" id="openBtn">Buka Undangan</button></div>`;

  // Music
  const music = $("#music");
  const musicBtn = $("#musicBtn");
  music.src = C.music;
  music.onplay = () => musicBtn.classList.add("playing");
  music.onpause = () => musicBtn.classList.remove("playing");
  music.onerror = () => (musicBtn.hidden = true);
  musicBtn.onclick = () => (music.paused ? music.play() : music.pause());

  $("#openBtn").onclick = () => {
    cover.classList.add("open");
    document.body.classList.remove("locked");
    if (!music.error) { musicBtn.hidden = false; music.play().catch(() => {}); }
    setTimeout(() => (cover.hidden = true), 900);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  };

  // Navigation
  const menu = { couple: "Mempelai", events: "Acara", gallery: "Galeri", rsvp: "RSVP", gift: "Gift" };
  $("#nav").innerHTML = Object.entries(menu).filter(([id]) => C.sections.includes(id)).map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");

  // Countdown
  const count = $("#count");
  if (count) {
    const tick = () => {
      let s = Math.max(0, Math.floor((new Date(C.date) - Date.now()) / 1000));
      const parts = [["Hari", 86400], ["Jam", 3600], ["Menit", 60], ["Detik", 1]].map(([label, size]) => {
        const v = Math.floor(s / size); s %= size; return `<div><b>${v}</b>${label}</div>`;
      });
      count.innerHTML = parts.join("");
    };
    tick(); setInterval(tick, 1000);
  }

  // Canvas card download (QR access card and souvenir card)
  const downloadCard = async (file, lines, qrSource) => {
    await document.fonts.ready;
    const cv = Object.assign(document.createElement("canvas"), { width: 800, height: 1100 });
    const x = cv.getContext("2d");
    x.fillStyle = C.theme.card; x.fillRect(0, 0, 800, 1100);
    x.strokeStyle = C.theme.accent; x.lineWidth = 3; x.strokeRect(30, 30, 740, 1040);
    x.textAlign = "center"; x.fillStyle = C.theme.ink;
    lines.forEach(([text, y, size, font]) => { x.font = `${size}px "${C.fonts[font]}"`; x.fillText(text, 400, y, 680); });
    if (qrSource) { x.fillStyle = "#fff"; x.fillRect(180, 450, 440, 440); x.drawImage(qrSource, 200, 470, 400, 400); }
    Object.assign(document.createElement("a"), { href: cv.toDataURL("image/png"), download: file }).click();
  };

  // QR
  const qrBox = $("#qrBox");
  if (qrBox && window.QRCode) {
    // QRCode lib expects a byte string, so encode non ASCII names first
    const text = unescape(encodeURIComponent(`${couple}|${guest}|${session}`));
    new QRCode(qrBox, { text, width: 400, height: 400, correctLevel: QRCode.CorrectLevel.M });
    $("#dlQr").onclick = () => downloadCard("kartu-akses.png", [[couple, 170, 80, "script"], [C.dateLabel, 240, 34, "display"], [guest, 350, 48, "display"], [`Sesi: ${session}`, 405, 30, "body"], [C.qr.note, 970, 26, "body"]], $("canvas", qrBox));
  }
  const dlCard = $("#dlCard");
  if (dlCard) dlCard.onclick = () => downloadCard("souvenir.png", [["Terima Kasih", 340, 100, "script"], [guest, 470, 48, "display"], ["telah menjadi bagian dari hari bahagia kami", 540, 30, "body"], [couple, 760, 90, "script"], [C.dateLabel, 850, 34, "display"]]);

  // Copy buttons and lightbox
  const lightbox = $("#lightbox");
  lightbox.onclick = () => (lightbox.hidden = true);
  $("#app").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (btn) {
      const label = btn.textContent;
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Tersalin"; }
      catch { btn.textContent = "Gagal menyalin"; }
      setTimeout(() => (btn.textContent = label), 1500);
    }
    if (e.target.matches(".grid img")) { $("img", lightbox).src = e.target.src; lightbox.hidden = false; }
  });

  // RSVP
  const form = $("#rsvpForm");
  if (!form) return;
  const KEY = "wishes";
  const local = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const render = (list) => {
    $("#wishes").innerHTML = list.map((w) => `<div><b>${esc(w.name)}</b><small>${esc(w.attend)}</small><p>${esc(w.message)}</p></div>`).join("");
  };
  let wishes = [];
  (async () => {
    try { wishes = C.rsvpEndpoint ? await (await fetch(C.rsvpEndpoint)).json() : local(); render(wishes); }
    catch { $("#status").textContent = "Ucapan belum bisa dimuat."; }
  })();
  form.onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const button = $("button", form);
    button.disabled = true;
    try {
      if (C.rsvpEndpoint) {
        // Plain string body avoids a CORS preflight, which Apps Script cannot answer
        const res = await fetch(C.rsvpEndpoint, { method: "POST", body: JSON.stringify(data) });
        if (!res.ok || !(await res.json()).ok) throw new Error();
      } else {
        try { localStorage.setItem(KEY, JSON.stringify([data, ...local()])); } catch {}
      }
      wishes.unshift(data); render(wishes);
      form.elements.message.value = "";
      $("#status").textContent = "Terima kasih, ucapanmu terkirim.";
    } catch {
      $("#status").textContent = "Gagal mengirim, coba lagi.";
    }
    button.disabled = false;
  };
})();
