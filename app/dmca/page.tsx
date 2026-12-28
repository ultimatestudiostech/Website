import { LegalDoc } from "@/components/legal/LegalDoc";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getSite, getSiteUrl } from "@/lib/cms/store";

const UPDATED = "December 28, 2026";

export const revalidate = 3600;

export async function generateMetadata() {
  return buildMetadata({
    title: "DMCA & Copyright Policy",
    description:
      "How Ultimate Cineverse handles copyright, image credits and takedown requests under the DMCA.",
    pathname: "/dmca"
  });
}

export default async function DmcaPage() {
  const site = await getSite();
  const email = site.contact.email;
  const siteUrl = getSiteUrl();

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "DMCA & Copyright Policy", item: `${siteUrl}/dmca` }
    ]
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <LegalDoc title="DMCA & Copyright Policy" updated={UPDATED}>
        <p>
          Ultimate Cineverse respects the intellectual property rights of others and expects
          the same in return. Our reviews and guides are original editorial work. Film titles,
          posters and stills referenced in reviews remain the property of their respective
          studios and rights holders and are used for criticism, review and commentary.
        </p>
        <h2>Image credits</h2>
        <p>
          Every article shows image credits. Photographs sourced from Wikimedia Commons are
          used under their stated Creative Commons or public-domain licences, with the
          photographer and licence named. Studio key art, where used in a review, is credited
          to the studio. Original artwork is labelled as such.
        </p>
        <h2>Takedown requests</h2>
        <p>
          If you believe material on this site infringes your copyright, send a notice to{" "}
          <a href={`mailto:${email}`}>{email}</a> including: identification of the copyrighted
          work, the URL of the material in question, your contact details, a statement that
          you have a good-faith belief the use is not authorised, and a statement that the
          information in your notice is accurate. We review complete notices promptly and
          remove or disable access to material that infringes.
        </p>
        <h2>Counter-notices</h2>
        <p>
          If material you posted was removed and you believe this was a mistake, you may send
          a counter-notice to the same address with your contact details and consent to
          jurisdiction as required by the DMCA.
        </p>
      </LegalDoc>
    </>
  );
}
