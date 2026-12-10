# Wordle Solver

A Chrome/Edge extension that reads completed rows on NYT Wordle or accepts clues by hand. The dictionary and solver run locally.

## Install

1. Download or clone this repository and keep the files together.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Select **Load unpacked** and choose this folder.

## Use

Open [NYT Wordle](https://www.nytimes.com/games/wordle/index.html) or [Wordle Today Unlimited](https://wordle.today/unlimited). The small panel at the bottom right automatically reads completed rows and updates its recommendation. Use the header to collapse or reopen it. On other websites, click the extension icon to open the panel in manual mode. It stays open until you click its X; the minus button collapses it. If the panel cannot open, the toolbar popup shows an error and offers a retry and a manual solver in the extension popup. Browser settings pages do not allow extensions to inject panels. If NYT changes its page structure, use manual mode. After updating the extension, reload it on the extensions page and refresh the Wordle tab.

In **Read Wordle**, completed rows appear in the panel and update automatically. The reader supports NYT, Wordle Today Unlimited, and Wordle Unlimited-style shadow DOM; on other sites open the panel with the toolbar icon and select Read Wordle. In **Manual input**, type each five-letter guess and click the dot in each tile to cycle gray (not in word), yellow (wrong spot), and green (correct). Gray is the default. Backspace deletes the previous tile, and **Clear board** resets all tiles. Choose **Singular-only guesses** to avoid likely regular -s plurals; this spelling heuristic is imperfect and may exclude singular words or miss irregular plurals. The setting is saved locally.

## How it works

The solver simulates Wordle feedback, including repeated letters, against a list of common five-letter words as possible answers. It scores a bundled Wordle guess list by expected information gain, so a useful guess need not itself be a likely answer. The broader dictionary remains available for matching possible answers. If no common answer matches, it automatically searches the full dictionary for possible answers. When common matches remain, the panel reports how many additional full-dictionary matches exist; these are not ranked until the fallback is needed. On Wordle Today Unlimited, the panel reads the page answer and accepted-guess lists locally when available. Recommendations always preserve confirmed green positions. When scores tie, possible answers are preferred. This is a heuristic, not a globally optimal strategy.

`answers.txt` contains five-letter entries plus SAPPY from [google-10000-english](https://github.com/first20hours/google-10000-english), a frequency-ranked list, distributed under the [MIT license](https://github.com/first20hours/google-10000-english/blob/master/LICENSE.md). It is an approximation, not NYT's answer list: a Wordle answer may be missing. `words.txt` contains five-letter entries from [dwyl/english-words](https://github.com/dwyl/english-words), distributed under the [Unlicense](https://github.com/dwyl/english-words/blob/master/LICENSE). `accepted-guesses.txt` comes from [tabatkins/wordle-list](https://github.com/tabatkins/wordle-list), distributed under the MIT license in `LICENSE-wordle-list.txt`. It is a historical Wordle guess list, not a guarantee that current NYT Wordle or other games will accept every suggestion. The rest of this project is under the Apache 2.0 license in `LICENSE`.