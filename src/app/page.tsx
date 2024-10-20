import { Hero } from "@/components/hero";
import { Services } from "@/components/home/services";
import styles from './styles.module.scss'
import { getDataHome, getSubMenu } from "@/utils/actions/get-data";
import { HomeProps } from "@/utils/types/home.type";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { MenuProps } from "@/utils/types/menu.type";

export default async function Home() {
  const { object }: HomeProps = await getDataHome();

  const menu: MenuProps = await getSubMenu();
  return (
    <main>
      {/*menu.objects.length > 0 && <Submenu menu={menu} />*/}
      <Hero
        heading={object.metadata.heading}
        bannerUrl={object.metadata.banner.url} />
      <Container>
        <Services object={object} />
        <Footer />
        <p className={styles.copyText}>
          Todos os direitos reservados CASACERTA&#169;{`${new Date().getFullYear()}`}
        </p>
        <p className={styles.copyText}>
          images designed by <a href="https://br.freepik.com/">Freepik</a>
        </p>
      </Container>

    </main>
  );
}
