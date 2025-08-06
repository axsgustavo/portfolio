import { cx } from "class-variance-authority";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { TbBrandGithub } from "react-icons/tb";

export function Header() {
  const links = [
    {
      title: "Github",
      url: "https://www.github.com/axsgustavo",
      icon: <TbBrandGithub size={24} />,
    },
    {
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/axsgustavo",
      icon: <BiLogoLinkedin size={26} />,
    },
  ];

  return (
    <header
      className={cx([
        "container mx-2 py-4 bg-black/15 rounded-full backdrop-blur-xl",
        "flex items-center justify-between fixed top-8 left-1/2",
        "-translate-x-1/2 z-50 border border-blue-200/20",
        "max-xl:w-[calc(100%-64px)] max-xl:-translate-x-[calc(50%+32px)]",
        "max-xl:mx-8 max-xl:px-6 max-xl:py-3",
      ])}
    >
      <Link href="/">
        <h1 className="font-bold text-xl max-lg:text-base">Gustavo Alves</h1>
      </Link>

      <div className="flex items-center gap-6">
        {links.map((item) => (
          <Link
            key={item.title}
            title={item.title}
            aria-label={item.title}
            href={item.url}
            target="_blank"
            className="bg-transparent transition-colors hover:text-blue-500"
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </header>
  );
}
