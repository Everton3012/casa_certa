import Image from "next/image";
import styles from "./styles.module.scss";

interface HomeProps {
  heading: string;
  bannerUrl: string;
}

export const Hero = ({
  heading,
  bannerUrl,
}: HomeProps) => {
  return (
    <main className={styles.main}>
      <div className={styles.containerHero}>
        <h1 className={styles.title}>{heading}</h1>
      </div>
      <div className={styles.contentBanner}>
        <Image
          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60vw"
          src={bannerUrl}
          alt={heading}
          priority={true}
          quality={100}
          fill={true}
          className={styles.banner}
        />
      </div>
    </main>
  );
};
