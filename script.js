const PLAYER_COUNT = 43;
const container = document.getElementById("boards");

// trộn mảng
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// mask chuẩn 9x9
function generateMask() {
  const base = [1,1,1,1,1,0,0,0,0];
  const mask = [];
  for (let i = 0; i < 9; i++) {
    mask.push(base.slice(i).concat(base.slice(0, i)));
  }
  shuffle(mask);
  return mask;
}

// số cho từng cột
function generateColumnNumbers() {
  const cols = [];
  for (let c = 0; c < 9; c++) {
    const start = c === 0 ? 1 : c * 10;
    const nums = [];
    for (let x = start; x < start + 10; x++) nums.push(x);
    shuffle(nums);
    cols.push(nums.slice(0, 5));
  }
  return cols;
}

// sinh 1 vé
function generateBoard() {
  const mask = generateMask();
  const colNums = generateColumnNumbers();
  const colIdx = Array(9).fill(0);
  const board = Array.from({ length: 9 }, () => Array(9).fill(null));

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (mask[r][c] === 1) {
        board[r][c] = colNums[c][colIdx[c]++];
      }
    }
  }
  return board;
}

// vẽ 1 vé
function drawSingleBoard(board, index) {
  const wrapper = document.createElement("div");
  wrapper.className = "board";

  const title = document.createElement("h3");
  title.textContent = `Người chơi ${index + 1}`;
  wrapper.appendChild(title);

  const table = document.createElement("table");

  board.forEach(row => {
    const tr = document.createElement("tr");
    row.forEach(cell => {
      const td = document.createElement("td");
      if (cell === null) {
        td.className = "empty";
      } else {
        td.textContent = cell;
        td.onclick = () => td.classList.toggle("marked");
      }
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });

  wrapper.appendChild(table);
  return wrapper;
}

// sinh tất cả
function resetAll() {
  container.innerHTML = "";
  for (let i = 0; i < PLAYER_COUNT; i++) {
    const board = generateBoard();
    container.appendChild(drawSingleBoard(board, i));
  }
}

resetAll();
