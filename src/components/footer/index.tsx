import React from "react";
import logo from "@/icon/logoFooter.svg";
import Image from "next/image";
import telegram from "@/icon/telegram.svg";
import github from "@/icon/github.svg";
import x from "@/icon/x.svg";
import dapp from "@/icon/dapp.svg";
interface FooterLink {
  href: string;
  label: string;
}
import Link from "next/link";

const Footer = () => {
  const chainLinks: FooterLink[] = [
    { href: "#about", label: "About Nexora" },
    { href: "#features", label: "Key Features" },
    {
      href: "#products",
      label: "Products",
    },
    {
      href: "#resources",
      label: "Resources",
    },
    { href: "#why-nexora", label: "Why Nexora" },
  ];

  const productLinks: FooterLink[] = [
    { href: `${process.env.NEXT_PUBLIC_DAPP_HOST}`, label: "AI Chat Bot" },
    { href: `${process.env.NEXT_PUBLIC_DAPP_HOST}/?type=create`, label: "No-code IDE" },
    { href: `${process.env.NEXT_PUBLIC_DAPP_HOST}/?type=store&tag=All`, label: "Marketplace" },
  ];

  const socialLinks = [
    { href: `${process.env.NEXT_PUBLIC_TELEGRAM}`, label: "Telegram", icon: telegram },
    { href: `${process.env.NEXT_PUBLIC_X}`, label: "X", icon: x },
    { href: `${process.env.NEXT_PUBLIC_DAPP_HOST}`, label: "Dapp", icon: dapp },
    { href: `${process.env.NEXT_PUBLIC_DOCS}`, label: "Docs", icon: github },
  ];
  const infoLinks = [
    {
      href: `${process.env.NEXT_PUBLIC_ETHERSCAN}`,
      label: "Etherscan",
    },
    {
      href: `${process.env.NEXT_PUBLIC_DEXSCREENER}`,
      label: "Dexscreener",
    },
    {
      href: `${process.env.NEXT_PUBLIC_DEXTOOLS}`,
      label: "Dextools",
    },
    {
      href: `${process.env.NEXT_PUBLIC_BUY}`,
      label: "Buy",
    },
  ];

  
  const backToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <main className="bg-[#1B1B1B] pt-10 mt-[100px]">
      <section className="w-full lg:max-w-[1200px] 2xl:max-w-[1340px] h-full mx-auto relative py-6">
        <section className="flex flex-col gap-8 lg:flex-row px-4 lg:px-0 items-start justify-between">
          <div className="flex flex-col gap-3 px-4 lg:px-0 w-full lg:w-[320px]">
            <Image src={logo} alt="logo" />
          </div>
          <div className="w-full lg:w-fit px-4 lg:px-0">
            <div className="grid grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-[120px] ">
              {/* Our Chain Section */}
              <div>
                <h2 className="text-[#666] font-semibold mb-2 text-sm font-chakra_petch">
                  OUR CHAIN
                </h2>
                <ul className="space-y-2">
                  {chainLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`hover:text-[#0684F9] transition-colors py-2 text-[#D8D8D8]`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Products Section */}
              <div>
                <h2 className="text-[#666] font-semibold mb-2 text-sm font-chakra_petch">
                  PRODUCTS
                </h2>
                <ul className="space-y-2">
                  {productLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                        className="hover:text-[#0684F9] transition-colors py-2  text-[#D8D8D8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Info Section */}
              <div>
                <h2 className="text-[#666] font-semibold mb-2 text-sm font-chakra_petch">
                  Info
                </h2>
                <ul className="space-y-2">
                  {infoLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target="_blank"
                        className="hover:text-[#0684F9] transition-colors py-2  text-[#D8D8D8]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Follow Us Section */}
              <div>
                <h2 className="text-[#666] font-semibold mb-2 text-sm font-chakra_petch">
                  FOLLOW US
                </h2>
                <ul className="space-y-2">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                        className="hover:text-[#0684F9] transition-colors py-2 text-[#D8D8D8] flex items-center gap-[10px]"
                      >
                        <Image src={link.icon} alt="icon" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              onClick={backToTop}
              className="bg-white text-black px-4 py-2 rounded-lg  text-sm font-semibold ml-auto block w-fit mt-6"
            >
              Back to top
            </button>
          </div>
        </section>
        <p className="py-4 text-center border-t-[1px] border-[#E1E4EA1A] mt-8 text-sm font-normal  text-[#666]">
          ©️ 2024 Nexora. All Rights Reserved.
        </p>
      </section>
    </main>
  );
};

export default Footer;
