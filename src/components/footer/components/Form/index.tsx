"use client";
import { ChangeEvent, FormEvent, useState } from "react";
//import emailJs from "@emailjs/browser";
import styles from "./styles.module.scss";
import Mod from '../Modal/index';

export const Form = () => {
    const [name, setName] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [modalIsOpen, setIsOpen] = useState(false);

    function abrirModal() {
        setIsOpen(true);
    }

    const sendEmail = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (name === " " || email === " ") {
            alert("Prencha todos os campos");
            return;
        }




    };

    return (
        <div className={styles.form}>
            <form onSubmit={sendEmail}>
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    value={name}
                    type="text"
                    name="name"
                    placeholder="Digite seu Nome"
                />
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    value={email}
                    type="email"
                    name="email"
                    placeholder="Digite seu E-mail"
                />
                <section className={styles.checkboxContainer}>
                    
                        <Mod />
                   
                </section>
                <input className={styles.buttonSubmit} type="submit" value="Enviar" />
            </form>
        </div>
    );
};
