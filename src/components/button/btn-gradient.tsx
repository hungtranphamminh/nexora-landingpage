import Link from "next/link";
import React from "react";

const BtnGradient = ({
  title,
  className,
}: {
  title: string;
  className: string;
}) => {
  return (
    <Link
      href={`${process.env.NEXT_PUBLIC_DAPP_HOST}`}
      target="_blank"
      className={`${className} p-[2px] rounded-[10px] h-[36px] bg-launch-app group`}
    >
      <span className="bg-[#0E121B] group-hover:bg-[#fff] group-hover:text-black transition-all ease-linear duration-100 flex items-center justify-center h-full text-sm font-medium  rounded-lg text-white">
        {title}
      </span>
    </Link>
  );
};

export default BtnGradient;
