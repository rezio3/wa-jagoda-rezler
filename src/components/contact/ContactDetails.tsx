import { contact } from "../../data/site";
import CustomText from "../elements/CustomText";
import "./ContactDetails.scss";

const details = [
  { label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
  {
    label: "Telefon",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
  },
  { label: "Instagram", value: contact.instagram, href: contact.instagram },
  { label: "Facebook", value: contact.facebook, href: contact.facebook },
].filter(({ value }) => value || import.meta.env.DEV);

const ContactDetails = () =>
  details.length > 0 && (
    <dl className="contact-details">
      {details.map(({ label, value, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value ? (
              <a href={href}>{value.replace(/^https?:\/\/(www\.)?/, "")}</a>
            ) : (
              <CustomText fontSize={15} fontWeight={300}>
                [do uzupełnienia w src/data/site.ts]
              </CustomText>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );

export default ContactDetails;
