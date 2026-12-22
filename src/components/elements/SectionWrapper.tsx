import type { CSSProperties, ReactNode } from "react";
import "./SectionWrapper.scss";

type SectionWrapperProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxWidth?: string;
};

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = "",
  style,
  maxWidth = "1300px",
}) => {
  return (
    <div
      className={`section-wrapper ${className}`}
      style={{ ...style, maxWidth: maxWidth }}
    >
      {children}
    </div>
  );
};

export default SectionWrapper;
