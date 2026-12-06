import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** The current site: a white sheet on the grey page, with its nav and footer. */
export function MainShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh p-2 sm:p-4">
      <div className="mx-auto max-w-[1320px] rounded-[28px] bg-surface sm:rounded-[36px]">
        <Nav />
        <main id="main" className="px-4 sm:px-8 lg:px-12">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
