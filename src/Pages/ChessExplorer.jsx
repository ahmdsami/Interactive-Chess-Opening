import ChessBoard from '../Components/ChessBoard'
import { useLocation } from 'react-router-dom';
import Styles from './ChessExplorer.module.css';
 
export default function ChessExplorer() {
    const location = useLocation()
    const selectedOpening = location.state?.opening;
    
    return (
        <main className= {Styles.explorer} >
            {selectedOpening && (
                <section className= {Styles.openingInfo} >
                    <div>
                        <h1>{selectedOpening.name}</h1>
                        <span>ECO: {selectedOpening.eco}</span> 
                    </div>
                    <p>{selectedOpening.description}</p>
                </section>
            )}
            <ChessBoard chessOpeningPgn={selectedOpening?.pgn} />
        </main>
    )
}

