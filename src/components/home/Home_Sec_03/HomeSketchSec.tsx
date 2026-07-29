import React from "react";

type Props = {};

const HomeSketchSec = (props: Props) => {
 const cards = [
    {
      step: "01",
      title: "Wash The Pack",
      description: "Wash the pack before you use the batter.",
      img: "/img/steps/d-step-01.png",
    },
    {
      step: "02",
      title: "Keep In Cool",
      description: "Store under refrigeration between 0°C to 5°C to maintain freshness.",
      img: "/img/steps/d-step-02.png",
    },
    {
      step: "03",
      title: "Bring to Room Temperature",
      description:
        "Allow the batter to rest for 15–20 minutes. Do not heat or microwave it.",
      img: "/img/steps/d-step-03.png",
    },
    {
      step: "04",
      title: "Pour the Batter",
      description:
        "Pour directly onto a hot pan for dosa or into idli moulds for steaming.",
      img: "/img/steps/d-step-04.png",
    },
    {
      step: "05",
      title: "Cook Perfectly",
      description:
        "Cook until golden and crisp or steam soft, fluffy idlis to perfection.",
      img: "/img/steps/d-step-05.png",
    },
    {
      step: "06",
      title: "Serve Fresh",
      description:
        "Enjoy delicious homemade-style idlis and dosas with chutney and sambar.",
      img: "/img/steps/d-step-06.png",
    },
  ];

  return (
    <section className="py-14" id="how">
      {/* Heading */}
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            HOW TO USE
          </span>

          <h2 className="mt-4 text-4xl font-bold font-primary ">
            Preparing the Perfect Idly & Dosa
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Freshly fermented DoBa batter makes authentic South Indian breakfast
            simple. Follow these easy steps for soft idlis and crispy golden
            dosas.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-20 grid grid-cols-1 sm:gap-y-20 gap-y-10 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((step) => (
            <div
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <img
                src={step.img}
                alt={step.title}
                className="h-44 object-contain"
              />

              <h3 className="md:mt-8 mt-1 text-xl font-semibold">{step.title}</h3>

              <p className="mt-3 max-w-xs leading-7 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
    </section>
  );
};

export default HomeSketchSec;
