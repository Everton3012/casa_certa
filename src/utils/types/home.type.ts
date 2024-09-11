export interface HomeProps {
    object: {
        slug: string;
        title: string;
        metadata: {
            banner: {
                url: string;
            },
            heading: string;
            about: {
                description: string;
                banner: {
                    url: string;
                }
            },
            services: ServiceProps[];
        }
    }
}

interface ServiceProps {
    image: {
        url: string;
    },
    description: string;
}
