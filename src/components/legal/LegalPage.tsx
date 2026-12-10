import { readFileSync } from "node:fs";
import path from "node:path";
import Markdown from "react-markdown";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

/** Rend un fichier Markdown de src/content/legal au moment du build. */
export function LegalPage({ file }: { file: string }) {
  const md = readFileSync(path.join(process.cwd(), "src/content/legal", file), "utf8");

  return (
    <>
      <Navbar base="/" localContact={false} />
      <main className="container-x pt-32 pb-24">
        <article className="prose-dg mx-auto max-w-3xl rounded-panel border border-line bg-white p-7 sm:p-14">
          <Markdown>{md}</Markdown>
        </article>
      </main>
      <Footer base="/" />
    </>
  );
}
