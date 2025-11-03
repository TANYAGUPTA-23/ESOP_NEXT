import Image from "next/image";
import Script from "next/script";

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import BelowHero from "@/components/BelowHero/BelowHero";
import Impact from "@/components/Impact/Impact";
import VideoSection from "@/components/VideoSection/VideoSection";
import ChooseUs from "@/components/ChooseUs/ChooseUs";
import Benefits from "@/components/Benefits/Benefits";
import Solution from "@/components/Solution/Solution";
import Integration from "@/components/Integration/Integration";
import Comparasion from "@/components/Comparasion/Comparasion";
import Questions from "@/components/Questions/Questions";
import Team from "@/components/Team/Team";
import Testimonials from "@/components/Testimonal/Testimonal";
import Article from "@/components/Article/Article";
import Management from "@/components/Management/Management";
import Footer from "@/components/Footer/Footer";

import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <link
          href="https://fonts.cdnfonts.com/css/raleway-5"
          rel="stylesheet"
        />
        <title>ESOP - Empowering Your Team</title>
      </Head>

      <Navbar />
      <Hero />
      <BelowHero />
      <Impact />
      <VideoSection />
      <ChooseUs />
      <Benefits />
      <Solution />
      <Integration />
      <Comparasion />
      <Questions />
      <Team />
      <Testimonials />
      <Article />
      <Management />
      <Footer />

      <Script src="final.js"></Script>
    </>
  );
}
