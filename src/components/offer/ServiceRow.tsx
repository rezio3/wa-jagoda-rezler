import { Link } from "react-router";
import type { Service } from "../../data/services";
import CustomText from "../elements/CustomText";
import "./ServiceRow.scss";

const ServiceRow = ({ service }: { service: Service }) => (
  <article id={service.id} className="service-row">
    <CustomText headerType="h2" fontSize={23}>
      {service.name}
    </CustomText>
    <div className="service-row__details">
      <CustomText headerType="p" fontSize={18} fontWeight={300}>
        {service.description}
      </CustomText>
      <ul>
        {service.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link
        to={`/kontakt?usluga=${service.id}`}
        aria-label={`Zapytaj o wycenę: ${service.name}`}
      >
        Zapytaj o wycenę
      </Link>
    </div>
  </article>
);

export default ServiceRow;
