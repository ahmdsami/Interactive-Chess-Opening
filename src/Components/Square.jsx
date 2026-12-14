import ChessPiece from './ChessPiece'
import Styles from './Styles/boardStyle.module.css'
export default function Square({row = 0, column = 0, piece, selectedSquare, legalMoves, click, toChessSquare}) {
    const squareColor = 
        (row + column) % 2 == 0 ? 
            Styles.light :
            Styles.dark 
    
            const isSelected = 
        selectedSquare 
        ?(selectedSquare.row == row && 
            selectedSquare.column == column) 
        : false 
    

        const isLegalSquares = legalMoves.some((item) => 
            toChessSquare(row, column) === item.to   
        )
    return (
        <div className = {`${squareColor} ${isSelected ? Styles.highlightedSquare : ' '}`}
            onClick={() => {
                click(row, column)
            }}>
            {isLegalSquares
            ?<div className={Styles.legalSquare}></div>
            :false}
            <strong><ChessPiece pieceData = {piece} /></strong>
        </div> 
    )    
}
