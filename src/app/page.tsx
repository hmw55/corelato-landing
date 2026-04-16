import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Vision from "@/components/landing/Vision";
import Waitlist from "@/components/landing/Waitlist";
import FounderStory from "@/components/landing/FounderStory";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <Navbar />
      <Hero />
      <Features />
      <Vision />
      <Waitlist />
      <FounderStory />
      <Footer />
    </main>
  );
}