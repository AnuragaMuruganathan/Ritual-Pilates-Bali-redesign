import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { StarsBand } from "./StarsBand";

/** Star-field call to action that closes an inner page, sized to share the last screen with the footer. */
export function ClosingBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <StarsBand>
      <Reveal className="container-x flex flex-col items-center py-20 text-center md:py-24 short:py-12!">
        <h2 className="display max-w-4xl text-4xl sm:text-5xl lg:text-7xl short:lg:text-5xl!">{title}</h2>
        <p className="mt-5 max-w-md text-base font-light text-white/85 md:text-lg short:mt-3!">{text}</p>
        <div className="btn-row btn-row-center mt-8 w-full sm:w-auto short:mt-6!">{children}</div>
      </Reveal>
    </StarsBand>
  );
}
