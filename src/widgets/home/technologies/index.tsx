"use client";

import { cx } from "class-variance-authority";
import { useState } from "react";
import { SiStyledcomponents } from "react-icons/si";
import {
  TbBrandFirebase,
  TbBrandJavascript,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandReact,
  TbBrandSass,
  TbBrandTailwind,
  TbBrandTypescript,
} from "react-icons/tb";

const size = 18;

const techs = [
  { name: "ReactJS", icon: <TbBrandReact size={size} /> },
  { name: "NextJS", icon: <TbBrandNextjs size={size} /> },
  { name: "JavaScript", icon: <TbBrandJavascript size={size} /> },
  { name: "TypeScript", icon: <TbBrandTypescript size={size} /> },
  { name: "Node", icon: <TbBrandNodejs size={size} /> },
  { name: "Firebase", icon: <TbBrandFirebase size={size} /> },
  { name: "Tailwind", icon: <TbBrandTailwind size={size} /> },
  { name: "SASS", icon: <TbBrandSass size={size} /> },
  { name: "Styled Components", icon: <SiStyledcomponents size={18} /> },
];

export function TechnologiesHome() {
  const [open, setOpen] = useState(false);
  return (
    <ul
      className={cx([
        "max-w-[290px] w-full relative border-b border-white/5",
        "flex justify-end max-xl:gap-2 max-xl:justify-start",
        "max-xl:border-none",
        open && "gap-1",
      ])}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {techs.map((item, index) => (
        <li
          key={item.name}
          aria-label={item.name}
          title={item.name}
          className={cx([
            "w-7 h-7 bg-gray-900 centralize rounded-full transition-all",
            "relative hover:text-blue-600 hover:bg-white",
            "max-xl:mr-0",
            !open && "-mr-3.5",
          ])}
          style={{
            zIndex: techs.length - index,
          }}
        >
          {item.icon}
        </li>
      ))}
    </ul>
  );
}
