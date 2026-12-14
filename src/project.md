# Interactive Chess Opening Explorer & PGN Replayer

A React application for exploring famous chess openings and replaying
chess games move by move on an interactive chessboard.

## Project vision

The goal is to build more than a chessboard UI. The finished application
will let users:

-   Browse a library of famous chess openings.
-   Select an opening and explore its moves on the board.
-   Paste a PGN game and load it into the application.
-   Replay the game move by move using on-screen controls, clickable
    move history, and keyboard navigation.
-   Read opening descriptions and basic game information.

The project is being built with **React (JavaScript)**, **CSS**, and
**chess.js**.

## Technology responsibilities

  -----------------------------------------------------------------------
  Technology                          Responsibility
  ----------------------------------- -----------------------------------
  React                               Components, UI, state, and user
                                      interactions

  JavaScript                          Application logic and event
                                      handling

  chess.js                            Chess rules, legal moves, game
                                      state, move history, and PGN
                                      parsing

  CSS / CSS Modules                   Board styling, layout, and
                                      responsive design

  React Router (planned / to review)  Navigation between application
                                      pages
  -----------------------------------------------------------------------

**Architecture principle:** `chess.js` is the source of truth for chess
rules and game state. React displays the board and handles the interface
and user interactions.

## Progress so far

### 1. Project foundation and component structure

-   [x] Started building the application with reusable React components.
-   [x] Created the main chess-related components, including
    `ChessBoard`, `Square`, `ChessPiece`, and `MoveHistory`.
-   [x] Used props to pass data and callbacks between components.
-   [x] Organized styling with CSS Modules.

### 2. Interactive chessboard

-   [x] Rendered an 8×8 board using reusable square components.
-   [x] Rendered chess pieces on the board.
-   [x] Implemented piece selection.
-   [x] Displayed legal move destinations.
-   [x] Implemented piece movement and captures.
-   [x] Integrated `chess.js` to handle chess rules and legal moves.
-   [x] Used `useRef` to preserve the chess game instance across
    renders.
-   [x] Used React state to update the displayed board.

### 3. Move history

-   [x] Added a move history section.
-   [x] Displayed moves in Standard Algebraic Notation (SAN).
-   [x] Made individual moves clickable to navigate to their positions.
-   [ ] Fix the active-move highlight in the move history. This was
    intentionally postponed.

### 4. PGN import

-   [x] Added a PGN textarea inside `MoveHistory`.
-   [x] Added a Load PGN button.
-   [x] Loaded pasted PGN with `chess.js`.
-   [x] Updated the board and move history after loading a game.

### 5. Move-by-move navigation

-   [x] Added `currentMoveIndex` to track how many moves have been
    played.
-   [x] Implemented starting-position, previous-move, next-move, and
    final-position controls.
-   [x] Used an effect to reset the chess game and replay the required
    number of moves.
-   [x] Tested the navigation controls.

**Index convention:** `currentMoveIndex` represents the number of moves
played: - `0` = starting position. - `1` = position after the first
move. - `2` = position after the first two moves. -
`movesHistory.length` = final position.

### 6. Keyboard navigation

-   [x] Added a `keydown` listener inside `useEffect`.
-   [x] Right Arrow navigates to the next move.
-   [x] Left Arrow navigates to the previous move.
-   [x] Added effect dependencies so the listener uses current
    navigation values.
-   [x] Added cleanup with `window.removeEventListener` to prevent old
    listeners accumulating.

## Remaining roadmap

Work through these stages one feature at a time. The order can be
adjusted as the project develops.

### 7. Finish the replay experience --- next stage

-   [ ] Prevent arrow-key navigation while the user is typing in the PGN
    textarea or another text input.
-   [ ] Debug and fix the active-move highlight in the move history.
-   [ ] Improve move-history presentation, including move numbers and
    white/black move pairing.
-   [ ] Add automatic playback with Play/Pause controls.
-   [ ] Allow the playback speed to be adjusted, if useful.
-   [ ] Review replay behavior when a new PGN is loaded.

### 8. Build the Opening Library

-   [ ] Create an opening library view.
-   [ ] Add a starter collection of famous openings, such as:
    -   Sicilian Defense
    -   Queen's Gambit
    -   Italian Game
    -   French Defense
    -   Ruy Lopez
-   [ ] Show an opening name and short description on each card.
-   [ ] Let users select an opening to load its moves into the Explorer.

### 9. Add opening information and game details

-   [ ] Display the selected opening's name and description.
-   [ ] Show available game information, such as player names and
    result.
-   [ ] Display whose turn it is.
-   [ ] Add basic educational notes about the opening or position.
-   [ ] Keep the scope to basic information and notes rather than
    building a full chess engine.

### 10. Complete application navigation

-   [ ] Review the existing page and navigation structure.
-   [ ] Connect the main views with React Router if needed.
-   [ ] Plan and complete the user journey between Home, Opening
    Library, and Explorer.
-   [ ] Add an About section if it fits the final application.

### 11. Visual polish and responsive design

-   [ ] Establish consistent colors, typography, spacing, and component
    styles.
-   [ ] Improve the board and sidebar layout.
-   [ ] Make the application work well on desktop, tablet, and mobile.
-   [ ] Add useful transitions and interaction feedback.
-   [ ] Improve loading, empty, and error states.
-   [ ] Handle invalid PGN input gracefully.

### 12. Final testing and deployment

-   [ ] Test piece selection, legal moves, and captures.
-   [ ] Test PGN loading, including invalid PGN input.
-   [ ] Test all replay controls and clickable move history.
-   [ ] Test keyboard navigation, including when text inputs are
    focused.
-   [ ] Test Play/Pause playback.
-   [ ] Test loading openings from the library.
-   [ ] Test navigation between pages.
-   [ ] Test responsive layouts and important edge cases.
-   [ ] Write a clear project README and setup instructions.
-   [ ] Prepare and deploy the finished application.

## Overall progress tracker

  Stage                                      Status
  ------------------------------------------ -------------------------------------------------
  1\. Project foundation and components      Complete
  2\. Interactive chessboard                 Complete
  3\. Move history                           Partially complete --- active highlight remains
  4\. PGN import                             Complete
  5\. Move-by-move navigation                Complete
  6\. Keyboard navigation                    Complete --- input-focus guard remains
  7\. Replay experience improvements         Next
  8\. Opening Library                        Planned
  9\. Opening information and game details   Planned
  10\. Application navigation                Review / planned
  11\. Visual polish and responsive design   Planned
  12\. Testing and deployment                Planned

## Learning goals

This project is also a practical way to develop and demonstrate:

-   React components, props, and state.
-   `useState`, `useRef`, and `useEffect`.
-   Communication between components.
-   JavaScript event handling and event-listener cleanup.
-   Rendering dynamic lists and interactive UI.
-   Integrating and using a JavaScript library.
-   Separating application UI from domain logic.
-   Building page navigation and responsive layouts.

## How we will work

Build the project incrementally. For each feature:

1.  Understand the goal and the problem it solves.
2.  Discuss the approach before writing code.
3.  Implement one small piece at a time.
4.  Test it in the browser.
5.  Update this checklist when the feature is confirmed working.

**Current stopping point:** Keyboard navigation is working. The next
task is to prevent arrow-key navigation while typing in the PGN
textarea, then return to the postponed active-move highlight issue.
