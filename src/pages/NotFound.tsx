import CustomButton from "../components/elements/CustomButton";
import PageIntro from "../components/elements/PageIntro";
import SectionWrapper from "../components/elements/SectionWrapper";
import { usePageTitle } from "../hooks/usePageTitle";

const NotFound = () => {
  usePageTitle("Nie ma takiej strony");
  return (
    <>
      <PageIntro title="Nie ma takiej strony">
        Adres jest nieprawidłowy albo strona została przeniesiona.
      </PageIntro>
      <SectionWrapper maxWidth="1100px" className="pb-5">
        <CustomButton to="/">Wróć na stronę główną</CustomButton>
      </SectionWrapper>
    </>
  );
};

export default NotFound;
