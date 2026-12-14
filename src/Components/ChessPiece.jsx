
export default function ChessPiece({ pieceData }) {
    
    if(!pieceData) return null 
    const { type, color } = pieceData;

    const pieceSymbols = {
        p: color === 'b' ? '♟' : '♙',
        r: color === 'b' ? '♜' : '♖',
        n: color === 'b' ? '♞' : '♘',
        b: color === 'b' ? '♝' : '♗',
        q: color === 'b' ? '♛' : '♕',
        k: color === 'b' ? '♚' : '♔'
    };

    return (
        pieceSymbols[type]
    )
}
