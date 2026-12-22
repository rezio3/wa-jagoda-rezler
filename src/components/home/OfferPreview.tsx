import { Link } from "react-router";
import { services } from "../../data/services";
import CustomText from "../elements/CustomText";
import Section from "../elements/Section";
import "./OfferPreview.scss";

const OfferPreview = () => (
  <Section title="W czym mogę pomóc">
    <ul className="offer-preview">
      {services.map(({ id, name, short }) => (
        <li key={id}>
          <CustomText headerType="h3" fontSize={20} fontWeight={500}>
            <Link to={`/oferta#${id}`}>{name}</Link>
          </CustomText>
          <CustomText headerType="p" fontSize={18} fontWeight={300}>
            {short}
          </CustomText>
        </li>
      ))}
    </ul>
  </Section>
);

export default OfferPreview;
