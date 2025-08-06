import { cx } from "class-variance-authority";
import { TechnologiesHome } from "../technologies";

export function SummaryHome() {
  return (
    <section
      className={cx([
        "container py-20 flex items-stretch justify-between",
        "max-xl:flex-col max-xl:items-start max-xl:gap-10",
        "max-xl:pb-10 max-lg:items-center",
      ])}
    >
      <div className="w-fit">
        <div className="flex item-center gap-3 max-lg:justify-center">
          <strong className="text-2xl font-black max-lg:text-center">
            Bem vindo ao meu portfólio
          </strong>
          <span className="animate-wave pb-2 text-3xl leading-[0.5]">👋</span>
        </div>
        <p className="mt-4 text-lg max-lg:text-center">
          Explore meus projetos e habilidades que podem impulsionar seu negócio.
        </p>
      </div>

      <TechnologiesHome />
    </section>
  );
}
