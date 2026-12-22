import expIcon1 from "../../img/exp-icon-1.svg";
import expIcon2 from "../../img/exp-icon-2.svg";
import expIcon3 from "../../img/exp-icon-3.svg";
import Section from "../elements/Section";
import ExperienceItem from "./ExperienceItem";

const ExperienceSection = () => {
  return (
    <Section title="Doświadczenie" background="blue">
      {experienceItems.map((expItem, index) => (
        <ExperienceItem
          key={expItem.txt}
          text={expItem.txt}
          img={expItem.img}
          isLast={index === experienceItems.length - 1}
        />
      ))}
    </Section>
  );
};

export default ExperienceSection;

const experienceItems = [
  {
    img: expIcon1,
    txt: "Mam doświadczenie w researchu, planowaniu contentu i pisaniu scenariuszy, a także w nagrywaniu i montażu rolek, tworzeniu grafik oraz angażujących relacji. Wiem, jak połączyć kreatywność z analizą i strategią!",
  },
  {
    img: expIcon2,
    txt: "Dzięki pracy w obsłudze klienta wiem też, jak ważna jest szybka, jasna i profesjonalna komunikacja – i właśnie to staram się wnosić do każdej współpracy.",
  },
  {
    img: expIcon3,
    txt: "W pracy cenię sobie estetykę, spójność i autentyczność. Wierzę, że dobrze zaprojektowane treści potrafią zbudować nie tylko rozpoznawalność, ale też prawdziwe relacje z odbiorcami.",
  },
];
