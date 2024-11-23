"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import styles from "./styles.module.scss";
import Modal from 'react-modal';
import InputMask from 'react-input-mask';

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
    const [tel, setTel] = useState<string>("");
    const [isWhatsApp, setIsWhatsApp] = useState<boolean>(false);
    const [description, setDescription] = useState<string>("");
    const [cep, setCep] = useState<string>("");
    const [data, setData] = useState<string>("");
    const [service, setService] = useState<string>("");
    const [policy, setPolicy] = useState<boolean>(false);

    //validações
    const [nameMsg, setNameMsg] = useState<string>();
    const [emailMsg, setEmailMsg] = useState<string>();
    const [telMsg, setTelMsg] = useState<string>();
    const [cepMsg, setCepMsg] = useState<string>();
    const [serviceMsg, setServiceMsg] = useState<string>();
    const [descriptionMsg, setDescriptionMsg] = useState<string>("");
    const [dataMsg, setDataMsg] = useState<string>("");
    const [policyMsg, setPolicyMsg] = useState<string>();

    function handleChangePolicy(e: ChangeEvent<HTMLInputElement>) {
        setPolicy(e.target.checked);
    }

    function handleChangeWhatsapp(e: ChangeEvent<HTMLInputElement>) {
        setIsWhatsApp(e.target.checked);
    }

    const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (policy === false) {
            setPolicyMsg("Aceite a politica de dados");
            return;
        };

        if (name === "" || name.length <= 3) {
            setNameMsg("Preencha o seu nome corretamente");
            return;
        };

        if (email === "") {
            setEmailMsg("Preencha o seu email corretamente");
            return;
        }

        if (tel === "" || tel.length != 11) {
            setTelMsg("Preencha o numero de telefone com o DDD");
            return;
        }

        const cepPattern = /^\d{5}-?\d{3}$/;
        if (!cepPattern.test(cep)) {
            setCepMsg("Preencha com um CEP válido no formato 41412-260");
            return;
        }

        if (service === "") {
            setServiceMsg("Preencha com o tipo de profissional que precisa");
            return;
        }

        if (data === "") {
            setDataMsg("Preencha com a data e horario que nescessita do serviço");
            return;
        }

        const [datePart, timePart] = data.split(' ');
        const [day, month, year] = datePart.split('/');
        const [hours, minutes] = timePart.split(':');
        const selectedDate = new Date(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes));
        const currentDate = new Date();
        const threeHoursFromNow = new Date(currentDate.getTime() + 3 * 60 * 60 * 1000);

        if (selectedDate < threeHoursFromNow) {
            setDataMsg("A data e hora devem ser pelo menos 3 horas a partir do momento atual");
            return;
        }

        try {
            await addDoc(collection(db, 'clientes'), {
                name,
                email,
                tel,
                cep,
                service,
                data,
                description,
                created: new Date(),
                policy,
                isWhatsApp,

            })

            alert("enviado com sucesso")

            setEmail("");
            setName("");
            setTel("");
            setIsWhatsApp(false);
            setService("");
            setCep("");
            setData("");
            setDescription("");
            setPolicy(false);

            //validaçoes
            setNameMsg("");
            setEmailMsg("");
            setTelMsg("");
            setCepMsg("");
            setServiceMsg("");
            setDataMsg("");
            setDescriptionMsg("")
            setPolicyMsg("");



        } catch (err) {
            console.log(err);
        }
    };

    setTimeout(() => {
        setNameMsg("");
        setEmailMsg("");
        setTelMsg("");
        setCepMsg("");
        setServiceMsg("");
        setDataMsg("");
        setDescriptionMsg("");
        setPolicyMsg("");
    }, 1000000);

    return (
        <div className={styles.form}>
            <form onSubmit={handleRegister}>
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    value={name}
                    type="text"
                    required
                    name="name"
                    placeholder="Digite seu Nome"
                />
                {nameMsg != "" && (<label className={styles.label}>{nameMsg}</label>)}
                <input
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    value={email}
                    type="email"
                    required
                    name="email"
                    placeholder="Digite seu E-mail"
                />
                {emailMsg != "" && (<label className={styles.label}>{emailMsg}</label>)}
                <div className={styles.flex}>
                    <input
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setTel(e.target.value)}
                        value={tel}
                        type="tel"
                        required
                        name="tel"
                        placeholder="Digite seu Telefone"
                    />

                    <input
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setCep(e.target.value)}
                        value={cep}
                        type="text"
                        required
                        name="cep"
                        placeholder="CEP"
                    />
                </div>
                <div className={styles.flex}>
                    {telMsg != "" && (<label className={styles.label}>{telMsg}</label>)}
                    {cepMsg != "" && (<label className={styles.label}>{cepMsg}</label>)}
                </div>
                <div className={styles.flex}>
                    <input
                        list="typeservice"
                        required
                        type="text"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setService(e.target.value)}
                        value={service}
                        placeholder="Profissional que precisa"
                    />
                    <datalist className={styles.list} id="typeservice" >
                        <option value="" />
                    </datalist>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <InputMask
                            mask="99/99/9999 99:99"
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                            placeholder="Data de início"
                        >
                            {(inputProps) => <input {...inputProps} type="text" required />}
                        </InputMask>
                    </div>
                </div>
                <div className={styles.flex}>
                    {serviceMsg != "" && (<label className={styles.label}>{serviceMsg}</label>)}
                    {dataMsg != "" && (<label className={styles.label}>{dataMsg}</label>)}
                </div>
                <textarea
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                    value={description}
                    placeholder="Descreva detalhadamente o tipo de serviço que precisa"
                />
                {descriptionMsg != "" && (<label className={styles.label}>{descriptionMsg}</label>)}
                <section className={styles.checkboxContainer}>
                    <div>
                        <span className={styles.checkboxLabel}>
                            <input
                                name="policy"
                                checked={policy}
                                required
                                type="checkbox"
                                onChange={handleChangePolicy}
                            />
                            <span>Eu aceito os termos e condições, política de <button onClick={abrirModal}><strong>privacidade e cookies</strong></button></span>

                        </span>
                        {policyMsg != "" && (<label className={styles.label}>{policyMsg}</label>)}
                        <span className={styles.checkboxLabel}>
                            <input
                                name="isWhatsApp"
                                checked={isWhatsApp}
                                type="checkbox"
                                onChange={handleChangeWhatsapp}
                            />
                            <span>Seu contato é WhatsApp?</span>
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
                            contentLabel="Modal de exemplo"
                        >
                            <div >
                                <div className={styles.titulo}>
                                    <h2>Termo de autorização de uso de dados </h2>
                                    <span onClick={fecharModal}><button>X</button></span>
                                </div>

                                <div>
                                    <p>
                                        TERMO DE CONSENTIMENTO PARA COLETA E ARMAZENAMENTO DE DADOS PESSOAIS
                                        Última atualização: 11 de novembro de 2024
                                    </p>
                                    <p>
                                        A Casa Certa respeita sua privacidade e se compromete a proteger os dados pessoais fornecidos. Este Termo de Consentimento explica como seus dados serão coletados, utilizados e armazenados durante o processo de cadastro em nosso site. Ao fornecer suas informações, você concorda com os termos aqui descritos.

                                    </p>
                                    <p>
                                        1. Coleta de Dados Pessoais
                                        No momento do cadastro, coletaremos os seguintes dados pessoais:

                                    </p>
                                    <p>
                                        Nome completo
                                        E-mail
                                        Telefone
                                        CEP (Código de Endereçamento Postal)
                                        Esses dados são necessários para que possamos prestar nossos serviços de forma adequada e personalizada


                                    </p>
                                    <p>
                                        2. Finalidade da Coleta de Dados
                                        Os dados fornecidos serão utilizados para as seguintes finalidades:


                                    </p>
                                    <p>
                                        Processar e validar o seu cadastro.
                                        Entrar em contato para informar sobre nossos produtos, serviços ou atualizações importantes.
                                        Personalizar a experiência no site ou plataforma.
                                        Cumprir com as obrigações legais e regulatórias (caso necessário).


                                    </p>
                                    <p>
                                        3. Compartilhamento de Dados
                                        Os seus dados pessoais não serão vendidos, trocados ou transferidos para terceiros sem o seu consentimento, exceto quando necessário para o cumprimento de obrigações legais ou regulatórias. Os dados poderão ser compartilhados com parceiros ou prestadores de serviços em casos específicos, como:

                                    </p>
                                    <p>
                                        Empresas de logística para entrega de produtos (se aplicável).
                                        Processadores de pagamento para transações financeiras (se aplicável).


                                    </p>
                                    <p>
                                        4. Segurança dos Dados
                                        Implementamos medidas de segurança técnicas e organizacionais para proteger os dados pessoais contra acessos não autorizados, uso indevido ou alteração não autorizada.


                                    </p>
                                    <p>
                                        5. Direitos do Titular dos Dados
                                        De acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD), você tem os seguintes direitos sobre os seus dados pessoais:

                                    </p>
                                    <p>
                                        Acesso: Você pode solicitar a qualquer momento acesso aos seus dados pessoais que estão armazenados em nosso sistema.
                                        Correção: Você pode corrigir ou atualizar seus dados pessoais, caso eles estejam incorretos ou desatualizados.
                                        Exclusão: Você pode solicitar a exclusão de seus dados pessoais, salvo nas hipóteses em que a manutenção dos dados for obrigatória por obrigação legal ou contratual.
                                        Revogação do Consentimento: Você pode revogar o seu consentimento a qualquer momento, sem prejuízo do tratamento realizado até a data da revogação.
                                        Para exercer seus direitos, entre em contato conosco por meio do e-mail
                                    </p>
                                    <p>

                                        6. Prazo de Armazenamento
                                        Seus dados pessoais serão armazenados por tempo indeterminado, enquanto forem necessários para a execução das finalidades descritas neste Termo, ou até que você solicite a exclusão, conforme as condições previstas pela LGPD.
                                    </p>
                                    <p>
                                        7. Consentimento
                                        Ao clicar em "Aceitar" ou concluir seu cadastro, você está expressamente consentindo com a coleta, utilização e armazenamento dos seus dados pessoais conforme os termos deste documento. Se você não concordar com as condições aqui apresentadas, não será possível concluir o cadastro ou utilizar nossos serviços.

                                    </p>
                                    <p>
                                        8. Alterações no Termo
                                        Este Termo de Consentimento poderá ser alterado a qualquer momento. Alterações substanciais serão comunicadas a você por e-mail ou outros meios adequados. Recomendamos que você revise este termo periodicamente.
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
