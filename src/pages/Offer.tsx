import { Fragment, useEffect } from "react";
import { useLocation } from "react-router";
import CtaSection from "../components/elements/CtaSection";
import PageIntro from "../components/elements/PageIntro";
import Section from "../components/elements/Section";
import Waves from "../components/elements/Waves";
import ServiceRow from "../components/offer/ServiceRow";
import { services } from "../data/services";
import { usePageTitle } from "../hooks/usePageTitle";

const Offer = () => {
  usePageTitle("Oferta");
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    // Klatka później, żeby wykonać się po ScrollToTop.
    const frame = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView()
    );
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <PageIntro title="Oferta">
        Możesz wybrać jedną rzecz albo połączyć kilka. Zakres i wycenę
        ustalamy indywidualnie.
      </PageIntro>
      <Section background="blue">
        {services.map((service, index) => (
          <Fragment key={service.id}>
            {index > 0 && <Waves className="my-5" />}
            <ServiceRow service={service} />
          </Fragment>
        ))}
      </Section>
      <CtaSection />
    </>
  );
};

export default Offer;
