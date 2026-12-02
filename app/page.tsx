import { Hero } from "@/components/Hero";
import { WhoAmI } from "@/components/WhoAmI";
import { AboutManifesto } from "@/components/AboutManifesto";
import { HowItWorks } from "@/components/HowItWorks";
import { Projects } from "@/components/Projects";
import { ChatDemo } from "@/components/ChatDemo";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Services } from "@/components/Services";
import { FAQ } from "@/components/FAQ";
import { CTAFinal } from "@/components/CTAFinal";
import { Footer } from "@/components/Footer";
import { Divider } from "@/components/ui/Divider";

export default function Home() {
  return (
    <main id="conteudo-principal" className="relative z-10">
      <Hero />
      <Divider />
      <WhoAmI />
      <AboutManifesto />
      <HowItWorks />
      <Divider />
      <Projects />
      <ChatDemo />
      <Divider />
      <BeforeAfter />
      <Services />
      <Divider />
      <FAQ />
      <CTAFinal />
      <Footer />
    </main>
  );
}
