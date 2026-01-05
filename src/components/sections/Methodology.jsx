import { motion } from 'framer-motion'
import AnimatedBackground from '../ui/AnimatedBackground'
import styles from './Methodology.module.css'

// Import images
import imgExperiencia from '../../assets/ExperienciaConcreta.png'
import imgObservacion from '../../assets/Observacionreflexiva.png'
import imgConceptualizacion from '../../assets/Conceptualizacionabstracta.png'
import imgExperimentacion from '../../assets/ExperimentacionActiva.png'

const Methodology = () => {
    return (
        <section className={styles.section}>
            <AnimatedBackground colors={['#07fae6', '#0465f7']} />
            <div className={styles.container}>
                <div className={styles.textColumn}>
                    <h2 className={styles.heading}>Nuestra Metodología</h2>
                    <p className={styles.description}>
                        Mantenemos una mirada firme en integrar liderazgo y felicidad.
                        Utilizamos el aprendizaje experiencial para generar espacios de reflexión.
                    </p>
                </div>

                <div className={styles.cycleContainer}>
                    {/* Center Title */}
                    <div className={styles.centerTitle}>
                        <h3>Ciclo</h3>
                        <span>David Kolb</span>
                    </div>

                    {/* SVG Connectors - Only visible on desktop via CSS */}
                    <svg className={styles.connectors} viewBox="0 0 600 600">
                        {/* Define arrows or paths here if needed, or use CSS borders/pseudo-elements per original design. 
                            Simple curved paths to connect quadrants. 
                            Q1(TopRight) -> Q2(BottomRight) -> Q3(BottomLeft) -> Q4(TopLeft) -> Q1
                        */}
                        <defs>
                            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#888" />
                            </marker>
                        </defs>
                        {/* TopRight to BottomRight */}
                        <path d="M 450 150 Q 550 300 450 450" className={styles.arrowPath} markerEnd="url(#arrowhead)" stroke="#0891b2" />
                        {/* BottomRight to BottomLeft */}
                        <path d="M 450 450 Q 300 550 150 450" className={styles.arrowPath} markerEnd="url(#arrowhead)" stroke="#f59e0b" />
                        {/* BottomLeft to TopLeft */}
                        <path d="M 150 450 Q 50 300 150 150" className={styles.arrowPath} markerEnd="url(#arrowhead)" stroke="#a855f7" />
                        {/* TopLeft to TopRight */}
                        <path d="M 150 150 Q 300 50 450 150" className={styles.arrowPath} markerEnd="url(#arrowhead)" stroke="#2563eb" />
                    </svg>

                    {/* Stage 1: Experiencia Concreta (Top Right) */}
                    <motion.div
                        className={`${styles.stageNode} ${styles.topRight}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className={styles.imageWrapper}>
                            <img src={imgExperiencia} alt="Experiencia Concreta" className={styles.stageImage} />
                        </div>
                        <div className={styles.stageContent}>
                            <h4>Experiencia<br />concreta</h4>
                            <p>Consiste en vivir un reto o experiencia de aprendizaje, ¡Que lo vivan!</p>
                        </div>
                    </motion.div>

                    {/* Stage 2: Observación Reflexiva (Bottom Right) */}
                    <motion.div
                        className={`${styles.stageNode} ${styles.bottomRight}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className={styles.imageWrapper}>
                            <img src={imgObservacion} alt="Observación Reflexiva" className={styles.stageImage} />
                        </div>
                        <div className={styles.stageContent}>
                            <h4>Observación<br />reflexiva</h4>
                            <p>Procesamos la experiencia vivida para obtener aprendizajes claves.</p>
                        </div>
                    </motion.div>

                    {/* Stage 3: Conceptualización Abstracta (Bottom Left) */}
                    <motion.div
                        className={`${styles.stageNode} ${styles.bottomLeft}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        <div className={styles.imageWrapper}>
                            <img src={imgConceptualizacion} alt="Conceptualización Abstracta" className={styles.stageImage} />
                        </div>
                        <div className={styles.stageContent}>
                            <h4>Conceptualización<br />abstracta</h4>
                            <p>El facilitador comparte un aporte técnico, herramienta, pasos, historias, etc.</p>
                        </div>
                    </motion.div>

                    {/* Stage 4: Experimentación Activa (Top Left) */}
                    <motion.div
                        className={`${styles.stageNode} ${styles.topLeft}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <div className={styles.imageWrapper}>
                            <img src={imgExperimentacion} alt="Experimentación Activa" className={styles.stageImage} />
                        </div>
                        <div className={styles.stageContent}>
                            <h4>Experimentación<br />activa</h4>
                            <p>Los participantes definen sus declaraciones de misión, acciones específicas.</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

export default Methodology
