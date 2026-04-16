import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Vision from "@/components/landing/Vision";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <Navbar />
      <Hero />
      <Features />
      <Vision />
    </main>
  );
}