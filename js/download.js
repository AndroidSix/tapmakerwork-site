(() => {
  const cards = document.querySelectorAll("[data-plat]");
  const detected = document.getElementById("dl-detected");

  async function recommendPlatform() {
    const ua = navigator.userAgent;
    const platform = navigator.platform;
    if (/Android|iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
      detected.textContent = "当前为移动设备，请在 Mac 或 Windows 上安装桌面版。";
      return;
    }
    let architecture;
    try {
      architecture = (await navigator.userAgentData?.getHighEntropyValues(["architecture"]))?.architecture;
    } catch { /* Continue with platform-specific detection. */ }

    if (/Windows/i.test(ua) || /^Win/i.test(platform)) {
      return architecture !== "arm" ? ["windows-x64", "Windows"] : undefined;
    }
    if (!/Macintosh/i.test(ua) && !/^Mac/i.test(platform)) return;
    if (!architecture) {
      try {
        const gl = document.createElement("canvas").getContext("webgl");
        const info = gl?.getExtension("WEBGL_debug_renderer_info");
        const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
        if (/Apple M\d/i.test(renderer)) architecture = "arm";
        else if (/Intel|AMD|NVIDIA|GeForce|Radeon/i.test(renderer)) architecture = "x86";
      } catch { /* Leave the choice to the visitor if architecture is unknown. */ }
    }
    if (architecture === "arm") return ["mac-arm64", "macOS · Apple 芯片"];
    if (architecture === "x86") return ["mac-x64", "macOS · Intel 芯片"];
  }

  recommendPlatform().then((result) => {
    if (!result) return;
    const [key, label] = result;
    const card = document.querySelector(`[data-plat="${key}"]`);
    card.classList.add("is-recommended");
    card.querySelector(".btn").classList.replace("btn-secondary", "btn-primary");
    detected.textContent = `当前设备推荐：${label}。如果识别有误，请手动选择。`;
  });

  fetch("./data/release.json", { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error("No release snapshot");
      return response.json();
    })
    .then(({ tag, url, assets }) => {
      if (tag) document.getElementById("dl-version").textContent = `（${tag}）`;
      if (url) document.getElementById("dl-release-link").href = url;
      for (const card of cards) {
        const asset = assets?.[card.dataset.plat];
        if (!asset?.url) continue;
        const link = card.querySelector("a");
        link.href = asset.url;
        link.textContent = card.dataset.plat === "windows-x64" ? "下载 .exe" : "下载 .pkg";
        link.setAttribute("aria-label", `下载 ${asset.file}`);
      }
    })
    .catch(() => { /* Keep the fallback links to GitHub Releases. */ });
})();
