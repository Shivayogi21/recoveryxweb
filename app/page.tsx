import Image from "next/image";
import Header from "./src/components/header";
import Footer from "./src/components/footer";
import HeroSection from "./src/components/Hero";
import RecoveryConversation from "./src/components/RecoveryConversation";

export default function Home() {
  return (
    <>
    <Header/>
    <HeroSection/>
    <RecoveryConversation/>
    <Footer/>
    </>
  );
}
