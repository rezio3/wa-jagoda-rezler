import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { services } from "../../data/services";
import { contact } from "../../data/site";
import CustomButton from "../elements/CustomButton";
import "./ContactForm.scss";

/** Strona nie ma backendu, więc formularz otwiera gotowy e-mail w programie pocztowym. */
const ContactForm = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const preselected = services.find(
    ({ id }) => id === searchParams.get("usluga")
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contact.email) {
      setStatus("Formularz nie jest jeszcze aktywny. Zajrzyj tu wkrótce.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const subject = `Zapytanie: ${data.get("topic")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus(
      `Wiadomość powinna otworzyć się w Twoim programie pocztowym. Wyślij ją stamtąd. Jeśli nic się nie otworzyło, napisz na ${contact.email}.`
    );
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Imię
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Temat
        <select name="topic" defaultValue={preselected?.name}>
          <option>Współpraca</option>
          {services.map(({ id, name }) => (
            <option key={id}>{name}</option>
          ))}
        </select>
      </label>
      <label>
        Wiadomość
        <textarea name="message" rows={6} required />
      </label>
      <CustomButton>Przygotuj e-mail</CustomButton>
      <p role="status" className="m-0">
        {status}
      </p>
    </form>
  );
};

export default ContactForm;
