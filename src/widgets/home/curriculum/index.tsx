import { cx } from "class-variance-authority";
import Link from "next/link";

export function CurriculumHome() {
  return (
    <section
      className={cx([
        "container mt-20 mb-10 p-16 flex items-center justify-between",
        "bg-blue-600 rounded-3xl max-xl:rounded-none max-xl:mb-0",
        "max-md:flex-col max-md:gap-8 max-md:py-12",
      ])}
    >
      <strong
        className={cx([
          "max-w-[400px] text-4xl",
          "max-lg:text-3xl max-lg:max-w-[300px]",
          "max-md:text-2xl max-md:max-w-full max-md:text-center",
        ])}
      >
        Faça o download do meu currículo.
      </strong>

      <Link
        href="/files/curriculo.pdf"
        target="_blank"
        className={cx([
          "h-12 px-8 bg-white centralize rounded-full",
          "text-blue-600 font-semibold transition-colors",
          "hover:text-white hover:bg-blue-950",
          "",
        ])}
      >
        Baixar currículo
      </Link>
    </section>
  );
}
