"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { mainProjects } from "./data";
import { ReactNode } from "react";
import { cx } from "class-variance-authority";
import { IoClose } from "react-icons/io5";

interface Props {
  index: number;
  trigger: ReactNode;
}

export function DialogProjectsHome({ index, trigger }: Props) {
  const data = mainProjects[index];

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-lg" />
        <Dialog.Content
          className={cx([
            "w-full bg-gray-900 fixed left-1/2 top-1/2 -translate-1/2 z-[100]",
            "max-w-[500px] max-h-screen py-10 px-12 rounded-2xl overflow-auto",
            "max-sm:rounded-none max-sm:px-6",
          ])}
        >
          <Dialog.Title className="text-xl font-semibold mb-6 max-sm:text-lg">
            {data.name}
          </Dialog.Title>
          <Dialog.Description className="text-justify max-sm:text-sm">
            {data.content}
          </Dialog.Description>

          <Dialog.Close
            className={cx([
              "absolute top-3 right-3 cursor-pointer text-gray-500",
              "transition-colors hover:text-blue-500",
            ])}
          >
            <IoClose size={24} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
