
import { useState } from 'react'
import Styles from './Styles/boardStyle.module.css'

export default function Moveshistory({
    currentMove,
    handleLoadPGN,
    handleNextMove,
    setCurrentMoveIndex,
    currentMoveIndex,
    handlePreviousMove,
    handleStartingMove,
    handleFinalMove
}) {
    const [pgnGame, setPgnGame] = useState('')
    const [isImportOpen, setIsImportOpen] = useState(false)

    return (
        <section className={Styles.moveHistoryContainer}>

            <button
                className={Styles.importToggle}
                onClick={() => setIsImportOpen(prev => !prev)}
                aria-expanded={isImportOpen}
            >
                {isImportOpen ? 'Close PGN Import' : 'Import PGN'}
            </button>

            {isImportOpen && (
                <div className={Styles.loadPgnArea}>
                    <textarea
                        value={pgnGame}
                        onChange={(event) => setPgnGame(event.target.value)}
                        name="LoadPgn"
                        id="loadpgn"
                        placeholder="Paste your PGN here..."
                    />

                    <button
                        onClick={() => {
                            handleLoadPGN(pgnGame)
                            setIsImportOpen(false)
                        }}
                    >
                        LOAD PGN
                    </button>
                </div>
            )}

            <div className={Styles.moveHistory}>
                 <div className={Styles.moveHistoryHeader}>
                    <h3>Move History</h3>
                    <span>GAME NOTATION</span>
                </div>
                <div className={Styles.movesCtn}>
                    {Array.from(
                        { length: Math.ceil(currentMove.length / 2) },
                        (_, moveIndex) => {

                            const whiteMoveIndex = moveIndex * 2
                            const blackMoveIndex = whiteMoveIndex + 1

                            return (
                                <div key={moveIndex} className={Styles.movePair}>
                                    <span>{moveIndex + 1}.</span>

                                    <p
                                        className={
                                            currentMoveIndex === whiteMoveIndex + 1
                                                ? Styles.highMove
                                                : ''
                                        }
                                        onClick={() =>
                                            setCurrentMoveIndex(whiteMoveIndex + 1)
                                        }
                                    >
                                        {currentMove[whiteMoveIndex]}
                                    </p>

                                    <p
                                        className={
                                            currentMoveIndex === blackMoveIndex + 1
                                                ? Styles.highMove
                                                : ''
                                        }
                                        onClick={() =>
                                            setCurrentMoveIndex(blackMoveIndex + 1)
                                        }
                                    >
                                        {currentMove[blackMoveIndex] || ''}
                                    </p>
                                </div>
                            )
                        }
                    )}
                </div>
            </div>

            <div className={Styles.controls}>
                <button onClick={handleStartingMove} aria-label="Go to first move" title="First move">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 5v14M19 6l-9 6 9 6V6Z" />
                    </svg>
                </button>

                <button onClick={handlePreviousMove} aria-label="Previous move" title="Previous move">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <button onClick={handleNextMove} aria-label="Next move" title="Next move">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>

                <button onClick={handleFinalMove} aria-label="Go to last move" title="Last move">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18 5v14M5 6l9 6-9 6V6Z" />
                    </svg>
                </button>
            </div>

        </section>
    )
}
