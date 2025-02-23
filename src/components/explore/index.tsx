"use client";
import React, { useState } from "react";
import explore from "@/images/explore.svg";
import explore1 from "@/images/explore1.png";
import explore2 from "@/images/explore2.png";
import explore3 from "@/images/explore3.png";
import Image from "next/image";
import Link from "next/link";
import BtnBlue from "../button/btn-blue";
import exploreBg from "@/images/screens/mainweb.png";
import LogicBlocks from "./logic-block";
import marker from "@/images/screens/marker.svg";
import Welcome from "./welcom";
import Templates from "./templates";
import bgAIDriven from "@/images/bg-ai-driven.png";

const Explore = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const getTransformClass = (index: number) => {
    if (hoveredCard === null) return "";
    return hoveredCard === index
      ? "lg:-translate-y-[50px]"
      : "lg:translate-y-[50px]";
  };
  const cards = [
    {
      image: explore1,
      shadow: "0px 0px 48px 0px rgba(255, 48, 110, 0.20)",
      border: "border-[rgba(255,48,110,0.10)]",
      decorator: <LogicBlocks />,
      background:
        "bg-[linear-gradient(134deg,#4DD8FF_6.63%,#0684F9_40.95%,#044E93_91.99%)]",

      title: (
        <p
          className=" text-base font-semibold mt-8 mb-2
        text-[18px] leading-normal tracking-[-0.36px] text-white
        "
        >
          <span className="">Power your dApps with 300+ logic blocks</span>
        </p>
      ),
      description:
        "300+ logic blocks designed to transform your dApps, simplifying every step of development.",
    },
    {
      image: explore2,
      shadow: "0px 0px 48px 0px rgba(255, 134, 48, 0.20)",
      border: "border-[rgba(241,215,137,0.24)]",
      decorator: <Welcome />,
      background:
        "bg-[linear-gradient(134deg,#3D4449_6.63%,#1B1B1B_40.95%,#09090B_91.99%)]",
      title: (
        <p
          className=" text-base font-semibold mt-8 mb-2
        text-[18px] leading-normal tracking-[-0.36px] text-white"
        >
          <span className="">Create faster using our AI assistant</span>
        </p>
      ),
      description:
        "Nexora AI helps build your project, transforming ideas into reality in no time with zero effort.",
    },
    {
      image: explore3,
      shadow: "0px 0px 48px 0px rgba(59, 48, 255, 0.16)",
      border: "border-[rgba(168,147,253,0.12)]",
      decorator: <Templates />,
      background:
        "bg-[linear-gradient(134deg,#D4D4D8_6.63%,#A1A1AA_40.95%,#6C7884_91.99%)]",
      title: (
        <p
          className=" text-base font-semibold mt-8 mb-2
        text-[18px] leading-normal tracking-[-0.36px] text-white"
        >
          <span className="">Access community-built templates</span>
        </p>
      ),
      description:
        "Boost your development speed with Nexora AI’s templates, opening up infinite possibilities.",
    },
  ];
  return (
    <section className="lg:my-[60px]">
      <div className="w-full max-w-[1440px] xl:px-[120px] lg:px-[60px] px-0 h-full mx-auto relative py-6">
        <div className="w-full lg:h-[702px] rounded-[32px] pt-12 px-4 lg:px-0 relative">
          <Image src={bgAIDriven} alt="bg ai" fill />
          <div className="relative">
            <h2 className="text-[#0E121B] text-2xl lg:text-[40px] font-semibold text-center">
              AI-Driven, No-Code dApp Creation Platform
            </h2>
            <p className="lg:text-base text-sm text-[#666]  w-full lg:w-[658px] mx-auto text-center my-4 tracking-[-0.21px]">
              Create dApps in no time using a no-code node editor and Nexora AI
              chat - define app logic for bots, trades, and token deployment
              with zero coding.
            </p>
            <div className="flex items-center justify-start lg:justify-center gap-3 mb-12">
              <BtnBlue title="Start Building" className="w-[123px]" />
              <Link
                href={`${process.env.NEXT_PUBLIC_DAPP_HOST}/?type=store&tag=All`}
                target="_blank"
                className={`w-[169px] bg-get-started group border border-[#09090B/80%] rounded-lg h-[36px] shadow-[0px_1px_2px_0px_rgba(9,9,11,0.12), 0px_0px_0px_1p_rgba(9, 9, 11, 0.08)]`}
              >
                <span className="w-full h-full group-hover:bg-black group-hover:text-white transition-all ease-linear duration-300  bg-white font-medium text-sm rounded-lg  flex items-center justify-center">
                  Explore Marketplace
                </span>
              </Link>
            </div>
            <Image src={exploreBg} alt="explore" priority className="w-full " />
          </div>

          {/* <Image
            src={explore}
            alt="explore"
            priority
            className="w-full block md:hidden"
          /> */}
        </div>

        <div className="lg:mt-0 mt-[-20px] px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                boxShadow: " 0px 17px 30px 6px rgba(212, 212, 216, 0.64)",
              }}
              className={`h-full relative
                ${card.border} 
                ${card.background}
                bg-[#fff] cursor-pointer rounded-[32px] lg:p-8 p-6 transition-all ease-linear duration-150 
              ${getTransformClass(index)}
              shadow-[0px_17px_30px_6px_rgba(142,201,255,0.57)]
              flex flex-col justify-between
              `}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Image src={marker} alt="" className="absolute top-0 right-0" />
              <div className=" relative w-full z-10 h-full flex flex-col justify-between">
                <div className="w-full grow flex items-center">
                  {card.decorator}
                </div>
                <div>
                  <div className="text-lg tracking-[-0.36px]">{card.title}</div>
                  <p className="text-sm  text-[#F5F5F7] leading-[140%] tracking-[-0.21px]">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Explore;
