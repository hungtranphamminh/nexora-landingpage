import React from "react";

const BtnCustom = ({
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
      className={`${className} p-[1px] rounded-full border border-[#FFF] cursor-pointer w-fit
        bg-[ linear-gradient(180deg,#FAFEFF_-7.89%,#E6F4FF_109.21%)] py-2 px-4
      `}
    >
      <div className="text-sm font-semibold font-chakra_petch text-transparent bg-clip-text bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)]">
        {title}
      </div>
    </div>
  );
};

export default BtnCustom;
