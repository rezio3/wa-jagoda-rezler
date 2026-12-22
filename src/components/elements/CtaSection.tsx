import CustomButton from "./CustomButton";
import CustomText from "./CustomText";
import SectionWrapper from "./SectionWrapper";
import "./CtaSection.scss";

const CtaSection = () => (
  <section className="cta-section">
    <SectionWrapper maxWidth="910px" className="cta-section__content">
      <div>
        <CustomText headerType="h2" fontSize={23}>
          Porozmawiajmy o Twoich social mediach
        </CustomText>
        <CustomText headerType="p" fontSize={18} fontWeight={300}>
          Napisz, czego potrzebujesz, a zastanowimy się, od czego zacząć.
        </CustomText>
      </div>
      <CustomButton to="/kontakt">Napisz do mnie</CustomButton>
    </SectionWrapper>
  </section>
);

export default CtaSection;
