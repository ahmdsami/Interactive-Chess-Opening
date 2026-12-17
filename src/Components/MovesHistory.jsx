import { useState } from 'react'
import Styles from './Styles/boardStyle.module.css'
export default function Moveshistory(
        {currentMove, handleLoadPGN, handleNextMove, setCurrentMoveIndex,
        currentMoveIndex, handlePreviousMove, handleStartingMove, handleFinalMove}) 
    { 
    const [pgnGame, setPgnGame] = useState('') 
    return (
        <section className={Styles.moveHistoryContainer}> 
            <div className={Styles.loadPgnArea}>
                <textarea 
                    value={pgnGame}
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
                <button onClick={handleStartingMove}>First</button>
                <button onClick={handlePreviousMove}>Back</button>
                <button onClick={handleNextMove}>Next</button>
                <button onClick={handleFinalMove}>Last</button>
            </div>

        </section>
    )
}

                    onChange={(event) => 
                        setPgnGame(event.target.value)}
                    name="LoadPgn" 
                    id="loadpgn">
                </textarea>
                <button 
                    onClick= {() => { 
                        handleLoadPGN(pgnGame)
                    }}
                >
                    LOAD PGN
                </button>
            </div>
            <div className={Styles.moveHistory}>
                <div className={Styles.movesCtn}>
                    {Array.from(
                        { length: Math.ceil(currentMove.length / 2) },
                        (_, moveIndex) => {

                            const whiteMoveIndex = moveIndex * 2;
                            const blackMoveIndex = whiteMoveIndex + 1;

                            return (
                                <div key={moveIndex} className={Styles.movePair}>

                                    <span>{moveIndex + 1}.</span>

                                    {/* White move */}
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

                                    {/* Black move */}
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
                            );
                        }
                    )}
                </div>    
            </div>
            <div className={Styles.controls}>
                <button onClick={handleStartingMove}>First</button>
                <button onClick={handlePreviousMove}>back</button>
                <button onClick={handleNextMove}>next</button>
                <button onClick={handleFinalMove}>Last</button>
            </div>
        </section>
    )
}
