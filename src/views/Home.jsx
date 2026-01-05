import Services from '../components/sections/Services'
import Methodology from '../components/sections/Methodology'
import Contact from '../components/sections/Contact'
import AnimatedBackground from '../components/ui/AnimatedBackground'
import logo from '../assets/logo.png'
import styles from './Home.module.css'

const Home = () => {
    return (
        <div className={styles.container}>
            {/* Hero Section */}
            <header className={styles.hero}>
                <AnimatedBackground colors={['#E36C09', '#1F497D']} interactive={true} speed={2} />
                <div className={styles.heroContent}>
                    <img src={logo} alt="Xperiencial Logo" className={styles.heroLogo} />

                    <h1 className={styles.title}>Transformar el ser <br /> para impactar hacia afuera</h1>
                    <p className={styles.subtitle}>Portafolio de Servicios 2025</p>
                    <button
                        className={styles.ctaButton}
                        onClick={() => {
                            const element = document.getElementById('services')
                            if (element) {
                                const navbarHeight = 80
                                const elementPosition = element.getBoundingClientRect().top
                                const offsetPosition = elementPosition + window.pageYOffset - navbarHeight
                                window.scrollTo({ top: offsetPosition, behavior: "smooth" })
                            }
                        }}
                    >
                        Nuestros Servicios
                    </button>
                </div>
            </header>

            {/* Methodology Section */}
            <div id="about">
                <Methodology />
            </div>

            {/* Services Section */}
            <Services />

            {/* Contact Section */}
            <Contact />
        </div>
    )
}

export default Home
