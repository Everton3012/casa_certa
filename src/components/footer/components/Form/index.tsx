"use client";
import { ChangeEvent, FormEvent, useState } from "react";
//import emailJs from "@emailjs/browser";
import styles from "./styles.module.scss";
import { Mod } from '../Modal/index';

export const Form = () => {
    const [name, setName] = useState<string>();
    const [email, setEmail] = useState<string>();

    const sendEmail = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (name === " " || email === " ") {
            alert("Prencha todos os campos");
            return;
        }

        const templeteParams = {
            to_name: "Everton",
            from_name: name,
            "e-mail": email,
        };

        /*emailJs
            .send(
                "service_5qa9p3e",
                "template_np79dpq",
                templeteParams,
                "CQbYt8SsHjakPGjQN"
            )
            .then(
                (res) => {
                    console.log("Email Enviado", res.status, res.text);
                    alert("email Enviado com sucesso");
                    setName("");
                    setEmail("");
                    setMsg("");
                },
                (err) => {
                    console.log("Erro: ", err);
                }
            );*/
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
                    <span className={styles.checkboxLabel}>
                        <input type="checkbox" />
                        <span>Eu aceito os termos e condições, política de <strong>privacidade e cookies</strong></span>
                        <Mod />
                    </span>
                    <span className={styles.checkboxLabel}>
                        <input type="checkbox" />
                        <span>Deseja trabalhar conosco?</span>
                    </span>
                </section>
                <input className={styles.buttonSubmit} type="submit" value="Enviar" />
            </form>
        </div>
    );
};
