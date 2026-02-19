/* eslint-disable no-shadow */
/* eslint-disable no-use-before-define */
import './scss/style.scss';

// eslint-disable-next-line prefer-const
let gameFieldSize = 10;
// eslint-disable-next-line prefer-const, no-unused-vars
let minesCount = 10;

let gameFieldSizeClass = '';
let turnCounter = 0;
let isGameOver = false;

let cellsRowsArray = [];
let cellsArray = [];
let lastResults = [];
let lastGame = {};

const clickAudio = document.createElement('audio');
const winningAudio = document.createElement('audio');
const losingAudio = document.createElement('audio');

clickAudio.src = './assets/click.mp3';
winningAudio.src = './assets/success.mp3';
losingAudio.src = './assets/explosion.mp3';

function openEmptyCells(cell) {
  const rowIndex = +cell.dataset.rowIndex;
  const cellIndex = +cell.dataset.cellIndex;

  const neigbhourCells = [];
  if (rowIndex > 0 && cellIndex > 0) {
    neigbhourCells.push(cellsRowsArray[rowIndex - 1][cellIndex - 1]);
  }

  if (rowIndex > 0) {
    neigbhourCells.push(cellsRowsArray[rowIndex - 1][cellIndex]);
  }

  if (rowIndex > 0 && cellIndex < gameFieldSize - 1) {
    neigbhourCells.push(cellsRowsArray[rowIndex - 1][cellIndex + 1]);
  }

  if (cellIndex > 0) {
    neigbhourCells.push(cellsRowsArray[rowIndex][cellIndex - 1]);
  }

  if (cellIndex < gameFieldSize - 1) {
    neigbhourCells.push(cellsRowsArray[rowIndex][cellIndex + 1]);
  }

  if (rowIndex < gameFieldSize - 1 && cellIndex > 0) {
    neigbhourCells.push(cellsRowsArray[rowIndex + 1][cellIndex - 1]);
  }

  if (rowIndex < gameFieldSize - 1) {
    neigbhourCells.push(cellsRowsArray[rowIndex + 1][cellIndex]);
  }

  if (rowIndex < gameFieldSize - 1 && cellIndex < gameFieldSize - 1) {
    neigbhourCells.push(cellsRowsArray[rowIndex + 1][cellIndex + 1]);
  }

  neigbhourCells.forEach((neigbhourCell) => {
    if (neigbhourCell) {
      if (neigbhourCell.classList.contains('cell_closed')) {
        if (!neigbhourCell.classList.contains('cell_mine')) {
          neigbhourCell.classList.remove('cell_closed');
          neigbhourCell.classList.add('cell_opened');
          neigbhourCell.classList.remove('cell_marked');
        }

        if (neigbhourCell.classList.contains('cell_empty')) {
          openEmptyCells(neigbhourCell);
        }
      }
    }
    unmarkedMines.textContent =
      minesCount -
      cellsArray.filter((cell) => cell.classList.contains('cell_marked'))
        .length;
  });
}

function setNumberOfNeighboursMines() {
  for (let i = 0; i < cellsRowsArray.length; i++) {
    for (let j = 0; j < cellsRowsArray[i].length; j++) {
      let neighbourMinesCount = 0;

      if (!cellsRowsArray[i][j].classList.contains('cell_mine')) {
        if (i > 0 && j > 0) {
          if (cellsRowsArray[i - 1][j - 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (i > 0) {
          if (cellsRowsArray[i - 1][j].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (i > 0 && j < cellsRowsArray[i].length - 1) {
          if (cellsRowsArray[i - 1][j + 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (j > 0) {
          if (cellsRowsArray[i][j - 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (j < cellsRowsArray[i].length - 1) {
          if (cellsRowsArray[i][j + 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (i < cellsRowsArray.length - 1 && j > 0) {
          if (cellsRowsArray[i + 1][j - 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (i < cellsRowsArray.length - 1) {
          if (cellsRowsArray[i + 1][j].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (i < cellsRowsArray.length - 1 && j < cellsRowsArray[i].length - 1) {
          if (cellsRowsArray[i + 1][j + 1].classList.contains('cell_mine')) {
            neighbourMinesCount += 1;
          }
        }

        if (neighbourMinesCount > 0) {
          const element = cellsRowsArray[i][j];
          element.dataset.minesAround = neighbourMinesCount;
          element.classList.add(`cell_mines-around-${neighbourMinesCount}`);
          element.textContent = neighbourMinesCount;
        } else {
          cellsRowsArray[i][j].classList.add('cell_empty');
        }
      }
    }
  }
}

function appointClassesToCells() {
  let minesToPlace = minesCount;

  while (minesToPlace > 0) {
    const randomRow = Math.floor(Math.random() * cellsRowsArray.length);
    const randomCell = Math.floor(Math.random() * cellsRowsArray.length);
    const randomCellElement = cellsRowsArray[randomRow][randomCell];
    if (
      randomCellElement.classList.contains('cell_closed') &&
      !randomCellElement.classList.contains('cell_mine')
    ) {
      randomCellElement.classList.add('cell_mine');
      minesToPlace -= 1;
    }
  }

  setNumberOfNeighboursMines();
}

function renderStartField(load = false) {
  stopTimer();
  if (load) {
    gameFieldSize = lastGame.gameFieldSize;
    document.querySelector(`.radio-${gameFieldSize}`).checked = true;
    minesCount = lastGame.minesCount;
    flagsSetNumber.textContent = lastGame.flagsSetNumber;
    unmarkedMines.textContent = minesCount - lastGame.flagsSetNumber;
    turns.textContent = lastGame.turns;
    seconds = lastGame.seconds;
    minutes = lastGame.minutes;
    gameSettingsMines.value = minesCount;

    turnCounter = lastGame.turnCounter;
    turns.textContent = turnCounter;
    timer.textContent = `${minutes < 10 ? `0${minutes}` : minutes}:${
      seconds < 10 ? `0${seconds}` : seconds
    }`;

    if (gameFieldSizeClass) gameField.classList.remove(gameFieldSizeClass);

    gameFieldSizeClass = `game-field_${gameFieldSize}`;
    gameField.classList.add(gameFieldSizeClass);
    isGameOver = false;
    saveButton.disabled = false;
    gameField.innerHTML = '';
    cellsRowsArray = [];
    cellsArray = [];
    let rowArray = [];
    for (let i = 0; i < lastGame.cellsArrayData.length; i++) {
      const cell = document.createElement('div');

      lastGame.cellsArrayData[i][0].forEach((className) => {
        cell.classList.add(className);
      });

      cell.dataset.rowIndex = lastGame.cellsArrayData[i][1];
      cell.dataset.cellIndex = lastGame.cellsArrayData[i][2];

      if (lastGame.cellsArrayData[i][3]) {
        cell.dataset.minesAround = lastGame.cellsArrayData[i][3];
      }

      cellsArray.push(cell);
      rowArray.push(cell);
      if (rowArray.length === gameFieldSize) {
        cellsRowsArray.push(rowArray);
        rowArray = [];
      }

      cell.textContent = cell.dataset.minesAround;
      gameField.append(cell);
    }
    startTimer();
  } else {
    unmarkedMines.textContent = minesCount;
    flagsSetNumber.textContent = 0;
    turns.textContent = 0;
    seconds = 0;
    minutes = 0;
    turnCounter = 0;
    cellsRowsArray = [];
    cellsArray = [];
    timer.textContent = `${minutes < 10 ? `0${minutes}` : minutes}:${
      seconds < 10 ? `0${seconds}` : seconds
    }`;
    isGameOver = false;
    gameField.innerHTML = '';
    if (gameFieldSizeClass) gameField.classList.remove(gameFieldSizeClass);
    gameFieldSizeClass = `game-field_${gameFieldSize}`;
    gameField.classList.add(gameFieldSizeClass);

    let rowArray = [];
    for (let i = 0; i < gameFieldSize ** 2; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell_closed');
      cell.classList.add('cell');
      cell.dataset.rowIndex = cellsRowsArray.length;
      cell.dataset.cellIndex = rowArray.length;
      gameField.appendChild(cell);
      rowArray.push(cell);
      cellsArray.push(cell);

      if (rowArray.length === gameFieldSize) {
        cellsRowsArray.push(rowArray);
        rowArray = [];
      }
    }
  }
}

function startTimer() {
  saveButton.disabled = false;
  timerInterval = setInterval(() => {
    seconds += 1;
    if (seconds === 60) {
      seconds = 0;
      minutes += 1;
    }
    timer.textContent = `${minutes < 10 ? `0${minutes}` : minutes}:${
      seconds < 10 ? `0${seconds}` : seconds
    }`;
  }, 1000);
}

function stopTimer() {
  saveButton.disabled = true;
  clearInterval(timerInterval);
}

function renewResultsTable() {
  tableBody.innerHTML = '';
  lastResults.forEach((result, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${result.fieldSize}</td>
      <td>${result.numberOfMines}</td>
      <td>${result.time}</td>
      <td>${result.numberOfMoves}</td>
    `;
    tableBody.appendChild(row);
  });
}

function setVolume() {
  if (document.body.classList.contains('body_sound-off')) {
    clickAudio.volume = 0;
    winningAudio.volume = 0;
    losingAudio.volume = 0;
  } else {
    clickAudio.volume = 0.3;
    winningAudio.volume = 0.3;
    losingAudio.volume = 0.1;
  }
}

const controlsWrapper = document.createElement('div');
controlsWrapper.classList.add('controls-wrapper');
document.body.appendChild(controlsWrapper);

const startButton = document.createElement('button');
startButton.classList.add('start-button');
startButton.textContent = 'Restart';
startButton.title = 'Начать новую игру';
controlsWrapper.appendChild(startButton);

const saveButton = document.createElement('button');
saveButton.classList.add('save-button');
saveButton.textContent = 'Save';
saveButton.title = 'Cохранить игру в хранилище';
controlsWrapper.appendChild(saveButton);

const loadGameButton = document.createElement('button');
loadGameButton.classList.add('load-game-button');
loadGameButton.disabled = true;
loadGameButton.textContent = 'Load';
loadGameButton.title = 'Загрузить игру из хранилища';
controlsWrapper.appendChild(loadGameButton);

const resultsButton = document.createElement('button');
resultsButton.classList.add('results-button');
resultsButton.textContent = 'Results';
resultsButton.title = 'Посмотреть последние результаты';
controlsWrapper.appendChild(resultsButton);

const volumeSwitchButton = document.createElement('button');
volumeSwitchButton.classList.add('volume-switch');
volumeSwitchButton.title = 'Включить/выключить звук';
controlsWrapper.appendChild(volumeSwitchButton);

const themeSwitchButton = document.createElement('button');
themeSwitchButton.classList.add('theme-switch');
themeSwitchButton.title = 'Включить/выключить темную тему';
controlsWrapper.appendChild(themeSwitchButton);

const resultsWrapper = document.createElement('div');
resultsWrapper.classList.add('results-wrapper');
resultsWrapper.title = 'Click to close';
document.body.appendChild(resultsWrapper);

const resultsTable = document.createElement('table');
resultsTable.classList.add('results-table');

const tableHead = document.createElement('thead');
const headerRow = document.createElement('tr');
const headers = [
  'Number',
  'Field Size',
  'Number of Mines',
  'Time',
  'Number of Moves',
];

headers.forEach((headerText) => {
  const headerCell = document.createElement('th');
  headerCell.textContent = headerText;
  headerRow.appendChild(headerCell);
});

tableHead.appendChild(headerRow);
resultsTable.appendChild(tableHead);

const tableBody = document.createElement('tbody');
resultsTable.appendChild(tableBody);
resultsWrapper.appendChild(resultsTable);

const infoWrapper = document.createElement('div');
infoWrapper.classList.add('info-wrapper');
infoWrapper.title = 'Click to close';
document.body.appendChild(infoWrapper);

const messageElement = document.createElement('div');
messageElement.classList.add('message');
document.body.appendChild(messageElement);

const gameSettings = document.createElement('div');
gameSettings.classList.add('game-settings');

const gameSettingsSize = document.createElement('div');
gameSettingsSize.classList.add('game-settings__size');
gameSettings.appendChild(gameSettingsSize);

const gameData = document.createElement('div');
gameData.classList.add('game-data');
document.body.appendChild(gameData);

const timerWrapper = document.createElement('div');
timerWrapper.classList.add('timer-wrapper');
timerWrapper.textContent = 'Timer: ';
gameData.appendChild(timerWrapper);

const timer = document.createElement('div');
timer.classList.add('timer');
timerWrapper.appendChild(timer);

const turnsWrapper = document.createElement('div');
turnsWrapper.classList.add('turns-wrapper');
turnsWrapper.textContent = 'Turns: ';
gameData.appendChild(turnsWrapper);

const turns = document.createElement('div');
turns.classList.add('turns');
turns.textContent = 0;
turnsWrapper.appendChild(turns);

const unmarkedMinesWrapper = document.createElement('div');
unmarkedMinesWrapper.classList.add('unmarked-mines-wrapper');
unmarkedMinesWrapper.textContent = 'Unmarked mines: ';
gameData.appendChild(unmarkedMinesWrapper);

const unmarkedMines = document.createElement('div');
unmarkedMines.classList.add('unmarked-mines');
unmarkedMines.textContent = minesCount;
unmarkedMinesWrapper.appendChild(unmarkedMines);

const flagsSetWrapper = document.createElement('div');
flagsSetWrapper.classList.add('flags-set-wrapper');
flagsSetWrapper.textContent = 'Flags set: ';
gameData.appendChild(flagsSetWrapper);

const flagsSetNumber = document.createElement('div');
flagsSetNumber.classList.add('flags-set-number');
flagsSetNumber.textContent = 0;
flagsSetWrapper.appendChild(flagsSetNumber);

const gameSettingsSizeTitle = document.createElement('div');
gameSettingsSizeTitle.classList.add('game-settings__title');
gameSettingsSizeTitle.textContent = 'Field size:';
gameSettingsSize.appendChild(gameSettingsSizeTitle);

const gameSettingsSizeButtons = document.createElement('div');
gameSettingsSizeButtons.classList.add('game-settings__buttons');
gameSettingsSize.appendChild(gameSettingsSizeButtons);

const difficulties = [
  ['easy', 10],
  ['medium', 15],
  ['hard', 25],
];

difficulties.forEach((param, index) => {
  const label = document.createElement('label');

  const radioInput = document.createElement('input');
  radioInput.classList.add(`radio-${param[1]}`);
  radioInput.type = 'radio';
  radioInput.name = 'fieldSize';
  radioInput.value = +param[1];

  const labelText = document.createTextNode(`(${param[1]}x${param[1]})`);

  radioInput.addEventListener('change', () => {
    gameFieldSize = +radioInput.value;
    renderStartField();
  });

  label.appendChild(radioInput);
  label.appendChild(labelText);

  if (index === 0) {
    radioInput.checked = true;
  }

  gameSettingsSizeButtons.appendChild(label);
});

function checkWin() {
  const closedCellsArray = cellsArray.filter((cell) =>
    cell.classList.contains('cell_closed'),
  );

  if (closedCellsArray.length == minesCount && !isGameOver) {
    isGameOver = true;
    stopTimer();
    winningAudio.play();
    showMessage(`You won!
    Your results:
    field size: ${gameFieldSize}x${gameFieldSize}
    number of mines: ${minesCount}
    time: ${timer.textContent}
    number of moves: ${turnCounter}
    Your can check your results in the results table`);

    const result = {
      fieldSize: `${gameFieldSize}x${gameFieldSize}`,
      numberOfMines: minesCount,
      time: timer.textContent,
      numberOfMoves: turnCounter,
    };
    if (lastResults.length === 10) lastResults.shift();
    lastResults.push(result);
    renewResultsTable();
  }
}

function revealMines() {
  cellsArray.forEach((cell) => {
    if (cell.classList.contains('cell_mine')) {
      cell.classList.remove('cell_closed');
      cell.classList.add('cell_opened');
    }
  });
}

function showMessage(text) {
  messageElement.innerText = text;
  document.body.classList.add('body_message');
}

const gameSettingsMinesTitle = document.createElement('div');
gameSettingsMinesTitle.classList.add('game-settings__title');
gameSettingsMinesTitle.textContent = 'Mines:';
gameSettings.appendChild(gameSettingsMinesTitle);
const gameSettingsMines = document.createElement('input');
gameSettingsMines.setAttribute('type', 'number');
gameSettingsMines.setAttribute('min', '10');
gameSettingsMines.setAttribute('max', '99');
gameSettingsMines.setAttribute('value', '10');
gameSettingsMines.classList.add('game-settings__mines');
gameSettingsMinesTitle.appendChild(gameSettingsMines);

const gameField = document.createElement('div');
gameField.classList.add('game-field');
document.body.appendChild(gameField);
document.body.appendChild(gameSettings);

let timerInterval;
let seconds = 0;
let minutes = 0;

timer.textContent = `${minutes < 10 ? `0${minutes}` : minutes}:${
  seconds < 10 ? `0${seconds}` : seconds
}`;

window.onload = () => {
  if (localStorage.getItem('lastResults')) {
    lastResults = JSON.parse(localStorage.getItem('lastResults'));
    renewResultsTable();
  }

  if (localStorage.getItem('lastGame')) {
    loadGameButton.disabled = false;
    lastGame = JSON.parse(localStorage.getItem('lastGame'));
  }

  if (localStorage.getItem('theme-light')) {
    document.body.classList.add('body_light');
  }

  if (localStorage.getItem('sound-off')) {
    document.body.classList.add('body_sound-off');
  }
};

window.onbeforeunload = () => {
  localStorage.setItem('lastResults', JSON.stringify(lastResults));

  if (document.body.classList.contains('body_light')) {
    localStorage.setItem('theme-light', 'true');
  } else {
    localStorage.removeItem('theme-light');
  }

  if (document.body.classList.contains('body_sound-off')) {
    localStorage.setItem('sound-off', 'true');
  } else {
    localStorage.removeItem('sound-off');
  }
};

startButton.addEventListener('click', () => {
  renderStartField();
});

loadGameButton.addEventListener('click', () => {
  renderStartField(true);
});

resultsButton.addEventListener('click', () => {
  document.body.classList.add('results-opened');
});

resultsWrapper.addEventListener('click', () => {
  document.body.classList.remove('results-opened');
});

gameSettingsMines.addEventListener('change', (event) => {
  if (event.target.value > 99) {
    // eslint-disable-next-line no-param-reassign
    event.target.value = 99;
  } else if (event.target.value < 10) {
    // eslint-disable-next-line no-param-reassign
    event.target.value = 10;
  }
  minesCount = event.target.value;
  unmarkedMines.textContent = minesCount;
  renderStartField();
});

gameField.addEventListener('click', (event) => {
  if (isGameOver) return;

  if (event.target.classList.contains('cell')) {
    clickAudio.play();
  }

  if (
    event.target.classList.contains('cell_closed') &&
    !event.target.classList.contains('cell_marked')
  ) {
    const cell = event.target;
    if (turnCounter === 0) {
      startTimer();
      cell.classList.remove('cell_closed');
      cell.classList.add('cell_opened');
      appointClassesToCells(cell);

      if (cell.classList.contains('cell_empty')) {
        openEmptyCells(cell);
      }
    }

    if (
      cell.classList.contains('cell_closed') &&
      cell.classList.contains('cell_empty')
    ) {
      openEmptyCells(cell);
    }

    if (cell.classList.contains('cell_mine')) {
      isGameOver = true;
      losingAudio.play();
      revealMines();
      stopTimer();
      cell.classList.add('cell_exploded');
      showMessage('You lose!');
    }
    cell.classList.remove('cell_closed');
    cell.classList.add('cell_opened');
    turnCounter += 1;
    turns.textContent = turnCounter;
    checkWin();
    flagsSetNumber.textContent = minesCount - +unmarkedMines.textContent;
  }
});

gameField.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  if (isGameOver) return;

  if (event.target.classList.contains('cell_closed')) {
    if (event.target.classList.contains('cell_marked')) {
      unmarkedMines.textContent = +unmarkedMines.textContent + 1;
    } else {
      unmarkedMines.textContent = +unmarkedMines.textContent - 1;
    }
    flagsSetNumber.textContent = minesCount - +unmarkedMines.textContent;
    event.target.classList.toggle('cell_marked');
    clickAudio.play();
  }
});

volumeSwitchButton.addEventListener('click', () => {
  document.body.classList.toggle('body_sound-off');
  clickAudio.play();
  setVolume();
});

themeSwitchButton.addEventListener('click', () => {
  document.body.classList.toggle('body_light');
  clickAudio.play();
});

messageElement.addEventListener('click', () => {
  document.body.classList.remove('body_message');
  document.body.classList.add('body_message-closing');
  setTimeout(() => {
    document.body.classList.remove('body_message-closing');
  }, 1000);
});

saveButton.addEventListener('click', () => {
  const savedGame = {
    gameFieldSize,
    seconds,
    minutes,
    minesCount,
    turnCounter,
    flagsSetNumber: flagsSetNumber.textContent,
    cellsArrayData: cellsArray.map((cell) => [
      Array.from(cell.classList),
      cell.dataset.rowIndex,
      cell.dataset.cellIndex,
      cell.dataset.minesAround,
    ]),
  };

  localStorage.setItem('lastGame', JSON.stringify(savedGame));
  lastGame = JSON.parse(localStorage.getItem('lastGame'));
  loadGameButton.disabled = false;
});

setVolume();

renderStartField();
