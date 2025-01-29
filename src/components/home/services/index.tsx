'use client'

import { HomeProps } from "@/utils/types/home.type";
import styles from "./styles.module.scss";
import Image from "next/image";



import LinkWhats from '../components/Link';
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css'
import { Autoplay, Pagination } from "swiper/modules";

export const Services = ({ object }: HomeProps) => {
  return (
    <div id="contato" >
      <section className={styles.containerAbout}>
        <article className={styles.innerAbout}>
          <h1 className={styles.title}>Sobre o CasaCerta</h1>
          <p>
            O CasaCerta é a plataforma definitiva para quem precisa de serviços residenciais de qualidade. Conectamos usuários a uma rede confiável de profissionais qualificados em diversas áreas, desde pequenas reformas até grandes projetos de construção. Nossa missão é simplificar o processo de encontrar, comparar e contratar profissionais, garantindo segurança e transparência em cada etapa.
          </p>

          <p>
            Com o CasaCerta, você descreve o serviço que precisa e recebe orçamentos de profissionais verificados. Compare as propostas, leia avaliações de outros clientes e escolha o especialista ideal para o seu projeto. Tudo de forma prática, rápida e segura, direto do seu celular ou computador.
          </p>

          <p>
            Seja para consertos rápidos, reformas complexas ou projetos de design, o CasaCerta está aqui para ajudar você a cuidar da sua casa com tranquilidade. Confiança e qualidade são os pilares do nosso serviço, e estamos comprometidos em oferecer a melhor experiência para clientes e profissionais.
          </p>
          <div className={styles.link}>
            <LinkWhats />
          </div>
          {/* <p>{object?.metadata?.about?.description}</p> */}
        </article>
        <div className={styles.bannerAbout}>
          <Image
            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 75vw, 60vw"
            className={styles.imageAbout}
            src={object?.metadata?.about?.banner?.url}
            alt={"Imagem ilustrativa sobre a empresa"}
            quality={100}
            fill={true}
            priority
          />
        </div>

      </section>
      <h2 className={styles.servicesTitle} id="servicos">Quais profissionais eu posso encontrar?</h2>
      <section className={styles.services}>
        <Swiper
  
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            580: {
              slidesPerView: 1,
              spaceBetween:20
            },
            640: {
              slidesPerView: 2,
              spaceBetween:20
            }
            ,
            768: {
              slidesPerView: 3,
              spaceBetween:20
            },
            1024: {
              slidesPerView: 4,
              spaceBetween:20
            },
          }}
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop
        >

          {object &&
            object?.metadata?.services?.map((service) => (

              <SwiperSlide>
                <article key={service?.description} className={styles.service}>
                  <div className={styles.innerService}>
                    <Image
                      className={styles.imageService}
                      src={service?.image?.url}
                      alt={"Imagem do serviço"}
                      quality={100}
                      fill={true}
                      priority
                    />
                  </div>
                  <p>{service?.description}</p>

                </article>
              </SwiperSlide>

            ))}

        </Swiper>

      </section>
    </div>
  );
};
