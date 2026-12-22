import ContactDetails from "../components/contact/ContactDetails";
import ContactForm from "../components/contact/ContactForm";
import PageIntro from "../components/elements/PageIntro";
import Section from "../components/elements/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import "./Contact.scss";

const Contact = () => {
  usePageTitle("Kontakt");
  return (
    <>
      <PageIntro title="Kontakt" shape="loop">
        Napisz kilka słów o swojej marce i o tym, w czym mogę pomóc.
      </PageIntro>
      <Section background="blue" maxWidth="1100px">
        <div className="contact-page">
          <ContactForm />
          <ContactDetails />
        </div>
      </Section>
    </>
  );
};

export default Contact;
