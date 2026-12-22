"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para começar?",
    answer:
      "Chame no WhatsApp pelo botão desta página, conte o seu momento e o que busca com o acompanhamento. A partir daí, vocês combinam o melhor formato.",
  },
  {
    question: "Quais são os focos da Paula?",
    answer:
      "Construir um corpo funcional e se sentir bem de verdade consigo mesma, com autonomia alimentar e um processo leve e duradouro.",
  },
  {
    question: "Onde é o atendimento?",
    answer:
      "Presencial em Belém (PA) e também online. Endereço, horários e formato são combinados no agendamento.",
  },
  {
    question: "Como é o programa de acompanhamento?",
    answer:
      "É o acompanhamento nutricional dela, presencial em Belém ou online. Formato, frequência e demais detalhes são combinados diretamente no WhatsApp.",
  },
  {
    question: "Onde encontro a Paula no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>, com conteúdos sobre autonomia alimentar, rotina e um processo leve e duradouro.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
