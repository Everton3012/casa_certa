import styles from "./styles.module.scss";
import { Form } from './Form/index';

export const Footer = () => {
  return (
    <footer id="contatos" className={styles.footer}>
      <div className={styles.section}>
        <h2 className={styles.title}>Cadastre-se</h2>
        <div className={styles.content}>
          <Form />
        </div>
      </div>
    </footer>
  );
};
