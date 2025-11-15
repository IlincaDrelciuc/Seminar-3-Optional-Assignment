window.onload = function () {
    const board = document.getElementById('board');
    const guessButton = document.getElementById('guessButton');
    const guessInput = document.getElementById('guessInput');
    const newGameButton = document.getElementById('newGameButton');
    const message = document.getElementById('message');

    const statsElements = {
        gamesPlayed: document.getElementById('gamesPlayed'),
        winPercentage: document.getElementById('winPercentage'),
        currentStreak: document.getElementById('currentStreak')
    };

    const words = ["table", "chair", "piano", "mouse", "house", "plant", "brain", "cloud", "beach", "fruit"];
    let targetWord = '';
    let tries = 0;
    let gameOver = false;

    let stats = { gamesPlayed: 0, wins: 0, currentStreak: 0 };

    function startGame() {
        targetWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
        tries = 0;
        gameOver = false;
        board.innerHTML = '';
        message.textContent = '';
        newGameButton.classList.add('hidden');

        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 5; j++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.row = i;
                cell.dataset.column = j;
                board.appendChild(cell);
            }
        }

        guessInput.value = '';
        guessInput.focus();
    }

    function updateStats(win) {
        stats.gamesPlayed++;
        if (win) {
            stats.wins++;
            stats.currentStreak++;
        } else {
            stats.currentStreak = 0;
        }
        statsElements.gamesPlayed.textContent = stats.gamesPlayed;
        statsElements.winPercentage.textContent = Math.round((stats.wins / stats.gamesPlayed) * 100);
        statsElements.currentStreak.textContent = stats.currentStreak;
    }

    function submitGuess() {
        if (gameOver) return;

        const guess = guessInput.value.toUpperCase();
        if (guess.length !== 5) {
            message.textContent = "Please enter a 5-letter word!";
            return;
        }
        message.textContent = '';

        const cells = document.querySelectorAll('.cell');
        let targetArr = targetWord.split('');
        let guessArr = guess.split('');
        let letterCount = {};

        targetArr.forEach(letter => {
            letterCount[letter] = (letterCount[letter] || 0) + 1;
        });

        // First pass: correct letters
        for (let i = 0; i < 5; i++) {
            const cell = cells[tries * 5 + i];
            cell.textContent = guessArr[i];
            if (guessArr[i] === targetArr[i]) {
                cell.classList.add('green');
                letterCount[guessArr[i]]--;
            }
        }

        // Second pass: present letters
        for (let i = 0; i < 5; i++) {
            const cell = cells[tries * 5 + i];
            if (cell.classList.contains('green')) continue;
            if (targetArr.includes(guessArr[i]) && letterCount[guessArr[i]] > 0) {
                cell.classList.add('yellow');
                letterCount[guessArr[i]]--;
            } else {
                cell.classList.add('red');
            }
        }

        tries++;
        if (guess === targetWord) {
            message.textContent = "You won!";
            gameOver = true;
            newGameButton.classList.remove('hidden');
            updateStats(true);
        } else if (tries >= 6) {
            message.textContent = `You lost! The word was: ${targetWord}`;
            gameOver = true;
            newGameButton.classList.remove('hidden');
            updateStats(false);
        }

        guessInput.value = '';
        guessInput.focus();
    }

    guessButton.addEventListener('click', submitGuess);
    guessInput.addEventListener('keydown', e => { if (e.key === 'Enter') submitGuess(); });
    newGameButton.addEventListener('click', startGame);

    startGame();
};
