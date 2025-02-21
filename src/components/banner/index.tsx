import React from "react";
import boxIcon from "@/images/banner/box.svg";
import arrowRight from "@/images/banner/arrow-right.svg";
import image from "@/images/image 33.svg";
import image1 from "@/images/image (1).svg";
import image2 from "@/images/image.svg";
import image3 from "@/images/image (2).svg";
import image4 from "@/images/image (3).svg";
import Link from "next/link";
import Image from "next/image";

const Banner = () => {
  const images = [image, image1, image2, image3, image4];

  return (
    <main className="relative py-8">
      {/* bg banner */}
      <div className="w-full relative z-[5] top-0 left-0 lg:px-10 px-4">
        <div className="w-full lg:h-[680px] h-[528px]"></div>
      </div>

      {/* banner content */}
      <section className="w-full flex flex-col items-center lg:max-w-[1200px] 2xl:max-w-[1340px] mx-auto absolute top-[124px] left-1/2 -translate-x-1/2 z-10">
        <div>
          <Image src={boxIcon} alt="box" />
        </div>
        <div className="px-4 mt-10">
          <h2 className="text-[#0E121B] text-[40px] lg:text-[64px] font-normal leading-[90%] text-banner font-chakra_petch">
            No Code. <br className=" block md:hidden" />
            No Restrictions. <br />{" "}
            <span className="mt-2">Limitless Imagination.</span>
          </h2>
          <p className="w-full lg:w-[535px] mx-auto text-center text-base  text-[#666] mt-4 mb-10 tracking-[-0.32px]">
            Nexora AI: Where your AI visions meet reality - zero code, zero
            boundaries, just infinite possibilities on a censorship-resistant
            blockchain.
          </p>
          <Link
            href={"https://dapp.xetra.io"}
            target="_blank"
            className="w-fit mx-auto flex items-center justify-center
            rounded-[12px] border border-[#EBFDFF] p-2
            bg-[linear-gradient(180deg,rgba(235,253,255,0.25)_0%,rgba(148,253,255,0.25)_100%)]"
          >
            <button className="py-3 px-5 bg-white text-[#1B1B1B] border-[#FF6A001F] rounded-lg overflow-hidden text-base tracking-[-0.16px] font-semibold flex items-center justify-between gap-1.5">
              <div>Launch App</div>
              <Image src={arrowRight} alt="arrow" />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Banner;
