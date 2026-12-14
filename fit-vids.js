class FitVids extends HTMLElement {
  connectedCallback() {
    const videoSources = ['iframe[src*="youtube"]', 'iframe[src*="vimeo"]'];
    this.style.display = "block";

    this.querySelectorAll(videoSources.join(",")).forEach((video) => {
      // ↔️ Make it go big
      video.style.width = "100%";
      video.style.height = "auto";
      // 🔛 But not too big
      video.style.maxWidth = "100%";
      // 🪄✨ Sprinkle the magic
      const width = Number(video.getAttribute("width"));
      const height = Number(video.getAttribute("height"));
      if (Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0) {
        video.style.aspectRatio = `${width} / ${height}`;
      } else if (getComputedStyle(video).aspectRatio === "auto") {
        video.style.aspectRatio = "16 / 9";
      }
      // 🐾 Leave no trace
      video.removeAttribute("height");
      video.removeAttribute("width");
    });
  }
}

if("customElements" in window) {
	window.customElements.define("fit-vids", FitVids);
}

export { FitVids };
