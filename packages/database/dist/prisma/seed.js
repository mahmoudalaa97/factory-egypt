"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log("Seeding database...");
    const adminUser = await prisma.user.upsert({
        where: { email: "admin@admin.com" },
        update: {},
        create: {
            email: "admin@admin.com",
            name: "Super Admin",
            password: "$2b$10$your-hashed-password-here",
            role: "SUPER_ADMIN",
        },
    });
    console.log("Created/updated admin user:", adminUser.email);
    const services = [
        {
            title: "Fire Fighting & Alarm Systems",
            slug: "fire-fighting-alarm-systems",
            description: "Comprehensive fire protection solutions including sprinklers, chemical agents, and alarm systems.",
            features: [
                "Wet, dry, and deluge sprinkler systems",
                "CO2 and FM200 chemical agents",
                "Foam suppression systems",
                "Manual fire suppression equipment",
                "Pump room design and installation",
                "Fire alarm systems integration",
            ],
            order: 1,
            status: "PUBLISHED",
        },
        {
            title: "Pipe Lines",
            slug: "pipe-lines",
            description: "Professional pipeline installation and maintenance for various industrial applications.",
            features: [
                "Compressed air pipeline networks",
                "Ammonia refrigeration piping",
                "Steam distribution systems",
                "Chilled water networks",
                "Carbon and stainless steel installations",
            ],
            order: 2,
            status: "PUBLISHED",
        },
        {
            title: "Fabrication & Maintenance",
            slug: "fabrication-maintenance",
            description: "Custom fabrication and maintenance services for industrial equipment.",
            features: [
                "Equipment fabrication and modification",
                "Lab tools and apparatus manufacturing",
                "Safety guard fabrication",
                "Platform and structure construction",
                "Fire pump refurbishment",
                "Valve maintenance and repair",
            ],
            order: 3,
            status: "PUBLISHED",
        },
        {
            title: "Engineering Solutions",
            slug: "engineering-solutions",
            description: "Professional engineering services for industrial systems and utilities.",
            features: [
                "Production line relocation",
                "Electrical panel design",
                "Utility maintenance",
                "Automation upgrades",
                "System optimization",
            ],
            order: 4,
            status: "PUBLISHED",
        },
        {
            title: "Vehicle Batteries",
            slug: "vehicle-batteries",
            description: "German vehicle batteries with comprehensive technical support.",
            features: [
                "German automotive battery technology",
                "Heavy-duty and commercial vehicle batteries",
                "Technical consultation and selection",
                "Installation and maintenance services",
            ],
            order: 5,
            status: "PUBLISHED",
        },
    ];
    for (const service of services) {
        await prisma.service.upsert({
            where: { slug: service.slug },
            update: service,
            create: service,
        });
    }
    console.log("Created/updated services");
    const milestones = [
        {
            year: 2016,
            title: "Relocation projects expansion",
            description: "Expanded relocation project capabilities",
            order: 1,
        },
        {
            year: 2018,
            title: "Pipeline erection services",
            description: "Started providing comprehensive pipeline installation services",
            order: 2,
        },
        {
            year: 2020,
            title: "Fire fighting systems and battery agency",
            description: "Established fire fighting division and became battery agency",
            order: 3,
        },
        {
            year: 2022,
            title: "Hospital fire fighting projects",
            description: "Completed multiple hospital fire protection projects",
            order: 4,
        },
        {
            year: 2024,
            title: "Integrated mega projects",
            description: "Started handling large-scale integrated industrial projects",
            order: 5,
        },
    ];
    for (const milestone of milestones) {
        const existing = await prisma.milestone.findFirst({
            where: { year: milestone.year },
        });
        if (existing) {
            await prisma.milestone.update({
                where: { id: existing.id },
                data: milestone,
            });
        }
        else {
            await prisma.milestone.create({
                data: milestone,
            });
        }
    }
    console.log("Created/updated milestones");
    const clients = [
        {
            name: "Pepsi",
            logo: "/clients/pepsi.svg",
            website: "https://pepsi.com",
            order: 1,
        },
        {
            name: "Henkel",
            logo: "/clients/henkel.svg",
            website: "https://henkel.com",
            order: 2,
        },
        {
            name: "Coca Cola",
            logo: "/clients/coca-cola.svg",
            website: "https://coca-cola.com",
            order: 3,
        },
        {
            name: "Suez Canal Authority",
            logo: "/clients/suez-canal.svg",
            website: "https://suezcanal.gov.eg",
            order: 4,
        },
        {
            name: "Lesaffre",
            logo: "/clients/lesaffre.svg",
            website: "https://lesaffre.com",
            order: 5,
        },
        {
            name: "Metro",
            logo: "/clients/metro.svg",
            website: "https://metro-eg.com",
            order: 6,
        },
        {
            name: "Mitsubishi",
            logo: "/clients/mitsubishi.svg",
            website: "https://mitsubishi.com",
            order: 7,
        },
    ];
    for (const client of clients) {
        const existing = await prisma.client.findFirst({
            where: { name: client.name },
        });
        if (existing) {
            await prisma.client.update({
                where: { id: existing.id },
                data: client,
            });
        }
        else {
            await prisma.client.create({
                data: client,
            });
        }
    }
    console.log("Created/updated clients");
    const pageContent = [
        {
            page: "home",
            section: "hero",
            content: {
                title: "Factory Egypt",
                subtitle: "Supplies & Industrial Services",
                description: "Your trusted partner for comprehensive industrial solutions since 2016",
            },
        },
        {
            page: "home",
            section: "intro",
            content: {
                heading: "Excellence in Industrial Services",
                text: "Factory Egypt delivers high-quality electromechanical solutions with a commitment to safety, efficiency, and customer satisfaction.",
            },
        },
        {
            page: "about",
            section: "history",
            content: {
                heading: "Our History",
                paragraphs: [
                    "Founded in 2016, Factory Egypt has grown from a small relocation company to a comprehensive industrial service provider.",
                    "Our journey has been marked by continuous improvement, innovation, and a commitment to excellence.",
                    "Over the years, we have built strong relationships with major industrial clients across Egypt.",
                ],
            },
        },
        {
            page: "contact",
            section: "info",
            content: {
                address: "Street.9 BLD 90 APRT 1 - First Floor, El Mokattam, Cairo, Egypt, 11571",
                phone: "+20 11 42287774",
                email: "info@factoryegypt.com",
                linkedin: "linkedin.com/company/factoryegypt",
            },
        },
    ];
    for (const content of pageContent) {
        const existing = await prisma.pageContent.findFirst({
            where: {
                page: content.page,
                section: content.section,
            },
        });
        if (existing) {
            await prisma.pageContent.update({
                where: { id: existing.id },
                data: content,
            });
        }
        else {
            await prisma.pageContent.create({
                data: content,
            });
        }
    }
    console.log("Created/updated page content");
    const seoSettings = [
        {
            page: "home",
            metaTitle: "Factory Egypt - Supplies & Industrial Services",
            metaDescription: "Leading industrial services company in Egypt offering fire fighting, pipeline installation, fabrication, engineering solutions, and vehicle batteries since 2016.",
            keywords: [
                "industrial services",
                "fire fighting",
                "pipelines",
                "fabrication",
                "engineering",
                "egypt",
            ],
        },
        {
            page: "services",
            metaTitle: "Industrial Services | Factory Egypt",
            metaDescription: "Professional industrial services including fire fighting systems, pipeline installation, fabrication, engineering solutions, and vehicle batteries.",
            keywords: [
                "industrial services cairo",
                "fire fighting systems",
                "pipeline installation",
                "industrial fabrication",
                "egypt engineering",
            ],
        },
        {
            page: "projects",
            metaTitle: "Industrial Projects | Factory Egypt",
            metaDescription: "Explore our portfolio of industrial projects including fire fighting, pipeline installation, and engineering solutions across various sectors.",
            keywords: [
                "industrial projects egypt",
                "fire fighting projects",
                "pipeline installation",
                "industrial engineering",
            ],
        },
        {
            page: "about",
            metaTitle: "About Factory Egypt | Industrial Services Company",
            metaDescription: "Learn about Factory Egypt, our history, mission, and commitment to excellence in industrial services since 2016.",
            keywords: [
                "about factory egypt",
                "industrial services company",
                "egypt engineering firm",
            ],
        },
        {
            page: "contact",
            metaTitle: "Contact Factory Egypt | Industrial Services",
            metaDescription: "Get in touch with Factory Egypt for your industrial service needs. Contact us today for fire fighting, pipeline, fabrication, and engineering solutions.",
            keywords: [
                "contact factory egypt",
                "industrial services contact",
                "egypt engineering company",
            ],
        },
    ];
    for (const seo of seoSettings) {
        await prisma.seoSettings.upsert({
            where: { page: seo.page },
            update: seo,
            create: seo,
        });
    }
    console.log("Created/updated SEO settings");
    console.log("Database seeded successfully!");
}
main()
    .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map