import type { ReactNode } from "react";
import { Link } from "react-router";
import "./CustomButton.scss";

type CustomButtonProps = {
  children: ReactNode;
  className?: string;
  /** Ścieżka podstrony. Bez niej renderuje się zwykły przycisk submit. */
  to?: string;
};

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  className = "",
  to,
}) => {
  const classes = `custom-button ${className}`;
  return to ? (
    <Link to={to} className={classes}>
      {children}
    </Link>
  ) : (
    <button type="submit" className={classes}>
      {children}
    </button>
  );
};

export default CustomButton;
