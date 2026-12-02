import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { ChatDemo } from "@/components/ChatDemo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { FAQ } from "@/components/FAQ";
import { CTAFinal } from "@/components/CTAFinal";
import { Footer } from "@/components/Footer";
import { Divider } from "@/components/ui/Divider";

export default function Home() {
  return (
    <main id="conteudo-principal" className="relative z-10">
      <Hero />
      <Manifesto />
      <Divider />
      <About />
      <Divider />
      <Projects />
      <Divider />
      <ChatDemo />
      <Divider />
      <BeforeAfter />
      <Services />
      <Process />
      <Divider />
      <FAQ />
      <CTAFinal />
      <Footer />
    </main>
  );
}
