(function () {
  const board = document.querySelector(".board");
  const total = document.getElementById("total");
  const result = document.getElementById("result");
  const sample = document.getElementById("position-sample");
  const sampleInput = sample?.querySelector(".word-input");

  if (!board || !total || !result || !sample || !sampleInput) return;

  let startX = 0;
  let startY = 0;
  let isDragging = false;
  let left = parseFloat(sample.style.left) || 0;
  let top = parseFloat(sample.style.top) || 0;
  let width = parseFloat(sampleInput.style.width) || 55;

  function showResult() {
    const answer = sampleInput.value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

    total.textContent =
      `answer: "${answer}", ` +
      `left: "${left.toFixed(1)}%", ` +
      `top: "${top.toFixed(1)}%", ` +
      `width: "${width.toFixed(0)}px"`;
  }

  function updateSample(currentX) {
    const boardRect = board.getBoundingClientRect();
    const centerX = (startX + currentX) / 2;
    const draggedWidth = Math.abs(currentX - startX);

    left = ((centerX - boardRect.left) / boardRect.width) * 100;
    top = ((startY - boardRect.top) / boardRect.height) * 100;

    // Khi chỉ click, giữ lại chiều rộng hiện tại để input vẫn sử dụng được.
    if (draggedWidth >= 1) {
      width = draggedWidth;
    }

    sample.style.left = `${left}%`;
    sample.style.top = `${top}%`;
    sampleInput.style.width = `${width}px`;
    showResult();
  }

  board.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest(".word-wrap")) return;

    isDragging = true;
    startX = event.clientX;
    startY = event.clientY;
    board.setPointerCapture(event.pointerId);
    updateSample(startX);
  });

  board.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    updateSample(event.clientX);
  });

  board.addEventListener("pointerup", (event) => {
    if (!isDragging) return;

    updateSample(event.clientX);
    isDragging = false;
    board.releasePointerCapture(event.pointerId);
    sampleInput.focus();
  });

  board.addEventListener("pointercancel", () => {
    isDragging = false;
  });

  sampleInput.addEventListener("input", showResult);
  sampleInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    const item = document.createElement("span");
    item.textContent = `{ ${total.textContent} },`;
    result.appendChild(item);

    sampleInput.value = "";
    showResult();
    sampleInput.focus();
  });

  showResult();
})();
