import Preloader from "@/components/Preloader";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import KitchenNavbar from "@/components/KitchenNavbar";
import HeroCombosSection from "@/components/HeroCombosSection";
import BurgerLayersSection from "@/components/BurgerLayersSection";
import MenuBookSection from "@/components/MenuBookSection";
import RangeBentoSection from "@/components/RangeBentoSection";
import TearOffersSection from "@/components/TearOffersSection";
import OrderPackingSection from "@/components/OrderPackingSection";
import FooterPlaygroundSection from "@/components/FooterPlaygroundSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <KitchenNavbar />
      <main className="relative w-full">
        <HeroCombosSection />
        <BurgerLayersSection />
        <MenuBookSection />
        <RangeBentoSection />
        <TearOffersSection />
        <OrderPackingSection />
        <FooterPlaygroundSection />
      </main>
    </SmoothScrollProvider>
  );
}
