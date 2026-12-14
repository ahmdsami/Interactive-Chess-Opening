import Styles from './Styles/Feature.module.css'
import { features } from '../Data/features'
import { Link } from 'react-router-dom'

export default function Feature() {
    return (
        <div className={Styles.featureGrid}>
            {features.map((feature) => (
                <Link to={feature.path}>    
                    <article
                        className={Styles.featureCard}
                        key={feature.id}
                    >
                        <div className={Styles.imageContainer}>
                            <img
                                src={feature.img}
                                alt={feature.title}
                            />
                            <span className={Styles.featureNumber}>
                                0{feature.id}
                            </span>
                        </div>

                        <div className={Styles.featureContent}>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>

                            <span className={Styles.exploreText}>
                                Discover more
                                <svg
                                    width="20"
                                    height="20"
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
                            </span>
                        </div>
                    </article>
                </Link>    
            ))}
        </div>
    )
}