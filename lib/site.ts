export const site = {
  name: "Paula Alves",
  profession: "Nutricionista",
  title: "Paula Alves | Nutricionista em Belém e online",
  // WhatsApp extraído do link da bio do Instagram (@nutribypaula):
  // https://bit.ly/paulaalvesnutri redireciona para wa.me/5591981648470.
  phone: "5591981648470",
  displayPhone: "+55 91 98164-8470",
  contactUrl: "https://api.whatsapp.com/send?phone=5591981648470",
  instagram: "https://www.instagram.com/nutribypaula/",
  instagramHandle: "@nutribypaula",
  description:
    "Paula Alves, nutricionista em Belém (PA) e online (CRN7 20637). Acompanhamento para construir um corpo funcional e se sentir bem de verdade consigo mesma, com autonomia alimentar e um processo leve e duradouro.",
};

export function bookingLink(kind: "presencial" | "online" | "geral" = "geral") {
  const messages = {
    presencial:
      "Oii, gostaria de saber mais sobre o programa acompanhamento presencial em Belém!",
    online:
      "Oii, gostaria de saber mais sobre o programa acompanhamento online!",
    geral: "Oii, gostaria de saber mais sobre o programa acompanhamento!",
  };
  return `${site.contactUrl}&text=${encodeURIComponent(messages[kind])}`;
}
