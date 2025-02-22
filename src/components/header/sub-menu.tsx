import React from "react";
import logo from "@/icon/Logo.svg";
import icClose from "@/icon/close.svg";
import Image from "next/image";
import Link from "next/link";
import icArrow from "@/icon/ic-arrow.svg";
import BtnBlue from "../button/btn-blue";
const SubMenu = ({ isOpen, close }: { isOpen: boolean; close: () => void }) => {
  const menuItems = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "features",
      title: "Features",
    },
    {
      id: "products",
      title: "Products",
    },
    {
      id: "resources",
      title: "Resources",
    },
    {
      id: "why-nexora",
      title: "Why Nexora",
    },
  ];

  return (
    <div
      className={`${
        !isOpen ? "w-0 opacity-0" : "w-full opacity-100 "
      } transition-all ease-linear duration-200 overflow-hidden fixed top-0 left-0  h-full bg-[#FCFCFC] z-40`}
    >
      <div className="flex items-center justify-between py-8 px-4">
        <Image src={logo} alt="logo" />
        <button onClick={close}>
          <Image src={icClose} alt="logo" />
        </button>
      </div>

      <div className="">
        {menuItems.map((item, index) => {
          return (
            <div
              onClick={() => {}}
              key={index}
              className="flex items-center justify-between p-4 border-b-[1px] border-[#EAEAEA]"
            >
              <Link
                href={`#${item.id}`}
                className={`text-[#1B1B1B] font-semibold text-base`}
              >
                {item.title}
              </Link>
              <Image src={icArrow} alt="icon" />
            </div>
          );
        })}
      </div>
      <div className="w-[134px] h-[36px] mt-8 mx-4">
        <BtnBlue title="Launch App" className="" />
      </div>
    </div>
  );
};

export default SubMenu;
