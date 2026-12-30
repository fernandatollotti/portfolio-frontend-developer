const PHONE = "5511951040817";

/** One message per origin, so each conversation shows which page it came from. */
export const whatsappMessages = {
  home: "Olá, Fernanda! Vi seu portfólio e gostaria de conversar sobre um projeto ou oportunidade.",
  service: (title: string) =>
    `Olá, Fernanda! Vi a página "${title}" no seu site e gostaria de pedir um orçamento.`,
  tips: "Olá, Fernanda! Estava lendo as Dicas do seu site e gostaria de conversar.",
  article: (title: string) =>
    `Olá, Fernanda! Li a dica "${title}" no seu site e gostaria de conversar.`,
  diary: "Olá, Fernanda! Estava lendo o Diário Dev e gostaria de conversar.",
  diaryTerm: "Olá, Fernanda! Vi o Diário Dev e queria entender um termo: ",
  diaryEntry: (title: string) =>
    `Olá, Fernanda! Li "${title}" no Diário Dev e gostaria de conversar.`,
};

export function whatsappUrl(message: string = whatsappMessages.home): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}
