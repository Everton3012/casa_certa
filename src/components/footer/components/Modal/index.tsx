import { useState } from 'react';
import Modal from 'react-modal';

import styles from "./styles.module.scss";
export default function Mod() {

    // Hook que demonstra se a modal está aberta ou não
    const [modalIsOpen, setIsOpen] = useState(false);

    // Função que abre a modal
    function abrirModal() {
        setIsOpen(true);
    }

    // Função que fecha a modal
    function fecharModal() {
        setIsOpen(false);
    }

    // Código JSX necessário para criar uma modal simples que abre e fecha
    return (
        <div>
            <span className={styles.checkboxLabel}>
                <input type="checkbox" />
                <span>Eu aceito os termos e condições, política de <button onClick={abrirModal}><strong>privacidade e cookies</strong></button></span>
            </span>
            <span className={styles.checkboxLabel}>
                <input type="checkbox" />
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
                            Última atualização: [Data da última atualização]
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
                        <p>
                            7. Contato
                            Se você tiver alguma dúvida sobre este termo ou sobre o uso de seus dados para e-mail marketing, entre em contato conosco através de:

                        </p>
                        <p>
                            E-mail: [seu e-mail de suporte]
                            Telefone: [seu número de telefone]
                        </p>
                    </div>
                </div>
            </Modal>

        </div>
    );
}