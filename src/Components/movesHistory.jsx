import { useState } from 'react'
import Styles from './Styles/boardStyle.module.css'
export default function Moveshistory(
        {currentMove, handleLoadPGN, handleNextMove, setCurrentMoveIndex,
        currentMoveIndex, handlePreviousMove, handleStartingMove, handleFinalMove}) 
    { 
    const [pgnGame, setPgnGame] = useState('empty')

    return (
        <section className={Styles.moveHistoryContainer}> 
            <div className={Styles.loadPgnArea}>
                <textarea 
                    value={pgnGame}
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
                <h2>Move History</h2>
                <div className={Styles.movesCtn}>
                {
                    currentMove.map((item, index) => { 
                        return (
                            <p  className= {currentMoveIndex === index+1? Styles.highMove:''}
                                onClick= {()=> {
                                    setCurrentMoveIndex(index +1)
                                }}
                                key={index}>{item}
                            </p>
                        )
                    })
                }    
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
