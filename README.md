# Wordle Solver

A Chrome/Edge extension that reads completed rows on NYT Wordle or accepts clues by hand. The dictionary and solver run locally.

## Install

1. Download or clone this repository and keep the files together.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Select **Load unpacked** and choose this folder.

## Use

Open [NYT Wordle](https://www.nytimes.com/games/wordle/index.html), submit a guess, open the extension and select **Read board**, then **Find my best guess**. Reading uses the active NYT Wordle tab and completed rows. If NYT changes its page structure, use manual mode.

In **Manual input**, type each five-letter guess and click the dot in each tile to cycle gray (not in word), yellow (wrong spot), and green (correct). Gray is the default. Enter completed rows, then find a guess. Clear resets the board; clues are saved locally between popup openings.

## How it works

The solver simulates Wordle feedback, including repeated letters, against the bundled five-letter dictionary. It ranks remaining candidate words by expected information gain. For speed, when more than 600 candidates remain it evaluates a deterministic sample of candidate guesses against all remaining answers. This is a heuristic, not a globally optimal strategy. The broad English dictionary is not NYT's answer or accepted-guess list; it includes uncommon words and may omit an answer or suggest a word NYT rejects.

`words.txt` contains the five-letter lowercase entries from [dwyl/english-words](https://github.com/dwyl/english-words) (`words_alpha.txt`), distributed under the [Unlicense](https://github.com/dwyl/english-words/blob/master/LICENSE). The rest of this project is under the Apache 2.0 license in `LICENSE`.
