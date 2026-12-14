import Styles from "./Styles/Header.module.css"
import source from "../assets/sportarr.svg"
import { NavLink } from 'react-router-dom'
import { useState } from "react"

export default function Header() {
    const [isMenuOpen, setisMenuOpen] = useState(false)
    
    function closeMenu() {
        setisMenuOpen(false)
    }

    return (
        <header>
            <div className={Styles.logoCtn}>
                <img src= {source} alt='Logo' />
                <h2>Chess Explorer</h2>
            </div>

            <button 
                type='button'
                className={Styles.menuToggle}
                onClick={() => setisMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
            >
                {isMenuOpen ? '✕' : '☰'}
            </button>

            <nav id='main-navigation'
                className={`${Styles.nav} ${isMenuOpen ? Styles.navOpen : ''}`}>
                <ul>
                    <li>
                        <NavLink 
                            to='/Interactive-Chess-Opening'
                            className={({isActive}) => isActive ? Styles.active: ''}
                            onClick={closeMenu}
                        >
                        Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to='/openings'
                            className={({isActive}) => isActive ? Styles.active: ''}
                            onClick={closeMenu}
                        >
                        Opening Library
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to='/explorer'
                            className={({isActive}) => isActive ? Styles.active: ''}
                            onClick={closeMenu}
                        >
                        Explorer
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to='/about'
                            className={({isActive}) => isActive ? Styles.active: ''}
                            onClick={closeMenu}
                        >
                        About
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )

}
