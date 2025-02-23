"use client";
import Banner from "@/components/banner";
import Decentralize from "@/components/decentralize";
import Discover from "@/components/discover";
import EarnReward from "@/components/earn-reward";
import Ecosystem from "@/components/ecosystem";
import Explore from "@/components/explore";
import Footer from "@/components/footer";
import Header from "@/components/header";
import KeyFeature from "@/components/key-feature";
import Unleashing from "@/components/unleashing";

export default function Home() {
  return (
    <main>
      <Header />
      <Banner />
      <Discover />
      <Decentralize />
      <Ecosystem />
      <KeyFeature />
      <Explore />
      <Unleashing />
      <EarnReward />
      <Footer />
    </main>
  );
}
