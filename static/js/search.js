function waitForElm(root, selector) {
  return new Promise(resolve => {
    const existing = root.querySelector(selector);
    if (existing) {
      return resolve(existing);
    }

    const observer = new MutationObserver(() => {
      const match = root.querySelector(selector);
      if (match) {
        resolve(match);
        observer.disconnect();
      }
    });

    observer.observe(root, { childList: true, subtree: true });
  });
}

const searchString = new URLSearchParams(window.location.search).get("q");
window.addEventListener("DOMContentLoaded", () => {
  const searchRoot = document.getElementById("search");
  const pagefind = new PagefindUI({ element: "#search" });
  if (searchString) {
    pagefind.triggerSearch(searchString);
  }
  waitForElm(searchRoot, ".pagefind-ui__search-input").then((elm) => {
    elm.focus();
  });
});
