import "./Squiggle.scss";

/** Ten sam zawijas, który jest na zdjęciu. */
const shapes = {
  /* Zaczyna się dokładnie tam, gdzie linia ze zdjęcia dochodzi do krawędzi. */
  hero: {
    viewBox: "0 0 720 480",
    d: "M0 133C70 137 60 36 130 36C200 36 190 68 260 68C330 68 320 28 400 28C500 28 480 120 560 130C640 140 620 230 580 270C540 310 560 390 640 380C700 372 690 330 740 320",
  },
  meander: {
    viewBox: "0 0 600 320",
    d: "M40 340C40 250 150 270 150 200C150 130 50 150 60 90C70 30 190 30 220 90C250 150 200 230 270 250C350 272 380 200 340 150C300 100 330 40 400 40C480 40 480 120 450 160C420 200 470 270 530 240C580 215 560 140 620 130",
  },
  loop: {
    viewBox: "0 0 600 320",
    d: "M150 -20C150 60 60 40 60 120C60 200 170 190 200 130C230 70 320 60 330 130C340 200 240 210 260 270C280 320 390 310 410 240C430 170 380 110 440 70C500 30 560 90 530 150C500 210 540 260 620 250",
  },
};

type SquiggleProps = {
  shape: keyof typeof shapes;
  className?: string;
};

const Squiggle: React.FC<SquiggleProps> = ({ shape, className = "" }) => (
  <svg
    className={`squiggle ${className}`}
    viewBox={shapes[shape].viewBox}
    aria-hidden="true"
  >
    <path d={shapes[shape].d} pathLength={1} />
  </svg>
);

export default Squiggle;
