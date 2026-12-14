// 網頁載入後才顯示篩選工具。即使停用程式，仍可瀏覽所有攤位。
const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const stalls = document.querySelectorAll('[data-category]');

function selectCategory(selected) {
  const category = selected.textContent.trim();
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button === selected);
  }
  for (const stall of stalls) {
    stall.hidden = category !== '全部' && stall.dataset.category !== category;
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => selectCategory(button));
}
filters.hidden = false;
