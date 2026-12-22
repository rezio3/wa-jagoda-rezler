export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    id: "rolki",
    name: "Rolki",
    short: "Od pomysłu i scenariusza po gotowy, zmontowany film.",
    description:
      "Krótkie filmy, które pokazują Twoją markę w ruchu. Mogę zająć się całością albo tylko montażem materiału, który już masz.",
    includes: ["pomysł i scenariusz", "nagranie", "montaż"],
  },
  {
    id: "grafiki-i-relacje",
    name: "Grafiki i relacje",
    short: "Spójne posty i relacje, które zachęcają do reakcji.",
    description:
      "Grafiki utrzymane w stylu Twojej marki i relacje, dzięki którym odbiorcy zostają z Tobą na dłużej.",
    includes: [
      "grafiki do postów i karuzel",
      "angażujące relacje",
      "spójny wygląd profilu",
    ],
  },
  {
    id: "plan-tresci",
    name: "Plan treści",
    short: "Research i harmonogram, żeby każdy post miał swój cel.",
    description:
      "Sprawdzam, co interesuje Twoich odbiorców, i układam z tego konkretny plan. Wiesz, co publikujesz, kiedy i po co.",
    includes: ["research tematów", "plan publikacji", "teksty i scenariusze"],
  },
  {
    id: "kontakt-z-odbiorcami",
    name: "Kontakt z odbiorcami",
    short: "Szybkie i jasne odpowiedzi na wiadomości i komentarze.",
    description:
      "Korzystam z doświadczenia w obsłudze klienta i dbam o to, żeby nikt nie czekał na odpowiedź, a rozmowa brzmiała jak Twoja marka.",
    includes: ["odpowiedzi na wiadomości", "odpowiedzi na komentarze"],
  },
];
