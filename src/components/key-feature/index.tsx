import React from "react";
import BtnCustom from "../button/btn-custom";
import key from "@/icon/key.svg";
import noCode from "@/images/features/no-code.svg";
import integration from "@/images/features/integration.svg";
import menozation from "@/images/features/menozation.svg";

import Image from "next/image";

import feature1 from "@/images/features/card1.png";
import feature2 from "@/images/features/card2.png";
import feature3 from "@/images/features/card3.png";

const KeyFeature = () => {
  const list = [
    {
      icon: noCode,
      title: "No-Code Deployment",
    },
    {
      icon: integration,
      title: "Blockchain Integration",
    },
    {
      icon: menozation,
      title: "Profit",
    },
  ];

  const product = [
    {
      img: feature1,
      title: "Design",
      des: "Design robust AI dApps in 3 easy clicks – no coding needed, with unbeatable, censorship-resistant security!",
    },
    {
      img: feature2,
      title: "Lauch",
      des: "Go live with your AI dApps in seconds, scaling globally with powerful security and seamless platform integration.",
    },
    {
      img: feature3,
      title: "Earn Profit",
      des: "Profit from your AI dApps by earning tokens with every user transaction, turning your platform into a sustainable revenue stream.",
    },
  ];

  return (
    <section id="features">
      <div className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative lg:py-[60px] py-[40px]">
        {/* text content */}
        <div className="flex flex-col lg:items-center px-4 lg:px-0 w-full">
          <div className="w-full lg:max-w-[671px] flex flex-col items-center">
            <BtnCustom
              icon={key}
              title="Key Features"
              className="w-[146px] h-[36px]"
            />
            <p className="text-[32px] lg:text-[36px] leading-[32px] lg:leading-[46px] text-[#0E121B] text-center font-semibold tracking-[-0.9px] mt-4">
              The Perfect Home for Your AI dApps
            </p>
          </div>
          <div className="w-full lg:w-[600px] my-4 lg:my-0">
            <p className="text-[#666]  text-sm font-normal text-center">
              Create, launch, and profit from your AI apps effort in minutes -
              no coding needed, with full security and decentralization through
              blockchain integration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:mt-[60px] mt-[40px] px-4">
          {product.map((product, index) => {
            return (
              <div
                key={index}
                className="rounded-[20px] border border-[#EAEAEA] bg-[#FAFAFA] pt-4"
              >
                <figure className="flex justify-center h-[248px]">
                  <Image
                    src={product.img}
                    alt=""
                    objectFit="cover"
                    objectPosition="center"
                  />
                </figure>
                <div className="px-8 pb-8 mt-6">
                  {/* title */}
                  <div className="w-full flex items-center justify-between">
                    <p className="text-[#0E121B] lg:text-[20px] text-base leading-none font-semibold  tracking-[-0.4px]">
                      {product.title}
                    </p>
                    <div
                      key={index}
                      className="flex gap-1 px-4 py-2
                      bg-[rgba(6,132,249,0.05)]
                      rounded-full border border-[rgba(6,132,249,0.16)]"
                    >
                      <Image
                        src={list[index].icon}
                        alt="icon"
                        width={20}
                        height={20}
                      />
                      <span className="text-sm tracking-[-0.14px] font-chakra_petch text-[#0684F9] font-medium">
                        {list[index].title}
                      </span>
                    </div>
                  </div>
                  {/* desc */}
                  <p className="text-[#666] text-base font-normal  mt-4">
                    {product.des}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyFeature;
