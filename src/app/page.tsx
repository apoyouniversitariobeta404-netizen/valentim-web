import Hero from "@/components/real-estate/Hero";
import PropertyGrid from "@/components/real-estate/PropertyGrid";
import BlueprintSection from "@/components/real-estate/BlueprintSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <>
      <main className="flex flex-1 flex-col">
        <Hero />
        <PropertyGrid />
        <BlueprintSection />
      </main>
      <WhatsAppButton />
    </>
  );
}
