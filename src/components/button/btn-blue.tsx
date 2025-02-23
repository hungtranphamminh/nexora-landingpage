import Link from "next/link";
import React from "react";

const BtnBlue = ({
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
      className={`${className} p-[2px] rounded-[10px] h-[36px] hover:bg-launch-app group transition-all ease-linear duration-300`}
    >
      <span
        className=" bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)] group-hover:bg-[length:0px] bg-cover  transition-all ease-linear duration-300
      group-hover:bg-[#0E121B] flex items-center justify-center h-full text-sm font-medium  rounded-lg text-white"
      >
        {title}
      </span>
    </Link>
  );
};

export default BtnBlue;
