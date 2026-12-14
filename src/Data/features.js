import OpeningImg from '../assets/chess1.jpg'
import Interactive from '../assets/chess2.jpg'
import Replayer from '../assets/chess3.jpg'
export const features = [
    {
        id: 1,
        title: "Opening Library",
        description: "Discover 10 famous chess openings and learn their characteristics.",
        img: OpeningImg,
        path: "/openings"        
    },
    {
        id: 2,
        title: "Interactive Chess Explorer",
        description: "Explore positions, legal moves, and move history.",
        img: Interactive,
        path: "/explorer"
    },
    {
        id: 3,
        title: "PGN Replayer",
        description: "Import chess games and navigate through every move.",
        img:Replayer,
        path: "/explorer"
    }
]