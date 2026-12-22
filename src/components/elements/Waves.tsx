import wavesImg from "../../img/waves.svg";
import "./Waves.scss";

const Waves = ({ className = "" }: { className?: string }) => (
  <img src={wavesImg} alt="" className={`waves ${className}`} />
);

export default Waves;
