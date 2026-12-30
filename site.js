const notice = document.getElementById("notice");
async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href);
    notice.textContent = "링크를 복사했습니다.";
  } catch (_) {
    notice.textContent = "주소를 선택해 복사하세요. " + location.href;
  }
}
document.getElementById("copy")?.addEventListener("click", copyLink);
document.getElementById("share")?.addEventListener("click", async () => {
  if (!navigator.share) return copyLink();
  try { await navigator.share({title: document.title, url: location.href}); } catch (_) {}
});
document.getElementById("print")?.addEventListener("click", () => window.print());
