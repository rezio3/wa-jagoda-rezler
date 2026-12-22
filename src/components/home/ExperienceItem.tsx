import CustomText from "../elements/CustomText";
import Waves from "../elements/Waves";
import "./ExperienceItem.scss";

type ExperienceItemProps = {
  text: string;
  img: string;
  isLast: boolean;
};

const ExperienceItem: React.FC<ExperienceItemProps> = ({
  text,
  img,
  isLast,
}) => {
  return (
    <>
      <div className="experience-item">
        <img src={img} alt="" className="experience-item__icon" />
        <CustomText headerType="p" fontSize={18} fontWeight={300}>
          {text}
        </CustomText>
      </div>
      {!isLast && <Waves className="my-5" />}
    </>
  );
};

export default ExperienceItem;
