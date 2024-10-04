import styles from "./styles.module.scss";
import { PostProps } from "@/utils/types/post.type";
import { getItemBySlug } from "@/utils/actions/get-data";
import { Hero } from "@/components/hero";
import { Container } from "@/components/container";
import Image from "next/image";
import { Metadata } from "next";
import { Footer } from "@/components/footer";

export async function generateMetadata({
  params: { slug },
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const { objects }: PostProps = await getItemBySlug(slug).catch(() => {
      return {
        title: "Casa Certa - Sua plataforma de apoio residencial",
        description: "Sua plataforma de apoio residencial",
      };
    })

    return {
      title: `Casa Certa - ${objects[0].title}`,
      description: `${objects[0].metadata.description}`,
      keywords: [
        "Casa Certa",
        "Manutenção",
        "Pintor",
        "Pintura",
        "Obra",
        "Troca de Resistência",
      ],
      openGraph: {
        title: "Casa Certa - Sua plataforma de apoio residencial",
        images: [`${objects[0].metadata.banner.url}`],
      },
      robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
          index: true,
          follow: true,
          noimageindex: true,
        }
      }
    };

  } catch (error) {
    return {
      title: "Casa Certa - Sua plataforma de apoio residencial",
      description: "Sua plataforma de apoio residencial",
    };
  }
}

export default async function Page({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const { objects }: PostProps = await getItemBySlug(slug);

  return (
    <main>
      <Hero
        heading={objects[0].title}
        bannerUrl={objects[0].metadata.banner.url}
      />

      <Container>
        <section className={styles.about}>
          <article className={styles.innerAbout}>
            <h1 className={styles.title}>
              {objects[0].metadata.description.title}
            </h1>
            <p>{objects[0].metadata.description.text}</p>
          </article>
          <div className={styles.bannerAbout}>
            <Image
              className={styles.imageAbout}
              src={objects[0].metadata.description.banner.url}
              alt={objects[0].title}
              quality={100}
              fill={true}
              priority={true}
              sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60vw"
            />
          </div>
        </section>
      </Container>
      <Container>
        <Footer />
      </Container>
    </main>
  );
}
