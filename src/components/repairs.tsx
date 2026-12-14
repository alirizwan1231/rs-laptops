import {
  AppWindow,
  BatteryCharging,
  Cpu,
  Database,
  Fan,
  Hammer,
  HardDrive,
  Keyboard,
  Monitor,
  PlugZap,
  type LucideIcon,
} from "lucide-react";

export type Repair = {
  title: string;
  desc: string;
  icon: LucideIcon;
};

export const REPAIRS: Repair[] = [
  {
    title: "Screen / LCD Replacement",
    desc: "Cracked, flickering or black display? Quality replacement panels for most models, fitted and tested in-store.",
    icon: Monitor,
  },
  {
    title: "Battery Replacement",
    desc: "Weak backup, swelling or a battery that dies at 40% — swapped for a genuine-capacity replacement.",
    icon: BatteryCharging,
  },
  {
    title: "Keyboard & Touchpad",
    desc: "Dead keys, liquid damage or a jumpy touchpad — replaced and fully tested before handover.",
    icon: Keyboard,
  },
  {
    title: "Motherboard / Chip-Level Repair",
    desc: "No power, no display, random shutdowns — board-level faults diagnosed and repaired at chip level.",
    icon: Cpu,
  },
  {
    title: "SSD & RAM Upgrades",
    desc: "A slow laptop feels new again with an SSD and RAM upgrade — plus full data transfer to the new drive.",
    icon: HardDrive,
  },
  {
    title: "Hinges & Body Repair",
    desc: "Broken hinges, cracked covers and loose screens made solid again before they damage the display cable.",
    icon: Hammer,
  },
  {
    title: "Charging & Power Issues",
    desc: "Not charging, a loose DC jack or a dead charging IC — traced to the faulty part and fixed.",
    icon: PlugZap,
  },
  {
    title: "Overheating & Deep Cleaning",
    desc: "Fan service, fresh thermal paste and a full internal clean stop the noise, heat and sudden shutdowns.",
    icon: Fan,
  },
  {
    title: "Software & Windows",
    desc: "Fresh Windows installation, drivers, data backup and virus removal — set up and ready to work.",
    icon: AppWindow,
  },
  {
    title: "Data Recovery",
    desc: "Important files on a dead drive or a laptop that won't boot? We recover what's recoverable.",
    icon: Database,
  },
];

export const REPAIR_WA = "923114094634";

export function repairQuoteLink(title: string) {
  const text = `Hello RS Laptops, I need a repair: ${title}. My laptop model is: `;
  return `https://wa.me/${REPAIR_WA}?text=${encodeURIComponent(text)}`;
}

export function RepairCard({ r }: { r: Repair }) {
  const Icon = r.icon;
  return (
    <div className="flex flex-col rounded-[20px] bg-[#F4F4F6] p-5 dark:bg-[#18181C]">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-[#DFE31D] text-black">
        <Icon size={20} />
      </span>
      <h3 className="mt-4 text-[16px] font-semibold leading-snug text-[#080808] dark:text-white">
        {r.title}
      </h3>
      <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#080808]/55 dark:text-white/55">
        {r.desc}
      </p>
      <a
        href={repairQuoteLink(r.title)}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#080808] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/85"
      >
        Get quote on WhatsApp
      </a>
    </div>
  );
}
