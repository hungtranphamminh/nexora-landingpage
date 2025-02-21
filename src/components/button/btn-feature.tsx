import Image from "next/image";
import React from "react";

const BtnFeature = ({
  icon,
  title,
  className,
}: {
  icon: string;
  title: string;
  className: string;
}) => {
  return (
    <div
      className={`${className} p-[1px] rounded-full border border-[rgba(255,255,255,0.15)] backdrop-blur cursor-pointer w-fit
        bg-[rgba(255,255,255,0.08)] py-1.5 pl-2.5 pr-3 flex items-center justify-center gap-2
      `}
    >
      <Image src={icon} alt="icon" />
      <div className="text-xl leading-normal font-medium font-chakra_petch tracking-[-0.2px] text-transparent bg-clip-text bg-[linear-gradient(90deg,rgba(255,255,255,0.75)_0%,#FFF_50%,rgba(255,255,255,0.50)_100%)]">
        {title}
      </div>
    </div>
  );
};

export default BtnFeature;
