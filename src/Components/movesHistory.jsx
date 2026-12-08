import { useState } from 'react'
import Styles from './Styles/boardStyle.module.css'
export default function Moveshistory({currentMove, handleLoadPGN}) { 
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
                {
                    currentMove.map((item, index) => { 
                        return (
                            item.includes('#')
                            ?
                                <p key={index}>{item}</p>
                            :
                                <p key={index}>{item}</p>
                        )
                    })
                }
            </div>
        </section>
    )
}