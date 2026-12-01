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
    <section
      id="about"
      className="about-scene relative z-2 scroll-mt-24 px-(--scene-gutter) pb-20 lg:pb-30"
      aria-labelledby="about-title"
    >
      <div className="about-scene__intro mx-auto grid max-w-360 grid-cols-1 content-start items-start gap-7">
        <div data-about-reveal>
          <h2
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance"
            id="about-title"
          >
            Наши преимущества
          </h2>
        </div>
        <p
          className="text-text-secondary max-w-80 text-base/[1.6] lg:max-w-100 lg:text-[clamp(16px,1.4vw,20px)]"
          data-about-reveal
        >
          Тату-салон Neon Tattoo в Кишинёве, индивидуальные эскизы и обучение.
          <span className="text-foreground mt-5 block">Каждый проект начинается с вашей идеи.</span>
        </p>
      </div>

      <div className="about-scene__details bg-background relative mx-auto grid max-w-360 grid-cols-1 items-start gap-14">
        <div className="grid gap-7 min-[480px]:gap-8 min-[480px]:max-lg:grid-cols-2">
          {principles.map(({ title, description }) => (
            <div key={title}>
              <h3 className="text-primary mb-2.5 text-sm/normal font-semibold">{title}</h3>
              <p className="text-text-secondary max-w-[48ch] text-[15px]/[1.7]">{description}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 items-start gap-3 lg:gap-5">
          <div className="relative aspect-3/4 overflow-hidden rounded-lg">
            <Image
              src="/images/about-neon-tattoo-studio-1.webp"
              alt="Девушка с тату на плече и руке"
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 45vw, 30vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-12 aspect-3/4 overflow-hidden rounded-lg lg:mt-22">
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
