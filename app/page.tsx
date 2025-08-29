
import EverythingyouNeed from "@/components/EverythingyouNeed";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LogoTicker from "@/components/LogoTicker";
import Pricing from "@/components/Pricing";
import Product from "@/components/Product";
import SignUp from "@/components/SignUp";
import Testimonials from "@/components/Testtimonials";

export default function Home() {
  return (
   <div className="pt-[4rem]">
    <Hero/>
    <LogoTicker></LogoTicker>
    <Product></Product>
   <EverythingyouNeed></EverythingyouNeed>
 <Pricing></Pricing>
 <Testimonials></Testimonials>
    <SignUp></SignUp>
  <Footer></Footer>
   </div>
  );
}
