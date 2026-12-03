import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import MenuSection from "@/components/site/MenuSection";
import Equipment from "@/components/site/Equipment";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import BackToTop from "@/components/site/BackToTop";
import { menuCategories, site } from "@/lib/data";

/** دادهٔ ساختاریافته برای موتورهای جست‌وجو */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.nameFa,
  alternateName: site.nameEn,
  slogan: site.slogan,
  telephone: "+98-51-3514-3670",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressCountry: "IR",
  },
  servesCuisine: ["Coffee", "Herbal Tea"],
  paymentAccepted: "Cashless, Cash",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "08:00",
      closes: "23:00",
    },
  ],
  sameAs: [site.instagramUrl],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection />
        <Equipment />
        <Contact />
      </main>
      <Footer />
      <BackToTop />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* منوی کامل برای موتورهای جست‌وجو */}
      <div className="sr-only">
        <h2>منوی کامل کافی‌شاپ گندم (تومان)</h2>
        {menuCategories.map((c) => (
          <section key={c.id}>
            <h3>{`${c.fa} (${c.en})`}</h3>
            <ul>
              {c.items.map((it) => (
                <li key={it.name}>{`${it.name}: ${it.price} هزار تومان`}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
