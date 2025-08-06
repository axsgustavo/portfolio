import { cx } from "class-variance-authority";
import { projects } from "./data";
import Image from "next/image";

export function ProjectsHome() {
  return (
    <section className="container pt-20 pb-20">
      <strong className="block mb-16 text-lg font-semibold max-lg:text-center">
        Outros projetos:
      </strong>
      <ul
        className={cx([
          "flex gap-6 justify-between",
          "max-lg:grid max-lg:grid-cols-2 max-lg:gap-y-20",
          "max-sm:grid-cols-1 max-sm:gap-y-10",
        ])}
      >
        {projects.map((item) => (
          <li
            key={item.name}
            className={cx([
              "w-fit flex flex-col gap-8 max-lg:gap-4",
              "max-lg:w-full max-lg:items-center max-lg:justify-center",
            ])}
          >
            <Image
              src={item.logo}
              alt={item.name}
              className={cx([
                "max-w-[120px] h-[40px] object-contain object-top-left",
                "invert brightness-0 opacicy-50 max-lg:object-center",
              ])}
            />
            <div className="flex-col gap-2 max-lg:flex">
              <strong className="text-xl text-blue-600 max-lg:text-center">
                {item.name}
              </strong>
              <p className="text-sm max-lg:text-center">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
