import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Corpo funcional", detail: "Construir um corpo funcional e se sentir bem de verdade consigo mesma, com um olhar para a sua rotina e para o seu momento.", Icon: LeafIcon },
  { title: "Autonomia alimentar", detail: "Aprender a fazer escolhas com liberdade e consciência, sem depender de uma dieta com prazo de validade.", Icon: MotionIcon },
  { title: "Processo leve e duradouro", detail: "Sem 8 ou 80: um caminho pensado para continuar, respeitando a sua vida social e o que faz sentido para você.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Mais que uma<br /><em>dieta nova.</em></h2>
          <p className={styles.note} data-reveal>No acompanhamento da Paula, o cuidado vai além do plano: é um processo para construir autonomia alimentar e seguir com leveza, um passo de cada vez.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
