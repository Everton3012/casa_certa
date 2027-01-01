import { Hero } from "@/components/hero";
import { Services } from "@/components/home/services";
import { getDataHome } from "@/utils/actions/get-data";
import { HomeProps } from "@/utils/types/home.type";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";

export default async function Home() {
  const { object }: HomeProps = await getDataHome();

  return (
    <main>
      <Hero
        heading={object.metadata.heading}
        bannerUrl={object.metadata.banner.url}
      />
      <Container>
        <Services object={object} />
        <Footer />
        <div className="mt-8 pb-10 text-center text-xs text-zinc-500">
          <p>
            Todos os direitos reservados CASA CERTA &copy;{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </Container>
    </main>
  );
}
