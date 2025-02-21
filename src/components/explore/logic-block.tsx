import timer from "@/images/screens/timer.svg";
import Image from "next/image";
import binance from "@/images/screens/binance.svg";
import hashtag from "@/images/screens/hashtag.svg";
import eth from "@/images/screens/eth.svg";

export default function LogicBlocks() {
  const blocks = [
    {
      title: "Timer",
      icon: timer,
    },
    {
      title: "Binance",
      icon: binance,
    },
    {
      title: "Binance Connector",
      icon: binance,
    },
    {
      title: "Decimal branch",
      icon: hashtag,
    },
    {
      title: "Ethereum Connector",
      icon: eth,
    },
  ];

  return (
    <div className="w-full flex  items-center justify-center">
      <div className="w-full max-w-[264px] flex flex-col items-center gap-1.5">
        {blocks.map((block, index) => (
          <div
            key={block.title}
            className={`w-full flex items-center 
        ${index % 2 === 0 ? "justify-start" : "justify-end"}
        `}
          >
            <div
              className="rounded-full border border-[rgba(255,255,255,0.24)] 
            bg-[rgba(255,255,255,0.10)] w-full max-w-[240px]
            backdrop-blur-[6px] px-4 py-2 flex items-center justify-start
          "
            >
              <Image src={block.icon} alt={block.title} />
              <span className="text-[#FFF] text-sm tracking-[-0.14px] font-medium ml-2">
                {block.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
