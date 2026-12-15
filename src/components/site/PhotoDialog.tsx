import { cloneElement, type HTMLAttributes, type KeyboardEvent, type ReactElement } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

function openWithKeyboard(event: KeyboardEvent<HTMLElement>) {
  if (event.target !== event.currentTarget) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.currentTarget.click();
  }
}

export function PhotoDialog({ image, title, description, children }: {
  image: string;
  title: string;
  description: string;
  children: ReactElement<HTMLAttributes<HTMLElement>>;
}) {
  const trigger = cloneElement(children, {
    role: "button",
    tabIndex: 0,
    "aria-label": `Ampliar foto de ${title}`,
    onKeyDown: openWithKeyboard,
  });

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        closeLabel="Cerrar"
        closeClassName="right-2 top-2 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-black/50 p-0 text-white opacity-100 transition-colors duration-200 hover:bg-black/80 hover:text-white focus:outline-hidden focus:ring-0 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black data-[state=open]:bg-black/50 data-[state=open]:text-white [&>svg]:stroke-[2.5]"
        className="max-h-[90vh] w-[calc(100%-2rem)] max-w-[900px] gap-0 overflow-y-auto rounded-lg border-0 bg-card p-0"
      >
        <div className="w-full overflow-hidden bg-card">
          <img src={image} alt={title} className="block h-auto max-h-[75vh] w-full object-contain" />
        </div>
        <DialogHeader className="space-y-2 p-6 text-left">
          <DialogTitle className="text-xl text-primary">{title}</DialogTitle>
          <DialogDescription className="text-base leading-relaxed">{description}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
