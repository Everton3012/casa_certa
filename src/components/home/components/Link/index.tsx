import Link from "next/link"
import styles from "./styles.module.scss"
import {BiLogoWhatsapp } from "react-icons/bi"

const LinkWhats = () => {
  return (
    <Link className={styles.whats} target="blank" href="https://api.whatsapp.com/send?phone=5571991264179"><BiLogoWhatsapp size={40} className={styles.whatsLogo}/><p>Peça um orçamento</p></Link>
  )
}

export default LinkWhats;