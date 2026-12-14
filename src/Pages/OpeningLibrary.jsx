import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Styles from './OpeningLibrary.module.css';
import openings from '../Data/openings';

export default function OpeningLibrary() {
    const [searchTerm, setSearchTerm] = useState('')
    const navigate = useNavigate()

    const filteredSearch = 
        openings.filter(opening => {
            return opening.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
        })

    return (
        <main className={Styles.openingLibrary}>
            <section className={Styles.hero}>
                <h1>Opening Library</h1>
                <p>
                    Explore famous chess openings, 
                    learn their ideas, and replay classic lines.
                </p>
                <div className={Styles.searchContainer}>
                    <span className={Styles.searchIcon} aria-hidden="true">
                        ⌕
                    </span>
                    <input value={searchTerm} 
                        onChange= {(event) => {
                            setSearchTerm(event.target.value)
                        }} 
                        placeholder="Search chess openings..."
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            className={Styles.clearSearch}
                            onClick={() => setSearchTerm('')}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </div>
            </section>

            <section className={Styles.openingsGrid}>
                {
                (filteredSearch.length === 0)?
                    (<div className={Styles.emptyState}>
                        <div className={Styles.emptyIcon}>
                        <span>♟</span>
                        </div>

                        <h2>No openings found</h2>

                        <p>
                            We couldn't find an opening matching your search.
                        </p>

                        <span className={Styles.emptyHint}>
                            Try another name or keyword.
                        </span>
                    </div>)
                :
                    filteredSearch.map((opening) => (
                        <article
                            key={opening.id}
                            className={Styles.openingCard}
                        >
                            <h2>{opening.name}</h2>
                            <span className={Styles.ecoCode}>
                                ECO: {opening.eco}
                            </span>
                            <p>{opening.description}</p>
                            <span
                                className={`${Styles.difficulty} ${
                                    Styles[opening.difficulty.toLowerCase()]
                                }`}
                            >
                                {opening.difficulty}
                            </span>
                            <button 
                            onClick={() => {
                                navigate('/explorer', {
                                    state: { opening: opening }
                                });
                            }}
                            >Explore Opening</button>
                        </article>
                    ))}    
            </section>
        </main>
    
    )
}
