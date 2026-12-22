import CtaSection from "../components/elements/CtaSection";
import CustomText from "../components/elements/CustomText";
import PageIntro from "../components/elements/PageIntro";
import Section from "../components/elements/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import "./ContentCreator.scss";

const ContentCreator = () => {
  usePageTitle("Content creator");
  return (
    <>
      <PageIntro title="Content creator" shape="loop">
        Tworzę rolki, grafiki i relacje. Za każdą publikacją stoi research i
        plan, a nie przypadek.
      </PageIntro>
      <Section title="Jak powstają treści" background="blue">
        <ol className="process">
          {steps.map(({ name, txt }) => (
            <li key={name}>
              <div>
                <CustomText headerType="h3" fontSize={20} fontWeight={500}>
                  {name}
                </CustomText>
                <CustomText headerType="p" fontSize={18} fontWeight={300}>
                  {txt}
                </CustomText>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CtaSection />
    </>
  );
};

export default ContentCreator;

const steps = [
  {
    name: "Research",
    txt: "Poznaję Twoją markę i sprawdzam, czego szukają Twoi odbiorcy.",
  },
  {
    name: "Plan",
    txt: "Wybieram tematy i formaty, a potem układam je w harmonogram publikacji.",
  },
  {
    name: "Scenariusz",
    txt: "Rozpisuję ujęcia i teksty, żeby nagranie poszło sprawnie.",
  },
  {
    name: "Nagranie i montaż",
    txt: "Nagrywam materiał i składam z niego dynamiczną rolkę.",
  },
  {
    name: "Grafiki i relacje",
    txt: "Przygotowuję oprawę graficzną i relacje, które uzupełniają publikację.",
  },
];
