/* منزلق المقارنة قبل وبعد */
(() => {
  const box = document.getElementById('compare');
  if (!box) return;
  const range = box.querySelector('.compare__range');
  const update = () => box.style.setProperty('--pos', range.value + '%');
  range.addEventListener('input', update);
  update();
})();
