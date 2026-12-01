import Image from "next/image";

const principles = [
  {
    title: "Наш подход",
    description:
      "Мы работаем с идеями, а не шаблонами. Каждый проект начинается с диалога и понимания того, что действительно подходит именно вам.",
  },
  {
    title: "Опыт и практика",
    description:
      "За нашими работами стоит реальный опыт, уверенная техника и постоянное развитие в современных стилях татуировки.",
  },
  {
    title: "Честная стоимость",
    description:
      "Мы предлагаем понятные и обоснованные цены без скрытых доплат, вы заранее понимаете результат и стоимость работы.",
  },
  {
    title: "Внимание к деталям",
    description:
      "Форма, композиция, линии и пропорции, мы уделяем внимание мелочам, которые в итоге создают цельную и гармоничную работу.",
  },
];

export const About = () => {
  return (
    <section id="about" className="about-scene" aria-labelledby="about-title">
      <div className="about-scene__intro">
        <div className="about-scene__heading" data-about-reveal>
          <h2 id="about-title">
            Наши
            <br />
            преимущества
          </h2>
        </div>
        <p className="about-scene__lead" data-about-reveal>
          Тату-салон Neon Tattoo в Кишинёве, индивидуальные эскизы и обучение.
          <span>Каждый проект начинается с вашей идеи.</span>
        </p>
      </div>

      <div className="about-scene__details">
        <div className="about-scene__principles">
          {principles.map(({ title, description }) => (
            <div key={title} className="about-principle">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className="about-scene__photos">
          <div className="about-scene__photo">
            <Image
              src="/images/about-neon-tattoo-studio-1.webp"
              alt="Девушка с тату на плече и руке"
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 45vw, 30vw"
              className="object-cover"
            />
          </div>
          <div className="about-scene__photo about-scene__photo--offset">
            <Image
              src="/images/about-neon-tattoo-studio-2.webp"
              alt="Мужчина с тату на груди"
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 45vw, 30vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
