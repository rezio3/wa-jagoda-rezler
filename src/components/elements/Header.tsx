import { Link } from "react-router";
import CustomText from "./CustomText";
import "./Header.scss";

const Header = () => {
  return (
    <Link to="/" className="site-logo" aria-label="Jagoda Rezler, strona główna">
      <CustomText fontSize={24} letterSpacing={3.5}>
        JAGODA REZLER
      </CustomText>
      <CustomText
        fontSize={14}
        letterSpacing={2}
        fontFamily="Playfair Display, serif"
      >
        wirtualna asystentka
      </CustomText>
    </Link>
  );
};

export default Header;
