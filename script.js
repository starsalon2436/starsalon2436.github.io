const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".work-item");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    tabs.forEach((button) => button.classList.remove("active"));
    tab.classList.add("active");

    items.forEach((item) => {
      const shouldShow = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !shouldShow);
    });
  });
});
