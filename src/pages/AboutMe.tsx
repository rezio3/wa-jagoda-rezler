import CtaSection from "../components/elements/CtaSection";
import CustomButton from "../components/elements/CustomButton";
import CustomText from "../components/elements/CustomText";
import PageIntro from "../components/elements/PageIntro";
import Section from "../components/elements/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import aboutImg from "../img/Frame 17.png";
import "./AboutMe.scss";

const AboutMe = () => {
  usePageTitle("O mnie");
  return (
    <>
      <PageIntro title="O mnie">
        Jestem Jagoda, wirtualna asystentka. Pomagam przedsiębiorcom prowadzić
        social media, na które sami nie mają czasu.
      </PageIntro>
      <Section background="blue" maxWidth="1100px">
        <div className="about-me">
          <img src={aboutImg} alt="Jagoda Rezler przy biurku z laptopem" />
          <div className="about-me__text">
            <CustomText headerType="h2" fontSize={23}>
              Kreatywność i dobra organizacja
            </CustomText>
            <CustomText headerType="p" fontSize={18} fontWeight={300}>
              Lubię cały proces: szukanie tematów, układanie planu, pisanie
              scenariuszy, nagrywanie i montaż. Dzięki temu widzę, jak
              pojedyncza rolka czy grafika pasuje do całości.
            </CustomText>
            <CustomText headerType="p" fontSize={18} fontWeight={300}>
              Praca w obsłudze klienta nauczyła mnie słuchać i odpowiadać
              konkretnie. Tak samo podchodzę do współpracy: mówię jasno, co
              robię i na jakim etapie jesteśmy.
            </CustomText>
            <CustomButton to="/content-creator" className="mt-3">
              Zobacz, jak pracuję
            </CustomButton>
          </div>
        </div>
      </Section>
      <Section title="Co jest dla mnie ważne" maxWidth="1100px">
        <div className="about-me__values">
          {values.map(({ name, txt }) => (
            <div key={name}>
              <CustomText
                headerType="h3"
                fontSize={24}
                fontFamily="Playfair Display, serif"
                className="mb-2"
              >
                {name}
              </CustomText>
              <CustomText headerType="p" fontSize={18} fontWeight={300}>
                {txt}
              </CustomText>
            </div>
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
};

export default AboutMe;

const values = [
  {
    name: "Estetyka",
    txt: "Dopracowany wygląd to pierwszy powód, dla którego ktoś zatrzyma się przy Twoim poście.",
  },
  {
    name: "Spójność",
    txt: "Kolory, język i tematy powinny do siebie pasować, żeby odbiorcy od razu rozpoznali Twoją markę.",
  },
  {
    name: "Autentyczność",
    txt: "Treści mają brzmieć jak Ty. Na tym buduje się prawdziwe relacje z odbiorcami.",
  },
];
