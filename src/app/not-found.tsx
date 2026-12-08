import { ButtonLink } from "@/components/ui/Button";
import { DialogBox } from "@/components/ui/Pixel";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[80vh] max-w-xl place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-pixel text-7xl text-violet text-glow">404</p>
        <h1 className="mt-4 font-pixel text-xl uppercase text-paper">Level not found</h1>
        <DialogBox className="mx-auto mt-6 max-w-sm text-left">This page doesn&apos;t exist (yet).</DialogBox>
        <ButtonLink href="/" className="mt-8">
          Back to start
        </ButtonLink>
      </div>
    </div>
  );
}
