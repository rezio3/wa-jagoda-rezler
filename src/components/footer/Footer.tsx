import { NavLink } from "react-router";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import { contact, navLinks } from "../../data/site";
import footerWaves from "../../img/footerWaves.svg";
import CustomText from "../elements/CustomText";
import Header from "../elements/Header";
import SectionWrapper from "../elements/SectionWrapper";
import "./Footer.scss";

const socials = [
  { name: "Facebook", url: contact.facebook, Icon: FacebookIcon },
  { name: "Instagram", url: contact.instagram, Icon: InstagramIcon },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      <SectionWrapper className="site-footer__content">
        <Header />
        <div className="site-footer__links">
          <ul className="site-footer__nav">
            {navLinks.map(({ txt, link }) => (
              <li key={link}>
                <NavLink to={link} className="nav-link-item">
                  {txt}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="site-footer__socials">
            {socials.map(({ name, url, Icon }) =>
              url ? (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                >
                  <Icon />
                </a>
              ) : (
                import.meta.env.DEV && (
                  <span key={name} title={`Uzupełnij link: ${name}, src/data/site.ts`}>
                    <Icon opacity={0.35} />
                  </span>
                )
              )
            )}
          </div>
        </div>
      </SectionWrapper>
      <img src={footerWaves} alt="" className="site-footer__waves" />
      <div className="site-footer__legal">
        <CustomText headerType="p" fontSize={12}>
          &#169; {new Date().getFullYear()}, Domigrafikuje
        </CustomText>
        <CustomText headerType="p" fontSize={12}>
          Developed by Jakub Rezler Frontend Services
        </CustomText>
      </div>
    </footer>
  );
};

export default Footer;
