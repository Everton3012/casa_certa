"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import styles from "./styles.module.scss";
import Modal from 'react-modal';

import { db } from "@/services/firebaseConection";

import { addDoc, collection } from "firebase/firestore";

export const Form = () => {

    const [modalIsOpen, setIsOpen] = useState(false);

    function abrirModal() {
        setIsOpen(true);
    }

    function fecharModal() {
        setIsOpen(false);
    }

    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [policy, setPolicy] = useState<boolean>(false);
    const [collaborator, setCollaborator] = useState<boolean>(false);
    const [nameMsg, setNameMsg] = useState<string>();
    const [emailMsg, setEmailMsg] = useState<string>();
    const [policyMsg, setPolicyMsg] = useState<string>();

    function handleChangePolicy(e: ChangeEvent<HTMLInputElement>) {
        setPolicy(e.target.checked);
    }

    function handleChangeCollaborator(e: ChangeEvent<HTMLInputElement>) {
        setCollaborator(e.target.checked);
    }

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (policy === false) {
            setPolicyMsg("aceite a politica de dados")
            return;
        };

        if ( name === "" || name.length < 3 ) {
            setNameMsg("preencha o seu nome corretamente")
            return;
        };

        if (email === "") {
            setEmailMsg("preencha o seu email corretamente")
            return;
        }

        try {
            await addDoc(collection(db, 'users'), {
                name,
                email,
                created: new Date(),
                policy,
                collaborator
            })

            alert("enviado com sucesso")

            setEmail("")
            setName("")
            setPolicy(false)
            setCollaborator(false)
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className={styles.form}>
            <form onSubmit={handleRegister}>
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    value={name}
                    type="text"
                    name="name"
                    placeholder="Digite seu Nome"
                />
                {nameMsg != "" && (<label className={styles.label}>{nameMsg}</label>)}
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    value={email}
                    type="email"
                    name="email"
                    placeholder="Digite seu E-mail"
                />
                {emailMsg != "" && (<label className={styles.label}>{emailMsg}</label>)}
                <section className={styles.checkboxContainer}>
                    <div>
                        <span className={styles.checkboxLabel}>
                            <input
                                name="policy"
                                checked={policy}
                                type="checkbox"
                                onChange={handleChangePolicy}
                            />
                            <span>Eu aceito os termos e condições, política de <button onClick={abrirModal}><strong>privacidade e cookies</strong></button></span>
                            
                        </span>
                        {policyMsg != "" && (<label className={styles.label}>{policyMsg}</label>)}
                        <span className={styles.checkboxLabel}>
                            <input
                                name="collaborator"
                                checked={collaborator}
                                type="checkbox"
                                onChange={handleChangeCollaborator}
                            />
                            <span>Deseja trabalhar conosco?</span>
                        </span>
                        <Modal
                            style={{
                                overlay: {
                                    backgroundColor: 'rgba(0, 0 ,0, 0.8)'
                                },
                                content: {
                                    border: '1px solid green',
                                    position: 'relative',
                                    top: '100px',
                                    left: '50%',
                                    transform: 'translate(-50%)',
                                    borderRadius: '20px',
                                    padding: '30px',
                                    width: '80%',
                                    height: '550px'
                                }
                            }}
                            isOpen={modalIsOpen}
                            onRequestClose={fecharModal}
                            contentLabel="Modal de exemplo"
                        >
                            <div >
                                <div className={styles.titulo}>
                                    <h2>Termo de autorização de uso de dados </h2>
                                    <span onClick={fecharModal}><button>X</button></span>
                                </div>

                                <div>
                                    <p>
                                        Termo de Autorização para Envio de E-mail Marketing
                                        Última atualização: 18 de outubro de 2024
                                    </p>
                                    <p>Ao se cadastrar em nosso site, você autoriza o uso dos seus dados pessoais para o envio de comunicações de marketing. Este termo explica como utilizaremos suas informações para essa finalidade e seus direitos em relação ao uso dos dados.
                                    </p>
                                    <p>
                                        1. Coleta de Dados Pessoais
                                        Durante o cadastro em nossa plataforma, coletamos os seguintes dados pessoais para o envio de e-mails de marketing:

                                    </p>
                                    <p>
                                        Nome completo
                                        E-mail
                                        Esses dados serão utilizados exclusivamente para as finalidades descritas abaixo e não serão compartilhados com terceiros sem o seu consentimento, exceto conforme exigido por lei.


                                    </p>
                                    <p>
                                        2. Finalidade do Envio de E-mail Marketing
                                        Os dados fornecidos serão utilizados para:

                                    </p>
                                    <p>
                                        Enviar newsletters e atualizações sobre o lançamento da plataforma;
                                        Comunicar promoções, ofertas especiais e novidades relacionadas aos nossos produtos e serviços;
                                        Manter você informado sobre eventos, funcionalidades e outras iniciativas da plataforma.

                                    </p>
                                    <p>
                                        3. Frequência dos E-mails
                                        Os e-mails de marketing serão enviados de forma periódica, respeitando a frequência adequada para manter você informado sem causar incômodos excessivos. Você poderá ajustar suas preferências ou cancelar o recebimento a qualquer momento (veja a seção 5).

                                    </p>
                                    <p>
                                        4. Armazenamento e Proteção dos Dados
                                        Os dados fornecidos serão armazenados de maneira segura e utilizados apenas enquanto forem necessários para o envio de comunicações de marketing, ou até que você opte por cancelar sua inscrição nas comunicações.

                                    </p>
                                    <p>
                                        5. Direito de Cancelamento
                                        Você pode, a qualquer momento, optar por não receber mais nossos e-mails de marketing. Para isso, basta:

                                    </p>
                                    <p>
                                        Clicar no link de "Cancelar Inscrição" disponível em todos os e-mails de marketing que enviarmos; ou
                                        Entrar em contato conosco através do e-mail [seu e-mail de contato] solicitando a remoção da lista de e-mails.
                                        6. Alterações neste Termo
                                        Reservamo-nos o direito de modificar este termo de uso conforme necessário. Se houver mudanças significativas na forma como utilizamos seus dados para envio de e-mails, você será notificado por meio de e-mail ou anúncio no site.
                                    </p>
                                </div>
                            </div>
                        </Modal>

                    </div>
                </section>
                <input className={styles.buttonSubmit} type="submit" value="Enviar" />
            </form>
        </div>
    );
};
