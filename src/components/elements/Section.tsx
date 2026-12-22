import type { ReactNode } from "react";
import CustomText from "./CustomText";
import SectionWrapper from "./SectionWrapper";
import "./Section.scss";

type SectionProps = {
  children: ReactNode;
  title?: string;
  background?: "blue" | "white";
  maxWidth?: string;
};

const Section: React.FC<SectionProps> = ({
  children,
  title,
  background = "white",
  maxWidth = "910px",
}) => (
  <section className={`page-section page-section--${background}`}>
    <SectionWrapper maxWidth={maxWidth}>
      {title && (
        <CustomText
          headerType="h2"
          fontSize={23}
          className="mb-5 text-center text-uppercase"
        >
          {title}
        </CustomText>
      )}
      {children}
    </SectionWrapper>
  </section>
);

export default Section;
