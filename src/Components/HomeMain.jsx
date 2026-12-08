import Styles from './Styles/HomeMain.module.css'
import icon from '../assets/icon.svg'
export default function HomeMain() {
    return (
        <main className={Styles.homemain}>
            <section className={Styles.justBg}></section>
            <section className={Styles.mainContent}>
                <h2>Learn Chess With Confidence and Strategy.</h2>
                <p>Structured chess lessons designed for beginners, intermediate players, and future competitors.</p>
                <button>Start Your Journey</button> 
                <button>
                    <img src={icon} alt="icon" />
                </button> 
            </section>
        </main>
    )
}