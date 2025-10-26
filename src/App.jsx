import React from "react";
import Navbar from "./components/Navbar";
import Hreo from "./components/Hreo";
import GetStarted from "./components/GetStarted";
import BenefitsPart from "./components/BenefitsPart";
import StepsPart from "./components/StepsPart";
import MidLevelPricing from "./components/level"
import LasrCertificates from "./components/LasrCertificates";
import LastPartofFooter from "./components/LastPartofFooter";
import Footer from "./components/Footer";
import FAQSection from "./components/FAQSection";
export default function App() {
  return (
    <div className="Mian-page">
      <Navbar />
      <Hreo />
      <GetStarted />
      <BenefitsPart />
      <StepsPart/>
      <MidLevelPricing/>
      <LasrCertificates/>
      <FAQSection/>
      <LastPartofFooter/>
      <Footer/>
    </div>
  );
}
