import { ActiveSectionProvider } from "@/components/layout/ActiveSectionProvider";
import { ActiveProjectProvider } from "@/components/layout/ActiveProjectProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { RightNav } from "@/components/layout/RightNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { ContactCta } from "@/components/sections/ContactCta";

// Clients and Testimonials are temporarily hidden until there's real content for
// them — the components and their data files are untouched, just not rendered.
// import { Clients } from "@/components/sections/Clients";
// import { Testimonials } from "@/components/sections/Testimonials";

// Chat button hidden for now — component untouched, just not rendered.
// import { ChatButton } from "@/components/layout/ChatButton";

export default function Home() {
  return (
    <ActiveSectionProvider>
      <ActiveProjectProvider>
        <MobileMenu />

        <div className="mx-auto flex w-full max-w-[1440px]">
          <Sidebar />

          <main id="main-content" className="min-w-0 flex-1 pt-20 lg:pt-0">
            <Container className="max-w-5xl">
              <Hero />
              <Projects />
              <Services />
              <About />
              <Experience />
              <Technologies />
              <ContactCta
                title="O que você precisa resolver?"
                text="Me conte em poucas linhas, sem se preocupar com termos técnicos. Eu respondo com os próximos passos. Também estou aberta a projetos e oportunidades."
              />
              <Footer />
            </Container>
          </main>

          <RightNav />
        </div>
      </ActiveProjectProvider>
    </ActiveSectionProvider>
  );
}
