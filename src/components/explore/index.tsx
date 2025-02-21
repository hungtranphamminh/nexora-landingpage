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
    <section className="my-[100px]">
      <div className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative py-6 lg:h-[1072px]">
        <div className="w-full lg:h-[702px] bg-explore rounded-[32px] pt-12 px-4 lg:px-0">
          <h2 className="text-[#0E121B] text-[32px] lg:text-[40px] font-semibold text-start lg:text-center">
            AI-Driven, No-Code dApp Creation Platform
          </h2>
          <p className="text-base text-[#666]  w-full lg:w-[658px] mx-auto text-start lg:text-center my-4">
            Create dApps in no time using a no-code node editor and Nexora AI
            chat – define app logic for bots, trades, and token deployment with
            zero coding.
          </p>
          <div className="flex items-center justify-start lg:justify-center gap-3 mb-12">
            <BtnBlue title="Start Building" className="w-[123px]" />
            <Link
              href={"https://dapp.xetra.io/?type=store&tag=All"}
              target="_blank"
              className={`w-[169px] bg-get-started group border border-[#09090B/80%] rounded-lg h-[36px] shadow-[0px_1px_2px_0px_rgba(9,9,11,0.12), 0px_0px_0px_1p_rgba(9, 9, 11, 0.08)]`}
            >
              <span className="w-full h-full group-hover:bg-black group-hover:text-white transition-all ease-linear duration-300  bg-white font-medium text-sm rounded-lg  flex items-center justify-center">
                Explore Marketplace
              </span>
            </Link>
          </div>
          <Image
            src={exploreBg}
            alt="explore"
            priority
            className="w-full hidden md:block"
          />
          <Image
            src={explore}
            alt="explore"
            priority
            className="w-full block md:hidden"
          />
        </div>
        <section className="mt-20 lg:mt-0 px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:absolute lg:bottom-0">
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                boxShadow: card.shadow,
              }}
              className={`h-full relative
                ${card.border} 
                ${card.background}
                bg-[#fff] cursor-pointer rounded-[32px] p-8 transition-all ease-linear duration-150 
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
                  <div>{card.title}</div>
                  <p className="text-sm  text-[#F5F5F7] leading-[140%] tracking-[-0.21px]">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </section>
  );
};

export default Explore;
