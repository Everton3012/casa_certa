import { redirect } from "next/navigation";
import { HomeProps } from "@/utils/types/home.type";

const COSMIC_API_URL = process.env.NEXT_PUBLIC_COSMIC_API_URL;
const COSMIC_READ_KEY = process.env.READ_KEY;

const FALLBACK_HOME_DATA: HomeProps = {
  object: {
    slug: "home",
    title: "Casa Certa",
    metadata: {
      heading: "Contrate para sua casa com a seriedade de um contrato.",
      banner: {
        url: "/logo.png",
      },
      about: {
        description:
          "Publique o escopo, compare propostas fechadas de profissionais autônomos e empresas verificadas, acompanhe a execução passo a passo e avalie com transparência.",
        banner: {
          url: "/logo.png",
        },
      },
      services: [],
    },
  },
};

export async function getDataHome(): Promise<HomeProps> {
  if (!COSMIC_API_URL || !COSMIC_READ_KEY) {
    return FALLBACK_HOME_DATA;
  }

  try {
    const res = await fetch(
      `${COSMIC_API_URL}/objects/66db0de525a33cd032f078f5?read_key=${COSMIC_READ_KEY}&depth=1&props=slug,title,metadata,`,
      { next: { revalidate: 120 } }
    );

    if (!res.ok) {
      return FALLBACK_HOME_DATA;
    }

    return res.json();
  } catch {
    return FALLBACK_HOME_DATA;
  }
}

export async function getItemBySlug(itemSlug: string) {
  if (!COSMIC_API_URL || !COSMIC_READ_KEY) {
    redirect("/");
  }

  const baseUrl = `${COSMIC_API_URL}/objects`;

  const queryParams = new URLSearchParams({
    query: JSON.stringify({
      slug: itemSlug,
    }),
    props: "slug,title,content,metadata",
    read_key: COSMIC_READ_KEY,
  });

  const url = `${baseUrl}?${queryParams.toString()}`;

  try {
    const res = await fetch(url, { next: { revalidate: 130 } });

    if (!res.ok) {
      throw new Error("Failed get item by slug");
    }

    return res.json();
  } catch (error) {
    console.log(error);
    redirect("/");
  }
}
