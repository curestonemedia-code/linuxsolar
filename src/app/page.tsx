import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Offer from "@/components/Offer";
import Categories from "@/components/Categories";
import Gallery from "@/components/Gallery";
import Products from "@/components/Products";
import Excellence from "@/components/Excellence";
import Process from "@/components/Process";
import Storage from "@/components/Storage";
import Subsidy from "@/components/Subsidy";
import Videos from "@/components/Videos";
import Educational from "@/components/Educational";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="snap-y-mandatory bg-black">
      <Offer />
      <Header />
      <main>
        <Hero />
        <Features />
        <Videos />
        <Categories />
        <Gallery />
        <Products />
        <Excellence />
        <Process />
        <Storage />
        <Subsidy />

        <Educational />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
