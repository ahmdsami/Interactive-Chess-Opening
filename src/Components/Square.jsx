import ChessPiece from './ChessPiece'
import Styles from './Styles/boardStyle.module.css'
export default function Square(props) {
    const squareColor = 
        (props.row + props.column) % 2 == 0 ? 
            Styles.light :
            Styles.dark 
    
            const isSelected = 
        props.selectedSquare 
        ?(props.selectedSquare.row == props.row && 
            props.selectedSquare.column == props.column) 
        : false 
    

        const isLegalSquares = props.legalMoves.some((item) => 
            props.toChessSquare(props.row, props.column) === item.to   
        )
    return (
        <div className = {`${squareColor} ${isSelected ? Styles.highlightedSquare : ' '}`}
            onClick={() => {
                props.click(props.row, props.column)
            }}>
            {isLegalSquares
            ?<div className={Styles.legalSquare}></div>
            :false}
            <strong><ChessPiece pieceData = {props.piece} /></strong>
        </div> 
    )    
}


