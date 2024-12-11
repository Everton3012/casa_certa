import styles from "./styles.module.scss"
import { Form } from "./components/Form";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaApple } from "react-icons/fa";

export const Footer = () => {
    return (
        <main id="cadastro" className={styles.main}>
          {/*  <h3>Peça um orçamento:</h3> */}
            <footer  className={styles.footer}>
                {/*
                <div className={styles.form}>
                    <Form />
                </div>
                */}

                <h4>Em breve nas Lojas:</h4>
                <div className={styles.links}>
                    <button className={styles.background}   >
                        <div className={styles.Banner}>
                            <IoLogoGooglePlaystore size={40} color="white" />
                            <b>Google Play</b>
                        </div>
                    </button>
                    <button className={styles.background}  >
                        <div className={styles.Banner}>
                            <FaApple size={40} color="white" />
                            <b>App Store</b>
                        </div>
                    </button>           
                </div>
            </footer>
        </main>
    );
};
