import React from "react";
import message from "@/icon/message-question.svg";
import BtnCustom from "../button/btn-custom";
import svg from "@/images/SVG.png";
import Image from "next/image";
import { motion } from "motion/react";
import firstIcon from "@/images/why/1.svg";
import secondIcon from "@/images/why/2.svg";
import thirdIcon from "@/images/why/3.svg";
import fourthIcon from "@/images/why/4.svg";
import thumbImage from "@/images/why/thumb.png";

const Unleashing = () => {
  const menuItems = [
    {
      title: "Design AI agents to match your vision",
      icon: firstIcon,
    },
    {
      title: "Advanced image analysis for your apps",
      icon: secondIcon,
    },
    {
      title: "Connect APIs to enhance 3P UX outputs",
      icon: thirdIcon,
    },
    {
      title: "Precision fine-tuning designed for you",
      icon: fourthIcon,
    },
  ];
  return (
    <section id="why-xetra">
      <div className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative py-10 lg:py-[60px]">
        <BtnCustom
          icon={message}
          title="Why Nexora AI"
          className="w-[143px] mx-auto h-[36px]"
        />
        <h2 className="text-[32px] lg:text-[40px] text-[#0E121B] font-semibold font-chakra_petch text-center my-4">
          Nexora AI: Pioneering the Next Era of AI dApps
        </h2>
        <p className="w-full lg:w-[611px] mx-auto text-center text-sm  text-[#666] px-4 lg:px-0">
          Unlocking a new era of AI dApp creation with Nexora AI&apos;s no-code
          solutions, blockchain security, and community-driven innovation.
        </p>

        <div
          className="flex flex-col gap-6 lg:flex-row items-center justify-between mt-12 px-4 lg:px-0 max-w-[1200px]
        bg-[url('/images/why/net.png')] bg-cover 
      bg-gray-400 bg-opacity-5 rounded-[32px] border border-[#EAEAEA]
        "
        >
          <div className="shrink-0 lg:pl-20">
            <div className="w-full max-w-[367px]">
              <h3 className="text-[#1B1B1B] font-semibold text-xl tracking-[-0.4px] leading-normal">
                What will you create with Nexora AI?
              </h3>

              <p className="text-[#666666] text-sm font-normal mt-3">
                Powered by Questflows 3P APIs.{" "}
              </p>

              <ul className="flex flex-col mt-6 gap-2">
                {menuItems.map((item, index) => {
                  return (
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                      }}
                      whileInView={{
                        opacity: 1,
                      }}
                      className="bg-[rgba(255,102,0,0.05)] flex items-center gap-1 p-4 rounded-[8px] bg-white
                      shadow-[0px_11px_16px_0px_rgba(161,161,170,0.12)]
                      "
                    >
                      <Image
                        src={item.icon}
                        alt="icon"
                        width={32}
                        height={32}
                      />
                      <span className="text-xs font-chakra_petch text-[#1B1B1B] font-semibold tracking-[-0.12px]">
                        {item.title}
                      </span>
                    </motion.div>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className=" grow w-full">
            <Image src={thumbImage} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Unleashing;
