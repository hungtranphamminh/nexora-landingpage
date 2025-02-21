import Image from "next/image";
import welcome from "@/images/screens/welcome.png";

export default function Welcome() {
  return (
    <div className="w-full flex items-center justify-center">
      <Image
        src={welcome}
        alt="timer"
        className="rounded-[12px] border-[3px] border-[rgba(255,255,255,0.24)]
        
        "
        width={280}
        height={216}
      />
    </div>
  );
}
