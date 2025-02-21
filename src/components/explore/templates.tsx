import Image from "next/image";
import imageIcon from "@/images/screens/img-gen.svg";
import documentIcon from "@/images/screens/document.svg";
import gemini from "@/images/screens/gemini.svg";

export default function Templates() {
  const templates = [
    {
      title: "Image Generator",
      icon: imageIcon,
      decscription:
        "A GPT specialized in generating and refining images with a mix of professional and friendly tone.",
    },
    {
      title: "Document Generator",
      icon: documentIcon,
      decscription:
        "The Web3 Wiki dApp. You can now explore various topics related to Web3 technologies.",
    },
  ];

  return (
    <div className="w-full flex items-stretch justify-start overflow-hidden gap-3">
      {templates.map((template) => (
        <div
          className="w-full max-w-[228px] shrink-0 self-stretch py-6 px-4
          bg-[rgba(255,255,255,0.40)]
          rounded-2xl border border-[rgba(255,255,255,0.24)]
          "
          key={template.title}
        >
          <div className="size-8 rounded-lg bg-[linear-gradient(180deg,#0684F9_3.28%,#040B93_109.94%)] flex items-center justify-center">
            <Image src={template.icon} alt="icon" />
          </div>
          <div className="mt-[12.55px] text-[#1B1B1B] text-[14px] leading-[134.42%] font-semibold tracking-[-0.14px]">
            {template.title}
          </div>
          <div className="mt-[6px] text-[12px] leading-normal tracking-[-0.12px] text-[rgba(27,27,27,0.64)]">
            {template.decscription}
          </div>

          <div
            className="mt-10 w-full rounded-full boredr-[0.784px] border-[#EAEAEA] px-[25px] py-3 flex items-center justify-center gap-1.5 bg-white
          shadow-[0px_3.136px_4.705px_0px_rgba(0,0,0,0.10)]
          "
          >
            <Image src={gemini} alt="gemini" />
            <div>Try Now</div>
          </div>
        </div>
      ))}
    </div>
  );
}
