import React from "react";
import elementPlus from "@/icon/element-plus.svg";
import BtnCustom from "../button/btn-custom";
import ecosystem1 from "@/images/ecosystem/1.png";
import ecosystem2 from "@/images/ecosystem/2.png";

import Image from "next/image";
import Link from "next/link";
const Ecosystem = () => {
  return (
    <section id="products">
      <div className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative py-10 lg:py-[60px]">
        <BtnCustom
          icon={elementPlus}
          title="Ecosystem Products"
          className="w-[194px] mx-auto h-[36px] 
          shadow-[0px_1px_4px_0px_rgba(128,152,168,0.12)] relative z-10
          "
        />

        <h2 className="text-[32px] lg:text-[40px] text-[#0E121B] font-semibold leading-normal text-center mt-4">
          Engineered for Rapid Global Integration
        </h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mt-12 px-4 lg:px-0">
          <div className="w-full lg:w-[548px] h-[380px] lg:h-[484px] relative">
            <div className="w-full h-full absolute top-0 left-0 overflow-hidden rounded-3xl">
              <div className="w-full h-full relative rounded-lg hover:scale-105 transition-all duration-300 ease-in-out">
                <Image src={ecosystem1} alt="" fill className="" />
              </div>
            </div>

            <div className="relative p-4 lg:p-12  text-white">
              <h5 className="text-2xl font-semibold tracking-[-0.48]">
                Nexora AI Assistant
              </h5>

              <p className="text-[#fff] text-base font-normal mt-3 mb-6 tracking-[-0.32px]">
                Craft your AI dApps with a personalized AI assistant, driven by
                OpenAI and Nexora Engine.
              </p>

              <Link
                href={`${process.env.NEXT_PUBLIC_DAPP_HOST}/?type=create`}
                target="_blank"
                className="px-4 py-2 bg-white text-[#1B1B1B] capitalize font-semibold text-sm rounded-lg shadow-[0px_1px_2px_0px_rgba(9,9,11,0.12),0px_0px_0px_1px_rgba(9,9,11,0.08)]"
              >
                try now
              </Link>
            </div>
          </div>
          <div className="w-full lg:w-[548px] h-[380px] lg:h-[484px] relative">
            <div className="w-full h-full absolute top-0 left-0 overflow-hidden rounded-3xl">
              <div className="w-full h-full relative rounded-lg hover:scale-105 transition-all duration-300 ease-in-out">
                <Image src={ecosystem2} alt="" fill className="" />
              </div>
            </div>
            <div className="relative p-8 lg:p-12  text-white">
              <h5 className="text-2xl font-semibold">Nexora AI App</h5>
              <p className="text-[#fff] text-base font-normal mt-3 mb-6">
                Develop, monitor, manage, and optimize your AI dApps all in one
                place.
              </p>
              <Link
                href={`${process.env.NEXT_PUBLIC_DAPP_HOST}/?type=my-apps`}
                target="_blank"
                className="px-4 py-2 bg-white text-[#1B1B1B] capitalize font-semibold text-sm rounded-lg shadow-[0px_1px_2px_0px_rgba(9,9,11,0.12),0px_0px_0px_1px_rgba(9,9,11,0.08)]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
