import styles from "./styles.module.scss"
import { Form } from "./components/Form";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";


export const Footer = () => {
    return (
        <main id="cadastro" className={styles.main}>
            <h3>Cadastro</h3>
            <footer id="contato" className={styles.footer}>
                <div className={styles.links}>
                    
                    <button className={styles.background}   >
                        <div className={styles.Banner}>
                            <div>
                                <IoLogoGooglePlaystore size={40} color="white"/>
                            </div>
                            <div className="descricao">
                                <h2>Disponível na</h2>
                                <h1>Google Play</h1>
                            </div>
                        </div>
                    </button>
                    <button className={styles.background}  >
                        <div className={styles.Banner}>
                        <div>
                                <FaApple size={40} color="white"/>
                            </div>
                            <div className="descricao">
                                <h2>Disponível na</h2>
                                <h1>App Store</h1>
                            </div>
                        </div>
                    </button>
                </div>
                <div className={styles.form}>
                    <Form />
                </div>
            </footer>
        </main>
    );
};
