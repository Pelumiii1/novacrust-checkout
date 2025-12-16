import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiFileCopyLine } from "react-icons/ri";

export const metadata: Metadata = {
  title: "Payment Processing | Novacrust",
};

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md px-4 py-10">
        <div className="rounded-3xl bg-white shadow-md p-6 flex flex-col items-center text-center ">
          <Image
            src={"/logo.png"}
            alt="Novacrust"
            width={170}
            height={20}
            className="mb-6"
          />
          <Image
            src={"/CheckCircle.png"}
            alt=""
            width={80}
            height={80}
            className="mb-6"
          />
          <h1 className="mb-2 text-lg font-semibold text-[#000E10]">
            Your Transaction is processing.
          </h1>
          <p className="mb-4 text-sm text-[#4F4F4F]">
            The recipient will receive it shortly.
          </p>
          <div className="mb-6 inline-flex items-center justify-between w-full rounded-[10px] bg-[#F7F7F7] px-4 py-3">
            <span className="font-medium text-[14px] text-[#4F4F4F]">
              Transaction ID
            </span>
            <span className="text-[16px] text-[#013941] flex gap-2 items-center">
              NC23456789 <RiFileCopyLine cursor="pointer" />
            </span>
          </div>

          <Link
            href="/checkout"
            className="inline-flex h-11 w-full items-center justify-center rounded-full text-[#013941] text-sm font-bold"
          >
            Go back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
