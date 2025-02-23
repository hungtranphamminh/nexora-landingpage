/* eslint-disable react/no-unescaped-entities */
import React from "react";
import Link from "next/link";
import BtnBlue from "../button/btn-blue";
const EarnReward = () => {
  return (
    <section className="px-4 lg:px-0">
      <div
        className="w-full lg:px-[60px] xl:px-[120px] max-w-[1440px] h-full mx-auto relative pt-10 pb-20
       lg:py-[40px]"
      >
        <div
          className="
        bg-[linear-gradient(180deg,#30B7FF_0%,#65DCFF_40%,#3DDBFF_100%)]
        w-full h-[320px] p-1 rounded-[32px]"
        >
          <figure className="w-full h-full relative z-10 rounded-[32px] overflow-hidden">
            <div className="relative flex items-center w-full h-full justify-center z-10">
              <div className="px-4 lg:px-0">
                <h4 className="text-[#FFF] text-[24px] font-semibold text-center">
                  Fast builds. Rapid launches. Smart profits.
                </h4>
                <p className="w-full text-[#FFF] lg:w-[760px] text-sm text-center my-6">
                  Turn your vision into reality with Nexora AI. Our powerful
                  platform allows anyone, anywhere, at any time to easily create
                  and control their AI dApps - no coding skills required, no
                  limitations in sight.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <BtnBlue title="Get Started" className="w-[134px] h-[36px]" />
                  <Link
                    href={`${process.env.NEXT_PUBLIC_TELEGRAM}`}
                    target="_blank"
                    className={` bg-get-started group border border-[#09090B/80%] rounded-lg h-[36px] w-[107px] shadow-[0px_1px_2px_0px_rgba(9,9,11,0.12), 0px_0px_0px_1p_rgba(9, 9, 11, 0.08)]`}
                  >
                    <span className="w-full h-full group-hover:bg-black group-hover:text-white transition-all ease-linear duration-100  bg-white font-medium text-sm rounded-lg  flex items-center justify-center">
                      Contact us
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default EarnReward;
