import { pieces } from "../Data/pieces";
import Styles from './Styles/chessPieces.module.css'
export default function ChessPiece({ pieceData }) {
    
    if(!pieceData) return null 
    const { type, color } = pieceData;

    return (
        <img
            className={Styles.chessPiece}
            src={pieces[0].w[type] && color === 'w' ? pieces[0].w[type] : pieces[0].b[type]}
            alt={`${color === 'w' ? 'White' : 'Black'} ${type}`}
            draggable="false"
        />
    )
}
