import { useState } from 'react'
import { useForm } from 'react-hook-form'
// import emailjs from '@emailjs/browser' // Commented out until configured
import { Send, Mail, Phone, MapPin } from 'lucide-react'
import AnimatedBackground from '../ui/AnimatedBackground'
import styles from './Contact.module.css'

const Contact = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()
    const [status, setStatus] = useState(null)

    const onSubmit = async (data) => {
        // Simulation for now
        await new Promise(r => setTimeout(r, 1500))
        console.log(data)
        setStatus('success')
        reset()

        // EmailJS Integration Placeholder
        /*
        emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          data,
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
        */
    }

    return (
        <section id="contact" className={styles.section}>
            <AnimatedBackground colors={['#0070C0', '#2C3E50']} />
            <div className={styles.container}>
                <div className={styles.infoColumn}>
                    <h2 className={styles.heading}>Contáctanos</h2>
                    <p className={styles.text}>
                        ¿Listo para transformar tu organización? Escríbenos y diseñemos juntos el programa ideal para tu equipo.
                    </p>

                    <div className={styles.contactDetails}>
                        <div className={styles.detailItem}>
                            <Mail className={styles.icon} />
                            <div>
                                <h4>Email</h4>
                                <p>info@xperiencial.com</p>
                                <p>Salvador.Villafuerte@xperiencial-lc.com</p>
                            </div>
                        </div>

                        <div className={styles.detailItem}>
                            <Phone className={styles.icon} />
                            <div>
                                <h4>Teléfono</h4>
                                <p>(503) 7786 - 4464</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.formColumn}>
                    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Nombre</label>
                            <input
                                {...register("name", { required: "El nombre es requerido" })}
                                className={errors.name ? styles.errorInput : ''}
                            />
                            {errors.name && <span className={styles.erroMsg}>{errors.name.message}</span>}
                        </div>

                        <div className={styles.formGroup}>
                            <label>Email</label>
                            <input
                                type="email"
                                {...register("email", {
                                    required: "El email es requerido",
                                    pattern: { value: /^\S+@\S+$/i, message: "Email inválido" }
                                })}
                                className={errors.email ? styles.errorInput : ''}
                            />
                            {errors.email && <span className={styles.erroMsg}>{errors.email.message}</span>}
                        </div>

                        <div className={styles.formGroup}>
                            <label>Mensaje</label>
                            <textarea
                                rows="4"
                                {...register("message", { required: "El mensaje es requerido" })}
                                className={errors.message ? styles.errorInput : ''}
                            ></textarea>
                            {errors.message && <span className={styles.erroMsg}>{errors.message.message}</span>}
                        </div>

                        <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
                            {isSubmitting ? 'Enviando...' : (
                                <>
                                    Enviar Mensaje <Send size={18} />
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <div className={styles.successMsg}>¡Mensaje enviado con éxito!</div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
