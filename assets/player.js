function initExamPortal(config) {
  const stepPlayer = document.getElementById("stepPlayer");
  const videoBox = document.getElementById("videoBox");
  const backBtn = document.getElementById("backBtn");
  let pushedPlayerHistory = false;

  function updateLangParam(lang, push) {
    const url = new URL(window.location.href);
    if (lang) url.searchParams.set("lang", lang);
    else url.searchParams.delete("lang");
    if (push) history.pushState({ lang }, "", url.toString());
    else history.replaceState({ lang }, "", url.toString());
  }

  function closePlayer(push = false) {
    videoBox.innerHTML = "";
    document.body.classList.remove("player-active");
    stepPlayer.classList.remove("active");
    if (push) updateLangParam(null, false);
  }

  function playLang(lang, { push = true, autoplay = true } = {}) {
    const entry = config.langs[lang];
    if (!entry) return;
    pushedPlayerHistory = push;

    const qs = new URLSearchParams({
      autoplay: autoplay ? "1" : "0",
      playsinline: "1",
      rel: "0",
      modestbranding: "1",
      fs: "1",
      hl: entry.hl
    });

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${entry.ytId}?${qs.toString()}`;
    iframe.title = config.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";

    videoBox.innerHTML = "";
    videoBox.appendChild(iframe);

    document.body.classList.add("player-active");
    stepPlayer.classList.add("active");
    updateLangParam(lang, push);
  }

  document.querySelectorAll(".lang-choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playLang(btn.dataset.lang, { push: true, autoplay: true });
    });
  });

  backBtn.addEventListener("click", () => {
    if (pushedPlayerHistory) {
      pushedPlayerHistory = false;
      history.back();
    } else {
      closePlayer(true);
    }
  });

  window.addEventListener("popstate", () => {
    const lang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (lang && config.langs[lang]) {
      playLang(lang, { push: false, autoplay: false });
    } else {
      closePlayer(false);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stepPlayer.classList.contains("active")) {
      backBtn.click();
    }
  });

  const initLang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
  if (initLang && config.langs[initLang]) {
    playLang(initLang, { push: false, autoplay: false });
  }
}
