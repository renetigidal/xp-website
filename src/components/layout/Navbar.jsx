import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

import logo from '../../assets/logo.png'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false)
    }, [location])

    const scrollToSection = (e, id) => {
        e.preventDefault()
        const element = document.getElementById(id)
        if (element) {
            const navbarHeight = 80 // Approx height
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - navbarHeight

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            })
        }
        setIsOpen(false)
    }

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link to="/" className={styles.logoLink} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <img src={logo} alt="Xperiencial" className={styles.logo} />
                </Link>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <Link to="/" className={styles.navLink} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Inicio</Link>
                    <a href="#about" className={styles.navLink} onClick={(e) => scrollToSection(e, 'about')}>Nosotros</a>
                    <a href="#services" className={styles.navLink} onClick={(e) => scrollToSection(e, 'services')}>Servicios</a>
                    <a href="#contact" className={styles.navLink} onClick={(e) => scrollToSection(e, 'contact')}>Contacto</a>
                </div>

                {/* Mobile Toggle */}
                <button className={styles.menuToggle} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Menu */}
                <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
                    <Link to="/" className={styles.mobileLink} onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Inicio</Link>
                    <a href="#about" className={styles.mobileLink} onClick={(e) => scrollToSection(e, 'about')}>Nosotros</a>
                    <a href="#services" className={styles.mobileLink} onClick={(e) => scrollToSection(e, 'services')}>Servicios</a>
                    <a href="#contact" className={styles.mobileLink} onClick={(e) => scrollToSection(e, 'contact')}>Contacto</a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
