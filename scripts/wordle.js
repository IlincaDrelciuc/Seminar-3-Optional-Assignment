window.onload = function () {
    const board = document.getElementById('board');
    const guessButton = document.getElementById('guessButton');
    const guessInput = document.getElementById('guessInput');

    // Create the board (6 rows x 5 columns)
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.classList.add('row');
        board.append(row);

        for (let j = 0; j < 5; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.setAttribute('data-row', i);
            cell.setAttribute('data-column', j);
            row.append(cell);
        }
    }

    const word = 'media';
    let tries = 0;
    let gameOver = false;

    guessButton.addEventListener('click', function () {
        if (gameOver) {
            alert("Game is already over");
            return;
        }

        const guess = guessInput.value.toLowerCase();

        if (guess.length !== 5) {
            alert("Please enter a 5-letter word");
            return;
        }

        for (let i = 0; i < 5; i++) {
            const currentCell = document.querySelector(`[data-row="${tries}"][data-column="${i}"]`);
            currentCell.textContent = guess[i];

            if (guess[i] === word[i]) {
                currentCell.classList.add('green');
            } else if (word.indexOf(guess[i]) >= 0) {
                currentCell.classList.add('yellow');
            } else {
                currentCell.classList.add('red');
            }
        }

        if (guess === word) {
            alert("You won!");
            gameOver = true;
            return;
        }

        tries++;
        if (tries >= 6) {
            alert(`You lost! The word was "${word}"`);
            gameOver = true;
        }

        guessInput.value = '';
        guessInput.focus();
    });
};
``