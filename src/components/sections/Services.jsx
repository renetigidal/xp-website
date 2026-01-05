import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Users, Award, Monitor } from 'lucide-react'
import AnimatedBackground from '../ui/AnimatedBackground'
import styles from './Services.module.css'

const servicesData = [
    {
        id: 'consulting',
        title: 'Consultoría & Coaching',
        icon: <Briefcase size={24} />,
        color: 'var(--color-primary)',
        items: [
            { title: 'Liderazgo Atrayente', desc: 'Certificación de 5 módulos para trascender en la vida dejando huella.' },
            { title: 'Inteligencia Financiera', desc: 'Comprender nuestra relación con el dinero desde una mirada técnica y humana.' },
            { title: 'Habilidades Gerenciales', desc: 'Comunicación, administración del tiempo, inteligencia emocional.' },
            { title: 'Coaching Personal', desc: 'Sesiones one-to-one para apoyar efectivamente al coachee.' }
        ]
    },
    {
        id: 'teambuilding',
        title: 'Team Building',
        icon: <Users size={24} />,
        color: 'var(--color-accent-orange)',
        items: [
            { title: 'Amazing Race', desc: 'Construyendo integración, liderazgo y compromiso.' },
            { title: 'Team Cooking', desc: 'Fusión de metodología Team Building y asado.' },
            { title: 'Comando Swat', desc: 'Fortalecer la cohesión para lograr mayor productividad.' },
            { title: 'Lego Serious Play', desc: 'Construir modelos que representen la visión del equipo.' }
        ]
    },
    {
        id: 'virtual',
        title: 'Aprendizaje Virtual',
        icon: <Monitor size={24} />,
        color: 'var(--color-accent-teal)',
        items: [
            { title: 'Aula Virtual', desc: 'Plataforma para desarrollar diferentes programas.' },
            { title: 'Webinars', desc: 'Ciclo de conferencias interactivas.' },
            { title: 'Sesiones Virtuales', desc: 'Coaching y acompañamiento a distancia.' }
        ]
    },
    {
        id: 'certifications',
        title: 'Certificaciones',
        icon: <Award size={24} />,
        color: 'var(--color-secondary)',
        items: [
            { title: 'TetraMap', desc: 'La naturaleza del comportamiento humano (Tierra, Aire, Agua, Fuego).' },
            { title: 'Training the Trainer', desc: 'Metodologías activas y de aprendizaje acelerado.' }
        ]
    }
]

const Services = () => {
    const [activeTab, setActiveTab] = useState(servicesData[0].id)

    return (
        <section id="services" className={styles.section}>
            <AnimatedBackground colors={['#F5F7FA', '#e6e9f0']} />
            <div className={styles.container}>
                <h2 className={styles.heading}>Nuestros Servicios</h2>
                <p className={styles.subheading}>Soluciones integrales para el desarrollo del ser y las organizaciones</p>

                <div className={styles.tabs}>
                    {servicesData.map((service) => (
                        <button
                            key={service.id}
                            onClick={() => setActiveTab(service.id)}
                            className={`${styles.tab} ${activeTab === service.id ? styles.active : ''}`}
                            style={{ '--accent-color': service.color }}
                        >
                            {service.icon}
                            <span>{service.title}</span>
                        </button>
                    ))}
                </div>

                <div className={styles.content}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className={styles.grid}
                        >
                            {servicesData.find(s => s.id === activeTab).items.map((item, index) => (
                                <div key={index} className={styles.card}>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                    <p className={styles.cardDesc}>{item.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}

export default Services
