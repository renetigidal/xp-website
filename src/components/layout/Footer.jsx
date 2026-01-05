import styles from './Footer.module.css'

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.section}>
                    <h3 className={styles.title}>Xperiencial</h3>
                    <p>Transformar el ser desde adentro para impactar hacia afuera.</p>
                </div>
                <div className={styles.section}>
                    <h4 className={styles.subtitle}>Contacto</h4>
                    <p>info@xperiencial.com</p>
                    <p>+503 2222-2222</p>
                </div>
                <div className={styles.section}>
                    <p>&copy; {new Date().getFullYear()} Xperiencial. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
