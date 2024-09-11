import styles from "./styles.module.scss"
import Link from "next/link";
import { Form } from "./components/Form";
import {BiLogoAndroid , BiLogoApple} from "react-icons/bi"

export const Footer = () => {
    return (
        <main className={styles.main}>
            <h3>Cadastro</h3>
            <footer id="contato" className={styles.footer}>
            <div className={styles.links}>
                <button  className={styles.background}   > <BiLogoAndroid size={30}/> <span>ANDROID</span></button>
                <button  className={styles.background}  ><BiLogoApple size={30}/><span>IOS</span></button>
            </div>
            <div className={styles.form}>
                <Form />
            </div>
        </footer>
        </main>
    );
};
