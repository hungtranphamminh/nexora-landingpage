import React from "react";
import Image from "next/image";
import starsIcon from "@/images/features/stars.svg";
import ufo from "@/icon/ufo.svg";
import BtnCustom from "../button/btn-custom";
import discover1 from "@/images/discover1.png";
import discover2 from "@/images/discover2.png";
import BtnFeature from "../button/btn-feature";

import firstCardBg from "@/images/discover/1.png";
import secondCardBg from "@/images/discover/2.png";
import thirdCardBg from "@/images/discover/3.png";
import fourthCardBg from "@/images/discover/4.png";

const Discover = () => {
  return (
    <section className="w-full lg:h-[927px]" id="about">
      <div className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative py-10 lg:py-[60px]">
        <section className="relative z-10">
          <BtnCustom icon={ufo} title="About Nexora" className="mx-auto" />
          <h2 className="text-[36px] tracking-[-0.9px] text-[#0E121B] font-semibold font-chakra_petch text-center mt-4">
            Discover the Potential of Nexora AI
          </h2>
          <p className="text-sm lg:text-base font-medium text-[#666]  text-center mt-1 tracking-[-0.32px]">
            Launch Smarter, Earn More - Time-Saving AI Solutions
          </p>

          <section className="flex flex-col lg:flex-row items-center gap-4 justify-center mt-10  px-4 flex-wrap">
            {/* 1st card */}
            <div className=" h-[314px] bg-[#000000] px-6 py-4 lg:w-[calc(58%-6px)] w-full rounded-[24px] relative">
              <Image
                src={firstCardBg}
                alt="discover"
                fill
                className="rounded-3xl"
              />

              <div className="w-full pt-8 px-8 flex flex-col items-start gap-4 relative z-10">
                <BtnFeature
                  icon={starsIcon}
                  title="EVM Compatible"
                  className=""
                />

                <span className="block text-[#D8D8D8] text-[18px] leading-normal font-normal tracking-[-0.18px]">
                  Simplify your AI dApp journey with full support for all
                  EVM-compatible blockchains.
                </span>
              </div>
            </div>
            {/* 2nd card */}
            <figure className="relative lg:w-[calc(40%-6px)] w-full h-[314px]">
              <Image
                src={secondCardBg}
                alt="discover"
                fill
                className="rounded-3xl"
              />
              <div className="relative flex items-end h-full w-full z-10">
                <div className="w-full px-8 pb-8 flex flex-col items-start gap-4">
                  <BtnFeature
                    icon={starsIcon}
                    title="Rapid AI dApps Builder"
                    className=""
                  />
                  <div className="block text-[#D8D8D8] text-[18px] leading-normal font-normal tracking-[-0.18px]">
                    Shape your ideas into reality with Nexora AI templates -
                    fast, easy, and ready to launch.
                  </div>
                </div>
              </div>
            </figure>

            {/* 3rd card */}
            <figure className="relative lg:w-[calc(40%-6px)] w-full h-[314px]">
              <Image
                src={thirdCardBg}
                alt="discover"
                fill
                className="rounded-3xl"
              />
              <div className="w-full pt-8 px-8 flex flex-col items-start gap-4 relative z-10">
                <BtnFeature
                  icon={starsIcon}
                  title="AI Belongs to Everyone"
                  className=""
                />

                <span className="block text-[#D8D8D8] text-[18px] leading-normal font-normal tracking-[-0.18px]">
                  Give communities the power to influence AI apps with utility
                  tokens, completely tradable on Nexora Exchange.
                </span>
              </div>
            </figure>
            {/* 4th card */}
            <div className="bg-discover-card bg-[#000000] px-6 py-4 lg:w-[calc(58%-6px)] w-full h-[314px] flex items-center rounded-[24px] relative">
              <Image
                src={fourthCardBg}
                alt="discover"
                fill
                className="rounded-3xl"
              />
              <div className="relative flex items-end h-full w-full z-10">
                <div className="w-full px-8 pb-8 flex flex-col items-start gap-4">
                  <BtnFeature
                    icon={starsIcon}
                    title="Proof of Impact"
                    className=""
                  />
                  <div className="block text-[#D8D8D8] text-[18px] leading-normal font-normal tracking-[-0.18px]">
                    Boost growth through AI dApps that ensure transparent and
                    fair rewards for contributions.
                  </div>
                </div>
              </div>
            </div>
          </section>
        </section>
      </div>
    </section>
  );
};

export default Discover;
