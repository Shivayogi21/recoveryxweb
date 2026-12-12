import Image from "next/image";
import Header from "./src/components/header";
import Footer from "./src/components/footer";
import HeroSection from "./src/components/Hero";
import RecoveryConversation from "./src/components/RecoveryConversation";
// import { BentoGrid } from "@/components/ui/bento-grid";
import RecoveryServices from "./src/components/RecoveryServices";
import LoanCategories from "./src/components/LoanCategories";
import BankingPartners from "./src/components/BankingPartners";
import ContactSection from "./src/components/ContactSection";

export default function Home() {
  return (
    <>
    <Header/>
    <HeroSection/>
    <BankingPartners/>
    <RecoveryConversation/>
    <RecoveryServices/>
    <LoanCategories/>
    <ContactSection/>
    <Footer/>
   
    
    </>
  );
}
