import { useEffect, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import Square from './Square'
import Moveshistory  from './MovesHistory'
import Styles from './Styles/boardStyle.module.css'
import capture from '../assets/capture.mp3' 
import moveCheck from '../assets/move-check.mp3' 
import moveSelf from '../assets/move-self.mp3'
import promote from '../assets/notify.mp3' 

export default function ChessBoard({chessOpeningPgn}) {
    const gameRef = useRef(new Chess())
    const [board, setBoard] = useState(gameRef.current.board())    
    const rows = [0,1,2,3,4,5,6,7]
    const [selectedSquare, setSelectedSquare] = useState(null)
    const [legalMoves, setLegalMoves] = useState([]);
    const [movesHistory, setMovesHistory] = useState([]);
    const [currentMoveIndex, setCurrentMoveIndex] = useState(0);

    function playSound(soundFile) {
        const audio = new Audio(soundFile);
        audio.play().catch((err) => console.error('Audio playback failed:', err));
    }

    function toChessSquare(row, col) {
        const files = 'abcdefgh';
        return files[col] + (8 - row);
    }


    // voice move handle 
    function voiceMoveHandle(move) {
        if (gameRef.current.inCheck())
            playSound(moveCheck)
        else if (move.promotion)
            playSound(promote)
        else if (move.captured)
            playSound(capture)
        else
            playSound(moveSelf)
    }

    // We'll add the new logic here.
    function handleSquareClick(row, col) {
        const clickedPiece = board[row][col]
        if (selectedSquare) {
            // Check if the user clicked another piece of their own
            if(
                clickedPiece !== null &&
                clickedPiece.color === gameRef.current.turn()
            ) 
            {
                setSelectedSquare({ row: row, column: col });
                const squareName = toChessSquare(
                    row,
                    col
                )
                const moves = gameRef.current.moves({
                    square: squareName,
                    verbose:true
                })
                setLegalMoves(moves) 
                return;
            }

            
            // current clicked square 
            const from = toChessSquare(
                selectedSquare.row,
                selectedSquare.column
            )
            // next clicked square.
            const to = toChessSquare(row, col)
            
            try {
                const move = gameRef.current.move({
                    from:from,
                    to: to,
                    promotion:'q'
                })
                setMovesHistory(gameRef.current.history())
                setBoard(gameRef.current.board())
                setSelectedSquare(null);
                setLegalMoves([])
                /* check mate condition but need some mentainance.
                if(gameRef.current.isCheckmate()) {
                    console.log(gameRef.current.turn() === 'b' ?
                    'White Player Is The Winner':
                    'Black Player Is The Winner')
                    const newBoard = new Chess()
                    setBoard(newBoard.board())
                    return 
                } 
                */  
                voiceMoveHandle(move)
                

            } catch(error) {
                console.log(error.message)
            }
        }
        else {
            // handle the first click
            if(
                clickedPiece !== null &&
                clickedPiece.color === gameRef.current.turn() 
            ) 
            {
                setSelectedSquare({ row: row, column: col });

                // from represent the name of the selected square.
                const squareName = toChessSquare(
                    row,
                    col
                )
                const moves = gameRef.current.moves({
                    square: squareName,
                    verbose:true
                })
                setLegalMoves(moves) 
            }
        }
    }
    // Loading Pgn Game Handling Function 
    function handleLoadPGN(pgn) {
        gameRef.current.loadPgn(pgn) 

        const loadedMoves = gameRef.current.history()

        setBoard(gameRef.current.board())
        setMovesHistory(gameRef.current.history())
        setCurrentMoveIndex(loadedMoves.length);
    }
    
    // handle controls moves
    function handleNextMove() {
        if(currentMoveIndex < movesHistory.length) 
            setCurrentMoveIndex(currentMoveIndex + 1)
    }
    function handlePreviousMove() {
        if(currentMoveIndex > 0)
            setCurrentMoveIndex(currentMoveIndex - 1)
    }
    function handleStartingMove() {
        setCurrentMoveIndex(0)
    }
    function handleFinalMove() {
        setCurrentMoveIndex(movesHistory.length)
    }

    useEffect(() => {
        gameRef.current.reset()
        
        movesHistory.slice(0, currentMoveIndex).forEach((move) => {
            gameRef.current.move(move)
        })
        
        setBoard(gameRef.current.board())

    }, [currentMoveIndex])
    
    // handle keydown event for move control
    function handleKeyDown(event) {
        if(event.target.tagName === 'TEXTAREA' ||
            event.target.tagName === 'INPUT'
        ) return 
        
        if(event.key === "ArrowRight") 
            handleNextMove()
        else if(event.key === "ArrowLeft")
            handlePreviousMove()
    }

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }

    }, [currentMoveIndex, movesHistory.length])
    
    useEffect(() => {
        if(chessOpeningPgn)
            handleLoadPGN(chessOpeningPgn)
    }, [chessOpeningPgn]);

    return (
        <section className={Styles.ChessBoardParent}>
            <div className={Styles.Board}>
                {
                    rows.map((row) => 
                        rows.map((col) => 
                            <Square 
                                key={`${row}-${col}`}
                                row={row}
                                column={col}
                                piece={board[row][col]}
                                selectedSquare={selectedSquare}
                                legalMoves={legalMoves}
                                click={handleSquareClick}
                                toChessSquare={toChessSquare}
                            />
                        )
                    )
                }
            </div>
            <Moveshistory 
                currentMove= { movesHistory } 
                handleLoadPGN = { handleLoadPGN } 
                handleNextMove = {handleNextMove}
                handlePreviousMove = {handlePreviousMove}
                handleStartingMove = {handleStartingMove}
                handleFinalMove = {handleFinalMove}
                setCurrentMoveIndex= {setCurrentMoveIndex}
                currentMoveIndex={currentMoveIndex}
            />
        </section>
    )
}