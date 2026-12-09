import { prefersReducedMotion, tween } from "./tween.js";
import { createMotionController } from "./motion-controller.js";
import { announce } from "./lifecycle.js";
import { observeScroll } from "./scroll-effects.js";

export function svgDraw(root, scope) {
  const motion = createMotionController(root, scope);
  const path = root.querySelector("[data-draw]");
  scope.on(root.querySelector("[data-motion-play]"), "click", () => {
    motion.play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 1200,
    });
    announce(root, motion.reduced() ? "심볼이 완성되었습니다." : "선을 따라 심볼을 그립니다.");
  });
}

export function metricCounter(root, scope) {
  const metric = root.querySelector("[data-metric]");
  const summary = root.querySelector("[data-metric-summary]");
  const targets = [8420, 12000, 16480];
  let index = 0;
  let value = targets[0];
  let cancel = () => {};
  scope.on(root.querySelector("[data-motion-play]"), "click", () => {
    cancel();
    const target = targets[(index = (index + 1) % targets.length)];
    summary.textContent = `이번 달 ${target.toLocaleString("ko-KR")} 걸음`;
    cancel = tween(scope, {
      from: value,
      to: target,
      ms: 1000,
      root,
      step: (v) => {
        value = Math.round(v);
        metric.textContent = value.toLocaleString("ko-KR");
      },
      done: () => announce(root, `${target.toLocaleString("ko-KR")} 걸음으로 갱신되었습니다.`),
    });
  });
}

export function textReveal(root, scope) {
  const motion = createMotionController(root, scope);
  scope.on(root.querySelector("[data-motion-play]"), "click", () => {
    Promise.all(
      [...root.querySelectorAll("[data-word]")].map((word, index) =>
        motion.play(
          word,
          [
            { transform: "translateY(20px)", opacity: 0, filter: "blur(6px)" },
            { transform: "translateY(0)", opacity: 1, filter: "blur(0)" },
          ],
          { duration: 700, delay: index * 120 },
        ),
      ),
    );
    announce(root, "Make room for wonder.");
  });
}

export function meshGradient(root, scope) {
  const motion = createMotionController(root, scope);
  const stage = root.querySelector("[data-mesh]");
  const button = root.querySelector("[data-motion-play]");
  let alternate = false;
  scope.on(button, "click", () => {
    motion.cancel();
    alternate = !alternate;
    stage.classList.toggle("mesh-alternate", alternate);
    button.setAttribute("aria-pressed", String(alternate));
    root.querySelectorAll("[data-light]").forEach((light, index) => {
      const distance = (index % 2 ? -1 : 1) * 26;
      motion.play(
        light,
        [
          { transform: `translate(${distance}px, ${-distance}px) scale(.86)` },
          { transform: "translate(0, 0) scale(1)" },
        ],
        { duration: 1400 },
      );
    });
    announce(
      root,
      alternate ? "보랏빛 분위기로 전환되었습니다." : "푸른빛 분위기로 전환되었습니다.",
    );
  });
}

export function productOrbit(root, scope) {
  const motion = createMotionController(root, scope);
  const track = root.querySelector("[data-orbit]");
  const play = root.querySelector("[data-motion-play]");
  const pause = root.querySelector("[data-motion-pause]");
  let paused = false;
  let running = false;
  let generation = 0;
  scope.own(() => {
    generation++;
    running = false;
  });
  scope.on(play, "click", async () => {
    const current = ++generation;
    motion.cancel();
    running = !motion.reduced();
    paused = false;
    pause.disabled = !running;
    pause.textContent = "일시 정지";
    announce(
      root,
      running ? "궤도 모션을 재생합니다." : "움직임 줄이기 설정으로 완성된 구성을 표시합니다.",
    );
    await motion.play(track, [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], {
      duration: 4800,
      easing: "linear",
    });
    if (current !== generation) return;
    running = false;
    pause.disabled = true;
    pause.textContent = "일시 정지";
    announce(
      root,
      motion.reduced()
        ? "움직임 줄이기 설정으로 완성된 구성을 표시합니다."
        : "궤도 모션이 종료되었습니다.",
    );
  });
  scope.on(pause, "click", () => {
    if (!running) return;
    paused = !paused;
    track.getAnimations().forEach((animation) => (paused ? animation.pause() : animation.play()));
    pause.textContent = paused ? "계속 재생" : "일시 정지";
    announce(root, paused ? "일시 정지되었습니다." : "다시 재생합니다.");
  });
}

export function successBurst(root, scope) {
  const motion = createMotionController(root, scope);
  const seal = root.querySelector("[data-seal]");
  const label = root.querySelector("[data-success-label]");
  const button = root.querySelector("[data-motion-play]");
  scope.on(button, "click", () => {
    motion.cancel();
    label.textContent = "모두 완료했어요.";
    button.textContent = "다시 축하하기";
    seal.classList.add("success-complete");
    motion.play(
      seal,
      [
        { transform: "scale(.65)" },
        { transform: "scale(1.12)", offset: 0.65 },
        { transform: "scale(1)" },
      ],
      { duration: 550 },
    );
    root.querySelectorAll("[data-particle]").forEach((particle, index) => {
      const angle = (index / 12) * Math.PI * 2;
      const x = Math.cos(angle) * (64 + (index % 3) * 10);
      const y = Math.sin(angle) * 62;
      motion.play(
        particle,
        [
          { transform: "translate(0, 0) rotate(0)", opacity: 0 },
          { opacity: 1, offset: 0.15 },
          {
            transform: `translate(${x}px, ${y}px) rotate(${index * 35}deg)`,
            opacity: 0,
          },
        ],
        { duration: 900 },
      );
    });
    announce(root, "작업이 완료되었습니다.");
  });
}

export function typewriter(root, scope) {
  const textEl = root.querySelector("[data-type-text]");
  const full = textEl.getAttribute("data-full") || "";
  let runId = 0;

  scope.on(root.querySelector("[data-type-play]"), "click", () => {
    runId += 1;
    const currentRun = runId;
    if (prefersReducedMotion()) {
      textEl.textContent = full;
      announce(root, "문장 표시가 완료되었습니다.");
      return;
    }
    textEl.textContent = "";
    let index = 0;
    const step = () => {
      if (currentRun !== runId) return;
      if (index >= full.length) {
        announce(root, "문장 입력이 완료되었습니다.");
        return;
      }
      const ch = full[index++];
      textEl.textContent += ch;
      const delay = /[.,!?]/.test(ch) ? 140 : ch === " " ? 55 : 40;
      scope.later(step, delay);
    };
    scope.later(step, 40);
  });

  scope.on(root.querySelector("[data-type-skip]"), "click", () => {
    runId += 1;
    textEl.textContent = full;
    announce(root, "전체 문장을 표시했습니다.");
  });
}

export function scrollSnap(root, scope) {
  const track = root.querySelector("[data-snap-track]");
  const cards = [...track.querySelectorAll("[data-snap-card]")];
  const dots = [...root.querySelectorAll("[data-snap-dot]")];
  let activeIndex = 0;

  const setActive = (index, shouldAnnounce = true) => {
    activeIndex = index;
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    if (shouldAnnounce) {
      announce(root, `${index + 1} / ${cards.length} 카드`);
    }
  };

  dots.forEach((dot, index) => {
    scope.on(dot, "click", () => {
      const card = cards[index];
      const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({
        left,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  });

  scope.on(track, "scroll", () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = index;
      }
    });
    if (closest !== activeIndex) {
      setActive(closest, true);
    }
  });
}

export function stickyShrink(root, scope) {
  const scroller = root.querySelector("[data-shrink-scroller]");
  const header = root.querySelector("[data-shrink-header]");
  let shrunk = false;

  observeScroll(scope, scroller, {
    progress(_ratio, scrollTop) {
      const next = scrollTop > 24;
      if (next === shrunk) return;
      shrunk = next;
      header.classList.toggle("is-shrunk", shrunk);
    },
  });
}

export function scaleIn(root, scope) {
  const scroller = root.querySelector("[data-scale-scroller]");
  const cards = [...scroller.querySelectorAll("[data-reveal]")];
  if (prefersReducedMotion()) {
    cards.forEach((card) => card.classList.add("is-in"));
    return;
  }
  observeScroll(scope, scroller, {
    reveal(target, isIntersecting) {
      if (isIntersecting) target.classList.add("is-in");
    },
  });
}

export function successCheck(root, scope) {
  const button = root.querySelector("[data-check-button]");
  const path = root.querySelector("[data-check-path]");
  let busy = false;

  scope.on(button, "click", () => {
    if (busy) return;
    busy = true;
    const reduced = prefersReducedMotion();
    button.setAttribute("aria-busy", "true");
    button.dataset.state = "loading";
    announce(root, "저장 중입니다.");

    scope.later(
      () => {
        button.removeAttribute("aria-busy");
        button.dataset.state = "done";
        if (!reduced) {
          path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
            duration: 360,
            easing: "ease-out",
            fill: "forwards",
          });
        }
        announce(root, "저장이 완료되었습니다.");

        scope.later(() => {
          delete button.dataset.state;
          busy = false;
          announce(root, "저장하기 준비됨");
        }, 1600);
      },
      reduced ? 120 : 700,
    );
  });
}
