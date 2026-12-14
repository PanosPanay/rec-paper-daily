const filters = document.querySelector(".filters");
if (filters) {
  const query = document.querySelector("#query");
  const topic = document.querySelector("#topic");
  const featured = document.querySelector("#featured");
  const results = document.querySelector("#results");
  const records = Array.from(document.querySelectorAll("[data-record]"));
  const params = new URLSearchParams(location.search);
  const requested = params.get("topic");
  if (requested === "coarse_reranking") topic.add(new Option("粗排／重排（旧分类）", requested));
  if (Array.from(topic.options).some(option => option.value === requested)) topic.value = requested;
  query.value = params.get("q") || "";
  featured.checked = params.get("featured") === "1";
  const searchable = records.map(node => node.querySelector(".work-head").textContent.toLowerCase()
    + " " + node.querySelector(".original").textContent.toLowerCase());
  function filterRecords() {
    const term = query.value.trim().toLowerCase();
    let count = 0;
    records.forEach((node, index) => {
      node.hidden = !searchable[index].includes(term)
        || (topic.value !== "" && !node.dataset.topics.split("|").includes(topic.value))
        || (featured.checked && node.dataset.featured !== "true");
      if (!node.hidden) count++;
    });
    results.textContent = count ? count + " 条" : "没有符合条件的条目";
  }
  filters.hidden = false;
  filters.addEventListener("input", filterRecords);
  filterRecords();
}
function revealTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.matches(".work")) {
    if (target.hidden && filters) {
      filters.querySelector("#query").value = "";
      filters.querySelector("#topic").value = "";
      filters.querySelector("#featured").checked = false;
      filters.dispatchEvent(new Event("input"));
    }
    target.scrollIntoView({ block: "start" });
  }
}
addEventListener("hashchange", revealTarget);
if (location.hash) revealTarget();
