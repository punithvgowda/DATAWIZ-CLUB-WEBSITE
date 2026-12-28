import people from "../../data/team.json";
import styles from "./Team.css?inline";
import markup from "./team.html?raw";

(() => {
  const base = new URL(
    import.meta.env.BASE_URL + "images/team/",
    document.baseURI,
  );
  // The atlas has 108 fixed slots. Additional members appear in the directory.
  const roster = people.slice(0, 108);
  const domains = ["Design", "Docs", "Event", "Media", "PR", "Tech"];

  const labels = {
    Docs: "Documentation",
    Event: "Events",
    PR: "PR & Marketing",
    Tech: "Technology",
  };
  const title = (g) => labels[g] || g;
  const belongs = (row, filter) =>
    filter === "Everyone" ||
    filter === row[0] ||
    (filter === "Alumni" &&
      row[0] === "Mentors" &&
      row[2].startsWith("Mentor · Former ")) ||
    (filter === "Core committee" && Boolean(row[5]));
  const photo = (f) => (f.startsWith("data:") ? f : new URL(f, base).href);
  if (customElements.get("datawiz-team")) return;
  customElements.define(
    "datawiz-team",
    class extends HTMLElement {
      constructor() {
        super();
        const root = this.attachShadow({ mode: "open" });

        const asset = (f) =>
          f.startsWith("data:") ? f : new URL(f, base).href;
        const logo = asset("logo.png"),
          font = asset("unbounded.ttf");
        if (
          typeof FontFace !== "undefined" &&
          !Array.from(document.fonts).some((f) => f.family === "DWUnbounded")
        ) {
          const face = new FontFace("DWUnbounded", "url(" + font + ")", {
            weight: "900",
          });
          document.fonts.add(face);
          face.load().catch(() => {});
        }
        root.innerHTML = "<style>" + styles + "</style>" + markup;
        const $ = (s) => root.querySelector(s),
          scene = $(".scene"),
          symbol = $(".symbol"),
          wall = $(".wall"),
          modal = $("dialog"),
          hero = $(".hero"),
          library = $(".library");
        $(".mark img").src = logo;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        let paused = reduced.matches,
          page = 0,
          filter = "Everyone",
          list = roster,
          selected = 0,
          pool = roster;
        const positions = [];
        function arc(radius, start, end, count) {
          for (let i = 0; i < count; i++) {
            const angle =
              ((start + ((end - start) * i) / (count - 1)) * Math.PI) / 180;
            positions.push([
              radius * Math.cos(angle),
              radius * Math.sin(angle),
            ]);
          }
        }
        arc(7.6, 102, 258, 21);
        arc(6.54, 104, 256, 18);
        for (let i = 0; i < 14; i++) positions.push([-0.65, i - 6.5]);
        for (let i = 0; i < 14; i++) positions.push([0.65, i - 6.5]);
        for (let i = 0; i < 12; i++) positions.push([1.65, i - 5.5]);
        arc(7.6, -47, 40, 12);
        arc(6.54, -43, 36, 10);
        positions.push(
          [2.61, 4.77],
          [2.91, 3.79],
          [3.39, 2.84],
          [3.87, 1.89],
          [4.45, 2.87],
          [4.24, 3.88],
          [4.78, 4.8],
        );
        const pitch = 0.054,
          tile = 0.0508;

        const label = ([g, n, r]) =>
          [domains.includes(g) ? title(g) : "", r].filter(Boolean).join(" · ");

        const framing = [
          [41, 13, 40, 0.5625],
          [44, 6, 32, 0.5625],
          [47, 8, 35, 0.5625],
          [38, 6, 32, 0.5625],
          [44, 13, 39, 0.5625],
          [44, 15, 36, 0.75],
          null,
          null,
          null,
          null,
          null,
          [44, 11, 36, 0.5625],
          [44, 19, 43, 0.5625],
          [44, 14, 40, 0.5625],
          [44, 10, 34, 0.5625],
          [45, 13, 40, 0.5625],
          [48, 16, 44, 0.75],
          [44, 24, 48, 0.75],
          [44, 20, 46, 0.75],
          [46, 28, 49, 0.75],
          [43, 31, 54, 0.75],
          [40, 31, 52, 0.75],
          [50, 22, 47, 0.75],
          [41, 22, 47, 0.75],
          [44, 45, 68, 0.75],
          [44, 40, 64, 0.75],
          [46, 35, 59, 0.75],
          [45, 35, 59, 0.75],
          [45, 32, 56, 0.75],
          [42, 8, 34, 0.5625],
          [43, 11, 34, 0.5625],
          [46, 20, 44, 0.75],
          [45, 22, 46, 0.75],
          [43, 23, 47, 0.75],
          [44, 32, 54, 0.75],
          [43, 26, 49, 0.75],
          [43, 41, 66, 0.75],
          [42, 42, 65, 0.75],
          [46, 38, 64, 0.75],
          [45, 36, 60, 0.75],
          [40, 17, 43, 0.5625],
          [42, 14, 39, 0.5625],
          [41, 31, 54, 0.75],
          [49, 14, 40, 0.75],
          [40, 19, 43, 0.75],
          [38, 23, 46, 0.75],
          [46, 13, 41, 0.75],
          [43, 25, 49, 0.75],
          [42, 33, 55, 0.75],
          [43, 29, 51, 0.75],
          [42, 51, 72, 0.75],
          [45, 44, 65, 0.75],
          [44, 40, 64, 0.75],
          [41, 30, 55, 0.75],
          [44, 26, 48, 0.75],
          [44, 37, 59, 0.75],
          [43, 33, 58, 0.75],
          [41, 29, 51, 0.75],
          [47, 18, 48, 0.75],
          [42, 29, 53, 0.75],
          [40, 20, 50, 0.5625],
          [43, 20, 46, 0.75],
          [43, 15, 40, 0.5625],
          [44, 28, 47, 0.75],
          [42, 37, 58, 0.75],
          [44, 39, 58, 0.75],
          [40, 21, 46, 0.75],
          [42, 21, 45, 0.75],
          [44, 39, 65, 0.75],
          [43, 44, 68, 0.75],
          [43, 42, 67, 0.75],
          [49, 38, 67, 0.75],
          [41, 8, 48, 0.75],
          [46, 40, 63, 0.75],
          [45, 41, 64, 0.75],
          [41, 21, 50, 0.75],
          [44, 30, 56, 0.75],
          [44, 20, 43, 0.5625],
          [45, 33, 53, 0.75],
          [45, 11, 38, 0.5625],
          [44, 32, 54, 0.75],
          [42, 30, 51, 0.75],
          [41, 23, 46, 0.75],
          [41, 25, 45, 0.75],
          [44, 30, 50, 0.75],
          [43, 23, 43, 0.75],
          [40, 41, 64, 0.75],
          [44, 39, 62, 0.75],
          [40, 50, 72, 0.75],
          [42, 38, 62, 0.75],
          [45, 32, 57, 0.75],
          [41, 22, 47, 0.6936],
          [41, 14, 37, 0.5625],
          [47, 8, 33, 0.5625],
          [46, 16, 40, 0.5625],
          [43, 17, 42, 0.5625],
          [44, 14, 40, 0.75],
          [46, 22, 47, 0.75],
          [41, 23, 45, 0.75],
          [42, 19, 40, 0.75],
          [39, 28, 49, 0.75],
          [44, 27, 52, 0.75],
          [44, 48, 70, 0.75],
          [45, 39, 62, 0.75],
          [41, 36, 61, 0.75],
          [43, 40, 64, 0.75],
          [41, 41, 65, 0.75],
          [45, 28, 54, 0.75],
        ];

        const frameMap = new Map(roster.map((row, i) => [row, framing[i]]));
        function cropPortrait(im, row, mode, aspect = 1) {
          const anchor = frameMap.get(row);
          if (!anchor) {
            im.style.cssText = "";
            return;
          }
          const [cx, top, chin, ratio] = anchor;
          const fraction = Math.min(1, 1.12 / aspect);
          aspect *= fraction;
          const fill =
            mode === "logo"
              ? 0.49
              : mode === "slider"
                ? 0.395
                : Math.min(0.43, 0.405 * aspect);
          const height = Math.min(1, ratio / aspect, (chin - top) / 106 / fill);
          const width = Math.min(1, (height * aspect) / ratio);
          const left = Math.max(0, Math.min(1 - width, cx / 89 - width / 2));
          const y = Math.max(
            0,
            Math.min(
              1 - height,
              top / 106 - height * (mode === "profile" ? 0.105 : 0.09),
            ),
          );
          im.style.cssText =
            "width:" +
            (100 * fraction) / width +
            "%;height:" +
            100 / height +
            "%;left:" +
            (50 * (1 - fraction) - (100 * fraction * left) / width) +
            "%;top:" +
            (-100 * y) / height +
            "%";
        }
        const mount = $(".profileCrop");
        function sizeProfile() {
          if (!modal.open || !pool[selected]) return;
          const ratio = mount.clientWidth / mount.clientHeight;
          cropPortrait(
            $("dialog img"),
            pool[selected],
            "profile",
            ratio || 0.5625,
          );
        }
        const photoObserver = new ResizeObserver(sizeProfile);
        function openProfile(row, source) {
          pool = source;
          selected = pool.indexOf(row);
          sizeProfile();
          const [g, n, r, d, f] = row;
          $("dialog img").src = photo(f);
          $("dialog img").alt = n;
          $("dialog img").classList.toggle("cutout", g === "Faculty");
          $("h4").classList.toggle("long", n.length > 10);
          $(".bio").scrollTop = 0;
          $("h4").textContent = n;
          $(".kicker").textContent =
            g === "Faculty" ? "Faculty coordinator" : title(g);
          $(".role").textContent = r;
          $(".bio p").textContent = d;
          $(".bio .actions").hidden = source.length < 2;
          if (!modal.open) {
            modal.showModal();
            sizeProfile();
          } else if (!paused)
            $("dialog img").animate([{ opacity: 0.25 }, { opacity: 1 }], {
              duration: 320,
            });
        }
        function profileStep(dir) {
          openProfile(pool[(selected + dir + pool.length) % pool.length], pool);
        }
        $(".close").onclick = () => modal.close();
        $(".bio .next").onclick = () => profileStep(1);
        $(".bio .prev").onclick = () => profileStep(-1);
        modal.onclick = (e) => {
          if (e.target === modal) modal.close();
        };

        const sheet = asset("tiles.jpg");
        const sheetStyle = document.createElement("style");
        sheetStyle.textContent =
          '.dot .faceCrop{background-image:url("' + sheet + '")}';
        root.append(sheetStyle);
        const preload = document.createElement("img");
        preload.decoding = "async";
        preload.src = sheet;
        let ready = false;
        function begin() {
          if (!visible || !ready || !hero.isConnected) return;
          if (!launched) {
            launched = true;
            if (paused) finishOpening();
            else $("section").classList.add("rolling");
          }
          dirty = true;
          last = 0;
          wake();
        }
        if (preload.decode)
          preload
            .decode()
            .then(() => {
              ready = true;
              begin();
            })
            .catch(() => {
              ready = true;
              begin();
            });
        else ready = true;
        roster.forEach((row, i) => {
          const [x, y] = positions[i];
          let b = document.createElement("button");
          b.className = "dot";
          b.style.cssText =
            "--left:" +
            (50 + 100 * (x * pitch - tile / 2)) +
            "%;--top:" +
            (50 + 100 * (y * pitch - tile / 2)) +
            "%;background:var(--rim);" +
            (x < 0
              ? "--rim:#b57aff;--halo:#9333ea88"
              : "--rim:#fff;--halo:#eeeaff40");
          b.style.setProperty(
            "--phase",
            ((x + 0.16 * y) * 0.27 - 3.1).toFixed(4) + "s",
          );
          b.setAttribute("aria-label", row[1] + " " + label(row));
          const windowEl = document.createElement("span");
          windowEl.className = "faceCrop";
          windowEl.style.backgroundPosition =
            ((i % 12) * 100) / 11 + "% " + Math.floor(i / 12) * 12.5 + "%";
          b.append(windowEl);
          b.onpointerenter = (e) => {
            if (e.pointerType !== "touch") b.dataset.hovered = "yes";
          };
          b.onpointerleave = b.onpointercancel = () => {
            delete b.dataset.hovered;
          };
          b.onclick = () => {
            delete b.dataset.hovered;
            openProfile(row, roster);
          };
          symbol.append(b);
        });

        let pointer = null,
          pending = null,
          tiltX = 0,
          tiltY = 0,
          dirty = true,
          metrics;
        scene.onpointermove = (e) => {
          if (!paused && e.pointerType !== "touch") {
            pending = [e.clientX, e.clientY];
            wake();
          }
        };
        scene.onpointerleave = () => {
          pending = pointer = null;
          wake();
        };
        const canvas = $("canvas"),
          ctx = canvas.getContext("2d");
        let visible = false,
          frame = 0,
          last = 0;

        let opening = true,
          launched = false;
        const titleCard = $(".studio");
        function finishOpening() {
          if (!opening) return;
          opening = false;
          canvas.hidden = true;
          canvas.width = canvas.height = 1;
          hero.classList.add("started", "arrived", "finished");
          hero.removeAttribute("inert");
          titleCard.hidden = true;
        }

        const clamp = (v) => Math.max(0, Math.min(1, v));
        const smooth = (v) => {
          v = clamp(v);
          return v * v * (3 - 2 * v);
        };
        let glow,
          glowRadius,
          elapsed = 0,
          revealed = false;
        const fleet = positions
          .map(([x, y], i) => {
            const angle = i * 2.39996323;
            const depth = (((i * 47) % 108) + 0.5) / 108;
            return {
              x,
              y,
              i,
              angle,
              depth,
              spread: 0.17 + (0.34 * ((i * 61) % 107)) / 107,
              land: 2.65 + 0.69 * depth + 0.17 * Math.sin(angle),
              bank: Math.cos(angle * 5) * 0.36,
            };
          })
          .sort((a, b) => b.depth - a.depth);
        function projectFace(p, t, w, h, r, cx, cy) {
          const compact = Math.min(w, h),
            z = 0.22 + p.depth * 2.8;
          const distance = Math.max(0.16, z - 0.73 * t);
          const collect = smooth(
            (t - 0.82 - 0.52 * p.depth) / (p.land - 0.82 - 0.52 * p.depth),
          );
          const theta = p.angle + 0.22 * t + 0.25 * collect;
          const tx = p.x * pitch * r,
            ty = p.y * pitch * r;
          const flight = Math.min(3.2, 1 / distance);
          const drift = (1 - collect) * flight * p.spread;
          const camera = smooth((t - 1.45) / 2.05);
          const ox = w * 0.5 + (cx - w * 0.5) * camera,
            oy = h * 0.5 + (cy - h * 0.5) * camera;
          const a = (1 - collect) * 0.72;
          const px = tx * Math.cos(a) - ty * Math.sin(a),
            py = ty * Math.cos(a) + tx * Math.sin(a);
          const x = ox + w * drift * Math.cos(theta) + px * collect;
          const y = oy + h * drift * Math.sin(theta) + py * collect;
          const size =
            compact * 0.112 * flight * (1 - collect) + tile * r * collect;
          return {
            x,
            y,
            size,
            angle: p.bank * (1 - collect),
            alpha:
              (0.38 + 0.62 * Math.min(1, flight)) * smooth((t + 0.12) / 0.46),
            collect,
          };
        }
        function intro(dt, w, h, r, cx, cy) {
          elapsed += dt * 0.001;
          const t = elapsed;
          if (t >= 3.96 || paused) {
            finishOpening();
            return;
          }
          if (!revealed && t >= 3.49) {
            revealed = true;
            hero.classList.add("started", "arrived");
          }
          ctx.save();
          ctx.translate(-cx, -cy);
          const zoom = smooth((t - 1.45) / 2.05);
          const ox = w * 0.5 + (cx - w * 0.5) * zoom,
            oy = h * 0.5 + (cy - h * 0.5) * zoom;
          const radius = Math.min(w, h) * 0.68;
          if (!glow || glowRadius !== radius) {
            glowRadius = radius;
            glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
            glow.addColorStop(0, "#8257ff4a");
            glow.addColorStop(0.55, "#3053c32b");
            glow.addColorStop(1, "#11112900");
          }
          ctx.save();
          ctx.translate(ox, oy);
          ctx.globalAlpha = 1 - zoom;
          ctx.fillStyle = glow;
          ctx.fillRect(-ox, -oy, w, h);
          ctx.restore();

          const dissolve = 1 - smooth((t - 3.49) / 0.39);
          for (const p of fleet) {
            const { x, y, size, angle, alpha, collect } = projectFace(
              p,
              t,
              w,
              h,
              r,
              cx,
              cy,
            );
            if (
              alpha * dissolve < 0.002 ||
              x < -size ||
              x > w + size ||
              y < -size ||
              y > h + size
            )
              continue;
            const half = size * 0.5;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.globalAlpha = alpha * dissolve;
            ctx.beginPath();
            if (ctx.roundRect)
              ctx.roundRect(
                -half,
                -half,
                size,
                size,
                half * (0.37 + 0.63 * collect),
              );
            else ctx.arc(0, 0, half, 0, Math.PI * 2);
            ctx.clip();
            if (preload.naturalWidth)
              ctx.drawImage(
                preload,
                (p.i % 12) * 128,
                Math.floor(p.i / 12) * 128,
                128,
                128,
                -half,
                -half,
                size,
                size,
              );
            ctx.globalAlpha = alpha * dissolve * 0.94;
            ctx.strokeStyle = p.x < 0 ? "#b57aff" : "#fff";
            ctx.lineWidth = Math.max(1.3, size * 0.035);
            ctx.stroke();

            ctx.restore();
          }
          ctx.restore();
        }

        function draw(t) {
          frame = 0;
          if (!visible || hero.hidden || !canvas.isConnected) return;
          if (!paused && opening) frame = requestAnimationFrame(draw);
          const dt = last ? Math.min(50, t - last) : 16;
          last = t;

          if (dirty && opening) {
            const w = canvas.clientWidth,
              h = canvas.clientHeight,
              s = Math.min(
                devicePixelRatio,
                1.25,
                Math.sqrt(1400000 / (w * h)),
              );
            if (!w || !h) return;
            const rect = scene.getBoundingClientRect(),
              bounds = canvas.getBoundingClientRect();
            canvas.width = Math.round(w * s);
            canvas.height = Math.round(h * s);
            metrics = {
              w,
              h,
              s,
              r: rect.width,
              cx: rect.left - bounds.left + rect.width / 2,
              cy: rect.top - bounds.top + rect.height / 2,
            };
            dirty = false;
          }
          const { w, h, s, r, cx, cy } = metrics || {};
          let x = 0,
            y = 0;
          if (pending) {
            const box = scene.getBoundingClientRect();
            pointer = [
              (0.5 - (pending[1] - box.top) / box.height) * 11,
              ((pending[0] - box.left) / box.width - 0.5) * 14,
            ];
            pending = null;
          }
          if (!opening && pointer && !paused) {
            x = pointer[0];
            y = pointer[1];
          }
          if (Math.abs(x - tiltX) + Math.abs(y - tiltY) > 0.005) {
            const ease = 1 - Math.exp(-dt / 72);
            tiltX += (x - tiltX) * ease;
            tiltY += (y - tiltY) * ease;
            wake();
            symbol.style.transform =
              "rotateX(" +
              tiltX.toFixed(3) +
              "deg) rotateY(" +
              tiltY.toFixed(3) +
              "deg)";
          }

          if (!opening) return;
          ctx.setTransform(s, 0, 0, s, 0, 0);
          ctx.clearRect(0, 0, w, h);
          ctx.translate(cx, cy);

          if (opening) intro(dt, w, h, r, cx, cy);
        }
        function wake() {
          if (ready && !frame && visible && !hero.hidden)
            frame = requestAnimationFrame(draw);
        }
        const observer = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          if (visible) begin();
        });
        const resize = new ResizeObserver(() => {
          dirty = true;
          wake();
        });
        this.watch = () => {
          photoObserver.observe(mount);
          observer.observe(hero);
          resize.observe(hero);
          resize.observe(scene);
        };
        this.stop = () => {
          photoObserver.disconnect();
          observer.disconnect();
          resize.disconnect();
          cancelAnimationFrame(frame);
          frame = 0;
        };
        $(".back img").src = logo;
        const select = null;
        if (
          typeof FontFace !== "undefined" &&
          !Array.from(document.fonts).some((f) => f.family === "DWJakarta")
        ) {
          const caption = new FontFace(
            "DWJakarta",
            "url(" + asset("jakarta.woff2") + ")",
            { weight: "700" },
          );
          document.fonts.add(caption);
          caption.load().catch(() => {});
        }
        $(".revealBrand img").src = logo;
        const directory = people.slice();
        directory.sort((a, b) => (a[5] || 999) - (b[5] || 999));
        filter = "Core";
        const combined = "Core";
        const tabs = [],
          rail = $(".rail");
        let windowStart = -1,
          offset = 0,
          loop = 0,
          previous = 0,
          active = false,
          cards = [],
          drag = null,
          ignore = 0,
          shown = -1;
        function paintRail() {
          if (!list.length) return;
          const count = cards.length,
            nearest = Math.round(offset);
          page = ((nearest % list.length) + list.length) % list.length;
          if (page !== shown) {
            shown = page;
            const [g, name, role, d] = list[page];
            $(".group").textContent =
              g === "Faculty" ? "Faculty coordinator" : title(g);
            $("h3").textContent = name;
            $(".position").textContent = role;
            $(".position").hidden = !role;
            $(".details p").textContent = d;
            if (!reduced.matches)
              $(".details").animate(
                [
                  { opacity: 0.5, transform: "translateY(5px)" },
                  { opacity: 1, transform: "none" },
                ],
                { duration: 260 },
              );
          }
          const origin = ((nearest % count) + count) % count;
          if (movies.length && origin === windowStart) return;
          if (origin !== windowStart) {
            windowStart = origin;
            for (let j = 0; j < count; j++) {
              const distance = Math.abs(j - origin);
              const hide =
                !movies.length && Math.min(distance, count - distance) > 5;
              if (cards[j].hidden !== hide) cards[j].hidden = hide;
            }
          }
          for (let slot = -5; slot <= 5; slot++) {
            if (count === 1 && slot !== 0) continue;
            const i = (origin + slot + count) % count;
            const b = cards[i];
            const k =
              ((((i - offset + count / 2) % count) + count) % count) -
              count / 2;
            if (!movies.length) {
              b.style.transform = pose(k, i);
              b.querySelector("span").style.transform = levelName(k, i);
            }
            const center = i === origin;
            if (b.dataset.center !== String(center)) {
              b.dataset.center = String(center);
              b.tabIndex = center ? 0 : -1;
              b.style.zIndex = center ? 2 : 1;
            }
          }
        }
        const STEP = 4900;
        let movies = [],
          coast = null;
        function angleAt(i, weight) {
          return (i % 2 ? 1 : -1) * (5 + (i % 4)) * (1 - weight);
        }
        function levelName(k, i) {
          return "rotate(" + -angleAt(i, Math.exp(-2.7 * k * k)) + "deg)";
        }
        function pose(k, i) {
          const a = Math.abs(k),
            weight = Math.exp(-2.7 * a * a);
          const x = k * 94;
          return (
            "translate(-50%,-50%) translate3d(" +
            x +
            "%,0,0) rotate(" +
            angleAt(i, weight) +
            "deg) scale(" +
            (0.78 + 0.22 * weight) +
            ")"
          );
        }
        const railFrames = new Map();
        function prepare() {
          if (
            cards.length < 2 ||
            reduced.matches ||
            typeof Animation === "undefined" ||
            cards.length > 48
          )
            return;
          const n = cards.length,
            span = Math.min(6, n / 2);
          if (!railFrames.has(n)) {
            const frames = Array.from({ length: 4 }, (_, j) => {
              const samples = [];
              for (let s = 0; s <= 144; s++) {
                const k = span * (1 - (2 * s) / 144);
                samples.push({
                  offset: 0.5 - k / n,
                  transform: pose(k, j),
                  opacity: Math.min(1, span - Math.abs(k)),
                });
              }
              if (span < n / 2) {
                samples.unshift({ ...samples[0], offset: 0 });
                samples.push({ ...samples.at(-1), offset: 1 });
              }
              return samples;
            });
            const labels = frames.map((group, j) =>
              group.map(({ offset }) => ({
                offset,
                transform: levelName((0.5 - offset) * n, j),
              })),
            );
            railFrames.set(n, { frames, labels });
          }
          const { frames, labels } = railFrames.get(n);
          movies = cards.flatMap((b, i) => {
            const timing = {
              duration: n * STEP,
              iterations: Infinity,
              easing: "linear",
              delay: -((n * 1.5 - i) % n) * STEP,
              fill: "both",
            };
            const pair = [
              b.animate(frames[i % 4], timing),
              b.querySelector("span").animate(labels[i % 4], timing),
            ];
            for (const m of pair) {
              m.pause();
              m.currentTime = 0;
            }
            return pair;
          });
        }
        function sync(play) {
          if (!movies.length) return;
          const t =
            (((offset % cards.length) + cards.length) % cards.length) * STEP;
          for (const m of movies) {
            if (!play && m.playState !== "paused") m.pause();
            m.currentTime = t;
            if (play) m.play();
          }
        }
        function glide(t) {
          loop = 0;
          if (!active || library.hidden || list.length < 2) return;
          if (drag?.moved) {
            if (offset !== drag.target) {
              offset = drag.target;
              sync(false);
            }
          } else if (coast) {
            const u = Math.max(
              0,
              Math.min(1, (t - coast.start) / coast.duration),
            );
            offset =
              coast.base +
              coast.distance * (1 - Math.pow(1 - u, 3)) +
              (u * coast.duration) / STEP;
            sync(false);
            if (u >= 1) {
              coast = null;
              sync(true);
            }
          } else if (movies.length)
            offset = (movies[0].currentTime || 0) / STEP;
          else if (previous)
            offset =
              (offset + Math.min(t - previous, 50) / STEP) % cards.length;
          previous = t;
          if (
            !movies.length ||
            Math.round(offset) % cards.length !== windowStart
          )
            paintRail();
          loop = requestAnimationFrame(glide);
        }
        function schedule() {
          paused = reduced.matches;
          wake();
          cancelAnimationFrame(loop);
          previous = 0;
          const run =
            !document.hidden &&
            active &&
            !library.hidden &&
            !library.classList.contains("preparing") &&
            list.length > 1 &&
            !paused;
          if (paused && movies.length) {
            for (const m of movies) m.cancel();
            movies = [];
            paintRail();
          }
          if (run && !movies.length) prepare();
          sync(run);
          if (run) loop = requestAnimationFrame(glide);
        }

        const view = new IntersectionObserver((e) => {
          active = e[0].isIntersecting;
          schedule();
        });
        const watchLogo = this.watch,
          stopLogo = this.stop;
        this.watch = () => {
          document.addEventListener?.("visibilitychange", schedule);
          watchLogo();
          view.observe(rail);
          reduced.addEventListener("change", schedule);
        };
        this.stop = () => {
          document.removeEventListener?.("visibilitychange", schedule);
          stopLogo();
          view.disconnect();
          reduced.removeEventListener("change", schedule);
          cancelAnimationFrame(loop);
          active = false;
          for (const m of movies) m.pause();
        };

        const portal = $(".warp"),
          gate = $(".gate");
        let inDomains = false,
          lastGroup = combined,
          lastDomain = domains[0],
          travelling = false;
        function showArea(next) {
          inDomains = next;
          $("nav").hidden = next;
          $(".domainLine").hidden = !next;
          gate.hidden = next;
          const back = $(".back");
          back.title = next ? "Back to team" : "Return to DataWiz logo";
          back.setAttribute("aria-label", back.title);
          choose(next ? lastDomain : lastGroup);
        }

        let warmPhotos = [],
          warming = null;
        function warmPhotosFor(target) {
          if (
            typeof Image === "undefined" ||
            inDomains ||
            travelling ||
            target === warming
          )
            return;
          warming = target;
          const next = directory.filter((row) => belongs(row, target));
          warmPhotos = [
            ...new Set([...next.slice(0, 4), ...next.slice(-3)]),
          ].map((row) => {
            const im = new Image();
            im.decoding = "async";
            im.src = photo(row[4]);
            im.decode?.().catch(() => {});
            return im;
          });
        }
        $(".cta").onpointerenter = $(".cta").onfocus = () =>
          warmPhotosFor("Core committee");
        gate.onpointerenter = gate.onfocus = () => warmPhotosFor(lastDomain);
        gate.onclick = () => enterArea(true);
        function enterArea(domainsView) {
          if (travelling || inDomains || domainsView !== hero.hidden) return;
          function switchArea() {
            if (!domainsView) {
              pending = pointer = null;
              hero.hidden = true;
              library.hidden = false;
              lastGroup = combined;
            }
            showArea(domainsView);
            if (!domainsView && library.getBoundingClientRect().top < 0)
              library.scrollIntoView({ block: "start" });
          }
          if (reduced.matches) {
            switchArea();
            $(".back").focus({ preventScroll: true });
            return;
          }
          warmPhotosFor(domainsView ? lastDomain : "Core committee");
          travelling = true;
          hero.inert = true;
          library.inert = true;
          cancelAnimationFrame(loop);
          for (const movie of movies) movie.pause();
          portal.hidden = false;
          function alignCards() {
            for (let i = 0; i < cards.length; i++) {
              const k = (i - windowStart + cards.length) % cards.length;
              cards[i].style.setProperty(
                "--aside",
                k > cards.length / 2 ? "-55%" : "55%",
              );
            }
          }
          if (domainsView) {
            alignCards();
            const distance =
              (offset - Math.round(offset)) *
              0.94 *
              (cards[0].offsetWidth || 0);
            rail.style.setProperty("--snap", distance + "px");
            library.classList.add("departing");
          }
          let start,
            reveal,
            prepared = false;
          function fly(now) {
            start ??= now;
            if (!prepared && now - start >= 1400) {
              prepared = true;
              library.classList.add("preparing");
              library.classList.remove("departing");
              switchArea();
              alignCards();
            }
            if (now - start >= 2850 && reveal === undefined) {
              reveal = now;
              library.classList.remove("preparing");
              library.classList.add("landing");
              schedule();
            }
            if (reveal === undefined || now - reveal < 1280) {
              requestAnimationFrame(fly);
              return;
            }
            library.classList.remove("landing");
            portal.hidden = true;
            hero.inert = library.inert = travelling = false;
            warmPhotos = [];
            warming = null;
            $(".back").focus({ preventScroll: true });
          }
          requestAnimationFrame(fly);
        }
        function choose(g) {
          if (g === filter && cards.length) return;
          if (domains.includes(g)) lastDomain = g;
          else lastGroup = g;
          filter = g;
          render();
        }
        for (const g of [
          "Faculty",
          combined,
          "Mentors",
          "Alumni",
          ...domains,
        ]) {
          const b = document.createElement("button");
          b.textContent = title(g);

          b.onclick = (e) => {
            if (!e.detail || Date.now() > blockClick) choose(g);
          };
          tabs.push([b, g]);
          $(domains.includes(g) ? ".branches" : "nav").append(b);
        }

        let blockClick = 0;
        for (const track of [$("nav"), $(".branches")]) {
          let press;
          function slide(e) {
            const x = Math.min(press.w, Math.max(0, e.clientX - press.x));
            const y = Math.min(press.h, Math.max(0, e.clientY - press.y));
            const dx = Math.min(
              press.cols - 1,
              Math.max(0, x / press.bw - 0.5),
            );
            const dy = Math.min(
              press.rows - 1,
              Math.max(0, y / press.bh - 0.5),
            );
            track.style.setProperty("--dragX", dx * 100 + "%");
            track.style.setProperty("--dragY", dy * 100 + "%");
            press.pick =
              track.children[Math.round(dy) * press.cols + Math.round(dx)];
          }
          track.onpointerdown = (e) => {
            if (e.button !== 0) return;
            const b = track.children[0].getBoundingClientRect(),
              box = track.getBoundingClientRect();
            const cols = Math.round(box.width / b.width),
              rows = track.children.length / cols;
            press = {
              start: e.clientX,
              sY: e.clientY,
              x: b.left,
              y: b.top,
              w: b.width * cols,
              h: b.height * rows,
              bw: b.width,
              bh: b.height,
              cols,
              rows,
            };
          };
          track.onpointermove = (e) => {
            if (!press) return;
            if (
              !press.drag &&
              Math.hypot(e.clientX - press.start, e.clientY - press.sY) < 5
            )
              return;
            if (!press.drag) {
              track.setPointerCapture(e.pointerId);
              press.drag = true;
              track.classList.add("pressing");
            }
            slide(e);
          };
          track.onpointerup = () => {
            if (press?.drag) {
              blockClick = Date.now() + 250;
              press.pick?.click();
            }
            track.classList.remove("pressing");
            press = null;
          };
          track.onpointercancel = () => {
            press = null;
            track.classList.remove("pressing");
          };
        }

        function render() {
          list = directory.filter((r) =>
            belongs(r, filter === combined ? "Core committee" : filter),
          );
          if (filter === combined)
            list.sort(
              (a, b) =>
                Number(a[2] === "Core Member") - Number(b[2] === "Core Member"),
            );
          for (const [b, g] of tabs)
            b.setAttribute("aria-pressed", filter === g);
          $(".stage").hidden = !list.length;

          for (const m of movies) m.cancel();
          movies = [];
          coast = drag = null;
          wall.replaceChildren();
          cards = [];
          windowStart = -1;
          offset = 0;
          shown = -1;
          const count =
            list.length < 2
              ? list.length
              : Math.ceil(12 / list.length) * list.length;
          for (let i = 0; i < count; i++) {
            const row = list[i % list.length];
            const b = document.createElement("button");
            b.className =
              "slide" +
              (row[1].length > 12 ? " long-name" : "") +
              (row[0] === "Faculty" ? " cut" : "");
            b.innerHTML =
              '<div class="slideCrop"><img draggable="false" alt=""></div><span><b></b><small></small></span>';
            const image = b.querySelector("img");
            image.decoding = "async";
            image.fetchPriority = Math.min(i, count - i) < 4 ? "high" : "low";
            image.src = photo(row[4]);
            cropPortrait(image, row, "slider");
            b.querySelector("span b").textContent = row[1];
            b.querySelector("span small").textContent = row[2];
            b.setAttribute("aria-label", row[1] + " " + label(row));
            b.onclick = (e) => {
              if (e.detail && Date.now() < ignore) return;
              openProfile(row, list);
            };
            cards.push(b);
            wall.append(b);
          }
          prepare();
          paintRail();
          schedule();
        }
        function settle(distance, duration) {
          if (reduced.matches) {
            offset = Math.round(offset + distance);
            paintRail();
            return;
          }
          coast = {
            base: offset,
            distance,
            start: performance.now(),
            duration,
          };
          sync(false);
        }
        function turn(dir) {
          if (list.length > 1) settle(Math.round(offset) + dir - offset, 430);
        }
        rail.onpointerdown = (e) => {
          if (list.length < 2) return;
          const width = cards[windowStart]?.offsetWidth || 320;
          drag = {
            x: e.clientX,
            base: offset,
            width: width * 0.94,
            last: e.clientX,
            time: e.timeStamp,
            v: 0,
          };
          e.target.setPointerCapture(e.pointerId);
        };
        rail.onpointermove = (e) => {
          if (!drag) return;
          const dx = e.clientX - drag.x;
          if (Math.abs(dx) < 5 && !drag.moved) return;
          if (!drag.moved) {
            coast = null;
            drag.base = offset;
            sync(false);
          }
          drag.moved = true;
          drag.target = drag.base - dx / drag.width;
          const dt = e.timeStamp - drag.time;
          if (dt > 0)
            drag.v =
              0.5 * drag.v + (0.5 * (drag.last - e.clientX)) / drag.width / dt;
          drag.last = e.clientX;
          drag.time = e.timeStamp;
          if (reduced.matches) {
            offset = drag.target;
            paintRail();
          }
        };
        rail.onpointerup = (e) => {
          if (drag?.moved) {
            ignore = Date.now() + 240;
            offset = drag.target;
            const speed = e.timeStamp - drag.time > 85 ? 0 : drag.v;
            settle(Math.max(-1.7, Math.min(1.7, speed * 155)), 460);
          }
          drag = null;
        };
        rail.onpointercancel = () => {
          if (drag?.moved) settle(0, 180);
          drag = null;
        };
        $(".cta").onclick = () => enterArea(false);
        $(".back").onclick = () => {
          if (travelling) return;
          const team = inDomains,
            cover = $(".returnTurn"),
            leaf = $(".leaf");
          function done() {
            cover.hidden = true;
            library.inert = false;
            travelling = false;
            $(team ? ".back" : ".cta").focus({ preventScroll: true });
          }
          function run(frames, options, advance) {
            const anim = leaf.animate(frames, { ...options, fill: "both" });
            if (!anim?.finished) {
              advance();
              return;
            }
            const finish = () => {
              anim.cancel();
              advance();
            };
            anim.finished.then(finish, finish);
          }
          function restore() {
            if (team) showArea(false);
            else {
              library.hidden = true;
              hero.hidden = false;
              dirty = true;
              wake();
            }
            if (reduced.matches) {
              done();
              return;
            }
            cover.dataset.turn = "open";
            const target = team ? library : hero;
            target.animate(
              [
                {
                  transform:
                    "perspective(1200px) translate(-5px,5px) rotate3d(1,1,0,-1deg)",
                  opacity: 0.78,
                },
                { transform: "none", opacity: 1 },
              ],
              { duration: 430, easing: "cubic-bezier(.2,.72,.25,1)" },
            );
            run(
              [
                { maskPosition: "50% 50%", opacity: 1 },
                { maskPosition: "0% 100%", opacity: 0 },
              ],
              { duration: 430, easing: "cubic-bezier(.18,.55,.32,1)" },
              done,
            );
          }
          if (reduced.matches) {
            restore();
            return;
          }
          travelling = true;
          library.inert = true;
          cover.dataset.turn = "close";
          cover.hidden = false;
          run(
            [
              { maskPosition: "100% 0%", opacity: 0 },
              { maskPosition: "50% 50%", opacity: 1 },
            ],
            { duration: 260, easing: "cubic-bezier(.42,0,.65,1)" },
            restore,
          );
        };
        root.onkeydown = (e) => {
          if (travelling || e.target === select) return;
          const dir =
            e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
          if (dir) {
            if (modal.open) profileStep(dir);
            else if (!library.hidden) turn(dir);
          }
        };
      }
      connectedCallback() {
        this.watch();
      }
      disconnectedCallback() {
        this.stop();
      }
    },
  );
})();

export default function TeamDirectory() {
  return <datawiz-team />;
}
