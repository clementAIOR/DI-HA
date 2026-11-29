Week 5 / Day 3 / Exercise XP — TIC-TAC-TOE
===========================================

SUBMISSION FILES
- index.html : game page (3x3 board of clickable divs with IDs)
- style.css  : responsive styling
- script.js  : working game logic, commented explanations and AI

HOW TO RUN
Open index.html in Chrome. All files must be in the same folder.
No server, frameworks, external images, npm or other dependencies required.

HOW TO PLAY
1. Choose X or O. X always goes first; if you choose O, the computer begins.
2. Choose Easy or Hard difficulty.
3. Click an empty square (or focus it and press Enter/Space).
4. The status updates after each turn and announces wins and draws.
5. Use Restart game to begin a new game with your selected settings.

ASSIGNMENT CHECKLIST
[x] Nine clickable DOM divs with IDs (cell-0 ... cell-8)
[x] 3x3 grid, X/O selection, restart
[x] Easy AI: random valid move
[x] Hard AI: minimax with blocking, winning, and tie strategies
[x] All eight win combinations in winCombos
[x] reduce() used for win detection and evaluation
[x] Array destructuring [a, b, c]
[x] Arrow functions and DOM event listeners
[x] Explanations of strategy and coding choices

CODE NOTES
- winCombos holds every possible three-in-a-row combination.
- findWinningLine uses reduce() and destructuring to find a winner.
- Hard AI simulates moves via recursion then undoes them.
- Easy AI picks a random available square with Math.random().
- clearTimeout prevents pending AI moves from firing after restart.
- textContent avoids inserting HTML into the document.

IMPORTANT FOR SUBMISSION
An old GitHub URL containing a fixed commit SHA remains pinned to old
RoboFriends content. Submit the new branch URL or the main-branch URL
after merging the pull request.
