const grid = document.getElementById("sudoku-grid");

// Generate the 9x9 Sudoku grid
for (let i = 0; i < 81; i++) {
  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 1;
  grid.appendChild(input);
}

const solveBtn = document.getElementById("solve-btn");
const clearBtn = document.getElementById("clear-btn");

// Convert UI inputs to 2D array
function getBoard() {
  const cells = document.querySelectorAll("#sudoku-grid input");
  const board = [];
  for (let r = 0; r < 9; r++) {
    const row = [];
    for (let c = 0; c < 9; c++) {
      const value = cells[r * 9 + c].value;
      row.push(value ? parseInt(value) : 0);
    }
    board.push(row);
  }
  return board;
}

// Update UI from 2D array
function setBoard(board) {
  const cells = document.querySelectorAll("#sudoku-grid input");
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      cells[r * 9 + c].value = board[r][c] === 0 ? "" : board[r][c];
    }
  }
}

// Check if placing num is valid
function isValid(board, row, col, num) {
  // Row & column check
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
  }

  // 3x3 subgrid check
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }

  return true;
}

// Backtracking solver
function solveSudoku(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0; // backtrack
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Button actions
solveBtn.addEventListener("click", () => {
  const board = getBoard();

  if (solveSudoku(board)) {
    setBoard(board);
    alert("Sudoku Solved ✅");
  } else {
    alert("No solution exists ❌");
  }
});

clearBtn.addEventListener("click", () => {
  document.querySelectorAll("#sudoku-grid input").forEach(cell => cell.value = "");
});
