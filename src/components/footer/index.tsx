import styles from "./styles.module.scss"
import { Form } from "./components/Form";

export const Footer = () => {
    return (
        <main id="cadastro" className={styles.main}>
            <h3>Cadastro</h3>
            <footer id="contato" className={styles.footer}>
                <div className={styles.links}>
                    <h4>disponivel nas seguintes plataformas</h4>
                    <button className={styles.background}   >
                        <img src="../../../public/images/android_logo.png" alt="baixe no android"/>
                    </button>
                    <button className={styles.background}  >
                        <img src="../../../public/images/apple_logo.png" alt="baixe no ios"/>
                    </button>
                </div>
                <div className={styles.form}>
                    <Form />
                </div>
            </footer>
        </main>
    );
};
