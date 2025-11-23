import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default async function Home({ params }: { params: Promise<{ lng: string }> }) {
  const { lng } = await params;
  return (
    <main className="min-h-screen text-foreground">
      <Navbar lng={lng} />
      <Hero lng={lng} />
      <About lng={lng} />
      <Experience lng={lng} />
      <Projects lng={lng} />
      <Skills lng={lng} />
      <Contact lng={lng} />
      <Footer lng={lng} />
    </main>
  );
}
