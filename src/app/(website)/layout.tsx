import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/lib/seo/json-ld";

// Public pages are statically generated and refreshed in the background at
// most every 5 minutes (admin edits also call revalidatePath for instant updates).
export const revalidate = 300;

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      {/* Structured data belongs to the public site only, never the admin. */}
      <OrganizationJsonLd />
      <WebSiteJsonLd />
    </>
  );
}
