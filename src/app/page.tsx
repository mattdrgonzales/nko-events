import { StickyNav } from "@/components/layout/sticky-nav";
import { Hero } from "@/components/sections/hero";
import { EventGallery } from "@/components/sections/event-gallery";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { Testimonial } from "@/components/sections/testimonial";
import { ServiceArea } from "@/components/sections/service-area";
import { FAQ } from "@/components/sections/faq";
import { QuoteForm } from "@/components/sections/quote-form";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/shared/structured-data";
import { MotionProvider } from "@/components/shared/motion-provider";

export default function Home() {
  return (
    <MotionProvider>
      <StructuredData />
      <StickyNav />
      <main>
        <Hero />
        <EventGallery />
        <Services />
        <WhyUs />
        <Testimonial />
        <ServiceArea />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
    </MotionProvider>
  );
}
