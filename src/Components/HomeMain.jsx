import Styles from './Styles/HomeMain.module.css'
import Feature from './Feature'
import { NavLink } from 'react-router-dom'
export default function HomeMain() {
    return (
        <main>
            <section className={Styles.homemain}>
                <section className={Styles.justBg}></section>
                <section className={Styles.mainContent}>
                    <h2>Learn Chess With Confidence and Strategy.</h2>
                    <p>Structured chess lessons designed for beginners, intermediate players, and future competitors.</p>
                    <div className={Styles.btnContainer}>
                        <NavLink
                            to='/explorer' 
                            className={Styles.primaryBtn}
                        >Start Your Journey
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>    
                        </NavLink> 
                    </div> 
                </section>
            </section>

            <section className={Styles.features}>
                <div className={Styles.featuresCtn}>
                    <div className={Styles.featuresHeader}>
                        <span>WHAT YOU CAN DO</span>
                        <h2>Explore Chess Your Way</h2>
                        <p>
                            Everything you need to explore openings,
                            understand positions, and replay your favorite games.
                        </p>
                    </div>

                    <Feature />
                </div>
            </section>
        </main>    
    )
}