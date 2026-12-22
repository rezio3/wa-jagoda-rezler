import type { ComponentProps, ReactNode } from "react";
import CustomText from "./CustomText";
import SectionWrapper from "./SectionWrapper";
import Squiggle from "./Squiggle";
import "./PageIntro.scss";

type PageIntroProps = {
  title: string;
  children: ReactNode;
  shape?: ComponentProps<typeof Squiggle>["shape"];
};

const PageIntro: React.FC<PageIntroProps> = ({
  title,
  children,
  shape = "meander",
}) => (
  <div className="page-intro">
    <Squiggle shape={shape} className="page-intro__squiggle" />
    <SectionWrapper maxWidth="1100px">
      <div className="page-intro__text">
        <CustomText
          headerType="h1"
          fontSize="clamp(28px, 4vw, 40px)"
          letterSpacing={3}
          lineHeight="1.2"
        >
          {title}
        </CustomText>
        <CustomText headerType="p" fontSize={18} fontWeight={300}>
          {children}
        </CustomText>
      </div>
    </SectionWrapper>
  </div>
);

export default PageIntro;
