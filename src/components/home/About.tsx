import aboutImg from "../../img/Frame 17.png";
import CustomButton from "../elements/CustomButton";
import CustomText from "../elements/CustomText";
import Squiggle from "../elements/Squiggle";
import "./About.scss";

const About = () => {
  return (
    <section className="hero">
      <img
        src={aboutImg}
        alt="Jagoda Rezler przy biurku z laptopem"
        width={720}
        height={480}
        className="hero__img"
      />
      <div className="hero__side">
        <Squiggle shape="hero" className="hero__squiggle" />
        <div className="hero__text">
          <CustomText
            headerType="h1"
            fontSize="clamp(24px, 2.4vw, 32px)"
            fontWeight={500}
            className="mb-2"
          >
            CZEŚĆ, TU JAGODA
          </CustomText>
          <CustomText headerType="p" fontSize={18} fontWeight={300}>
            Na co dzień wspieram przedsiębiorców w budowaniu skutecznej
            obecności w social mediach.
          </CustomText>
          <CustomText headerType="p" fontSize={18} fontWeight={300}>
            Tworzę treści, które nie tylko dobrze wyglądają, ale też angażują i
            pomagają rozwijać biznes.
          </CustomText>
          <CustomButton to="/oferta" className="mt-4">
            Zobacz ofertę
          </CustomButton>
        </div>
      </div>
    </section>
  );
};

export default About;
