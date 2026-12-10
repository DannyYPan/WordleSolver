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

The solver simulates Wordle feedback, including repeated letters, against a list of common five-letter words as possible answers. It scores the broader dictionary as potential guesses by expected information gain, so a useful guess need not itself be a likely answer. When scores tie, possible answers are preferred. This is a heuristic, not a globally optimal strategy.

`answers.txt` contains five-letter entries from [google-10000-english](https://github.com/first20hours/google-10000-english), a frequency-ranked list, distributed under the [MIT license](https://github.com/first20hours/google-10000-english/blob/master/LICENSE.md). It is an approximation, not NYT's answer list: a Wordle answer may be missing. `words.txt` contains five-letter entries from [dwyl/english-words](https://github.com/dwyl/english-words), distributed under the [Unlicense](https://github.com/dwyl/english-words/blob/master/LICENSE). The broad guess list is not NYT's accepted-guess list, so NYT may reject a suggestion. The rest of this project is under the Apache 2.0 license in `LICENSE`.