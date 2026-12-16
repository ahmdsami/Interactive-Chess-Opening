import Styles from './About.module.css'
import { Link } from 'react-router-dom'
import blackKing from '../assets/pieces/bK.svg';
import whiteKnight from '../assets/pieces/wN.svg';
import whiteQueen from '../assets/pieces/wQ.svg';

export default function About() {
    return (
        <main className={Styles.about}>
            {/* -------- About Hero -------- */}
            <section className={Styles.aboutHero}>
                <div className={Styles.heroContent}>
                    <span>♜ &nbsp; ABOUT THE PROJECT</span>
                    <h1>
                        More Than Just a
                        <em> Chessboard.</em>
                    </h1>
                    <p>
                        Discover the ideas, technology, and passion
                        behind Chess Explorer. Explore openings,
                        understand positions, and experience chess
                        in a whole new way.
                    </p>
                    <div className={Styles.heroAccent}>
                        <span></span>
                        <span></span>
                    </div>
                </div>
                <div className={Styles.heroVisual}>
                    <img src={blackKing} alt="" />
                </div>
            </section>
            {/* -------- About Intro -------- */}
            <section className={Styles.aboutIntro}>
                <div className={Styles.introVisual}>
                    <div className={Styles.knightFrame}>
                        <img src={whiteKnight} alt="Chess knight" />
                        <span>STRATEGY. KNOWLEDGE. DISCOVERY.</span>
                    </div>
                </div>
                <div className={Styles.introContent}>
                    <span>OUR PURPOSE</span>
                    <h2>
                        Explore. Learn.
                        <em> Understand.</em>
                    </h2>
                    <p>
                        Chess Explorer is an interactive platform designed
                        to help chess enthusiasts discover famous openings,
                        explore chess positions, and understand the flow
                        of a game.
                    </p>
                    <p>
                        Whether you're studying an opening or replaying
                        a complete chess game, our goal is to make learning
                        chess more engaging and accessible.
                    </p>
                    <div className={Styles.introDivider}></div>
                    <p className={Styles.introQuote}>
                        Every move has a story. Discover yours.
                    </p>
                </div>
            </section>
            {/* --------Tech Stack -------- */}
            <section className={Styles.techStack}>
                <div className={Styles.techHeader}>
                    <span>BUILT WITH</span>
                    <h2>Technologies Behind the Project</h2>
                    <p>
                        Modern tools working together to create
                        an interactive chess experience.
                    </p>
                </div>
                <div className={Styles.techGrid}>
                    <div className={Styles.techCard}>
                        <div className={`${Styles.techIcon} ${Styles.reactIcon}`}>⚛</div>
                        <h3>React.js</h3>
                        <p>Building reusable and interactive UI components.</p>
                    </div>
                    <div className={Styles.techCard}>
                        <div className={`${Styles.techIcon} ${Styles.jsIcon}`}>JS</div>
                        <h3>JavaScript</h3>
                        <p>Managing application logic and user interactions.</p>
                    </div>
                    <div className={Styles.techCard}>
                        <div className={`${Styles.techIcon} ${Styles.cssIcon}`}>#</div>
                        <h3>CSS Modules</h3>
                        <p>Creating responsive layouts and component styling.</p>
                    </div>
                    <div className={Styles.techCard}>
                        <div className={`${Styles.techIcon} ${Styles.routerIcon}`}>⇄</div>
                        <h3>React Router</h3>
                        <p>Managing navigation between application pages.</p>
                    </div>

                    <div className={Styles.techCard}>
                        <div className={`${Styles.techIcon} ${Styles.chessIcon}`}>♟</div>
                        <h3>chess.js</h3>
                        <p>Handling chess rules, legal moves, and game logic.</p>
                    </div>
                </div>
            </section>
            {/* -------- About CTA -------- */}
            <section className={Styles.aboutCTA}>
                <div className={Styles.ctaVisual}>
                    <img src={whiteQueen} alt="" />
                </div>
                <div className={Styles.ctaContent}>
                    <span>READY TO EXPLORE?</span>
                    <h2>
                        Your Chess Journey
                        <em> Starts Here.</em>
                    </h2>
                    <p>
                        Discover famous openings, explore chess positions,
                        and replay your favorite games.
                    </p>
                    <Link to="/openings" className={Styles.ctaButton}>
                        Explore Chess Openings
                        <span> → </span>
                    </Link>
                </div>
            </section>
        </main>
    )
}
