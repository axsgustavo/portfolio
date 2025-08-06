import { cx } from "class-variance-authority";
import { mainProjects } from "./data";
import Image from "next/image";
import Link from "next/link";
import { LuSquareArrowOutUpRight } from "react-icons/lu";
import { DialogProjectsHome } from "./dialog";

export function MainProjectsHome() {
  return (
    <section className="container pt-12">
      <ul className={cx(["flex gap-10 max-xl:flex-col"])}>
        {mainProjects.map((item, index) => (
          <DialogProjectsHome
            key={item.name}
            index={index}
            trigger={
              <li
                className={cx([
                  "flex-1 flex gap-8 p-8 bg-black/25 border border-gray-900",
                  "rounded-2xl transition-colors hover:border-blue-900",
                  "cursor-pointer max-lg:flex-col",
                ])}
              >
                <div className="flex flex-col justify-between max-lg:flex-row">
                  <figure className="min-w-[120px] w-full block">
                    <Image
                      src={item.logo}
                      alt={item.name}
                      className="max-w-[120px] max-h-[80px] w-full object-contain object-left"
                    />
                  </figure>

                  <Link
                    href={item.url}
                    target="_blank"
                    className={cx([
                      "cursor-pointer text-gray-700 transition-colors",
                      "hover:text-blue-500",
                    ])}
                    aria-label="Redirecionar"
                  >
                    <LuSquareArrowOutUpRight size={24} className=" " />
                  </Link>
                </div>

                <div>
                  {/* Título */}
                  <strong className="text-lg">{item.name}</strong>

                  {/* Descrição */}
                  <p className="mt-2 line-clamp-3 text-gray-100">
                    {item.content}
                  </p>

                  {/* Tecnologias */}
                  <div className="flex gap-3 mt-6 flex-wrap">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={cx([
                          "text-xs gray-100 uppercase font-semibold",
                          "whitespace-nowrap",
                        ])}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            }
          />
        ))}
      </ul>
    </section>
  );
}
