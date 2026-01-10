import Script from "next/script";

interface OrganizationSchema {
  name: string;
  url: string;
  logo?: string;
  description?: string;
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressCountry?: string;
  };
  contactPoint?: {
    telephone?: string;
    email?: string;
  };
  sameAs?: string[];
}

interface LocalBusinessSchema extends OrganizationSchema {
  priceRange?: string;
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function OrganizationJsonLd({ data }: { data: OrganizationSchema }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: data.name,
    url: data.url,
    logo: data.logo,
    description: data.description,
    address: data.address && {
      "@type": "PostalAddress",
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressCountry: data.address.addressCountry,
    },
    contactPoint: data.contactPoint && {
      "@type": "ContactPoint",
      telephone: data.contactPoint.telephone,
      email: data.contactPoint.email,
      contactType: "customer service",
    },
    sameAs: data.sameAs,
  };

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessJsonLd({ data }: { data: LocalBusinessSchema }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: data.name,
    url: data.url,
    image: data.logo,
    description: data.description,
    priceRange: data.priceRange || "$$",
    address: data.address && {
      "@type": "PostalAddress",
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressCountry: data.address.addressCountry,
    },
    telephone: data.contactPoint?.telephone,
    email: data.contactPoint?.email,
    sameAs: data.sameAs,
  };

  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
