import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProductCategories } from "@/components/sections/ProductCategories";
import { HomeDelivery } from "@/components/sections/HomeDelivery";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { GoogleMapSection } from "@/components/sections/GoogleMap";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <ProductCategories />
        <HomeDelivery />
        <GoogleReviews />
        <Testimonials />
        <FAQ />
        <Gallery />
        <Contact />
        <GoogleMapSection />
      </main>
      <Footer />
    </>
  );
}
