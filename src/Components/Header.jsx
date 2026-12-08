import Styles from "./Styles/Header.module.css"
import source from "../assets/sportarr.svg"
export default function Header() {
    
    return (
        <header>
            <div className={Styles.logoCtn}>
                <img src= {source} alt='Logo' />
                <h2>Chess Explorer</h2>
            </div>

            <nav>
                <ul>
                    <li><a href='#'>Home</a></li>
                    <li><a href='#'>Opening Library</a></li>
                    <li><a href='#'>PGN Import</a></li>
                    <li><a href='#'>Explorer</a></li>
                    <li><a href='#'>About</a></li>
                </ul>
            </nav>
        </header>
    )

}