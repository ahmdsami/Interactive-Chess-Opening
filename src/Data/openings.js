/*
1	    Sicilian Defense	        B20
2	    French Defense	            C00
3	    Caro-Kann Defense	        B10
4	    Italian Game	            C50
5	    Ruy Lopez	                C60
6	    Queen's Gambit	            D06
7	    King's Indian Defense	    E60
8	    English Opening	            A10
9	    Scandinavian Defense	    B01
10	    Nimzo-Indian Defense	    E20
*/ 
const openings = [
    {
        id: 1,
        name: "Sicilian Defense",
        eco: "B20",
        description: "A popular and dynamic response to 1.e4.",
        difficulty: "Intermediate",
        pgn: "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e6 7. f3"
    },
    {
        id: 2,
        name: "French Defense",
        eco: "C00",
        description: "A solid defense where Black challenges White's central control.",
        difficulty: "Intermediate",
        pgn: "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Nf3"
    },
    {
        id: 3,
        name: "Caro-Kann Defense",
        eco: "B10",
        description: "A reliable defense focused on a strong pawn structure and solid development.",
        difficulty: "Beginner",
        pgn: "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3"
    },
    {
        id: 4,
        name: "Italian Game",
        eco: "C50",
        description: "An attacking opening that develops pieces quickly and targets the center.",
        difficulty: "Beginner",
        pgn: "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Re1"
    },
    {
        id: 5,
        name: "Ruy Lopez",
        eco: "C60",
        description: "A classical opening that puts pressure on Black's central knight and builds long-term control.",
        difficulty: "Intermediate",
        pgn: "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3"
    },
    {
        id: 6,
        name: "Queen's Gambit",
        eco: "D06",
        description: "A strategic opening where White offers a pawn to gain central control.",
        difficulty: "Intermediate",
        pgn: "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4"
    },
    {
        id: 7,
        name: "King's Indian Defense",
        eco: "E60",
        description: "An aggressive defense that allows White to occupy the center before challenging it.",
        difficulty: "Advanced",
        pgn: "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O"
    },
    {
        id: 8,
        name: "English Opening",
        eco: "A10",
        description: "A flexible opening that controls the center from the flank with the c-pawn.",
        difficulty: "Intermediate",
        pgn: "1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2 Nb6 6. Nf3 Nc6 7. O-O"
    },
    {
        id: 9,
        name: "Scandinavian Defense",
        eco: "B01",
        description: "A direct defense where Black immediately challenges White's central e-pawn.",
        difficulty: "Beginner",
        pgn: "1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bf5 7. O-O"
    },
    {
        id: 10,
        name: "Nimzo-Indian Defense",
        eco: "E20",
        description: "A strategic defense that uses piece pressure to challenge White's central control.",
        difficulty: "Advanced",
        pgn: "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O"
    }
];

export default openings;