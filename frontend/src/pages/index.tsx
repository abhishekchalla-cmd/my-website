import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { MENU } from "@abhishekchalla/frontend/consts";
import Head from "next/head";
import Link from "next/link";
import { FaDownload } from "react-icons/fa";

export default function Home() {
  return (
    <BaseLayout padBottom={false}>
      <Head>
        <title>Abhishek Challa - Software Developer</title>
      </Head>
      <div className="flex flex-col flex-1 justify-center pt-3 md:pt-0">
        <div className="font-bold text-4xl md:text-[42px] leading-10 -mt-20">
          <b>
            Hi! I am
            <br /> Abhishek!
          </b>
        </div>
        <p className="mt-5 w-40 md:w-80 font-semibold text-gray-500">
          ...and I would love to help you out with your{" "}
          <b className="underline">Software Dev</b> needs!
        </p>
        <ul className="mt-10 md:mt-16 text-xl flex flex-col gap-y-2">
          {MENU.home.map((item) => (
            <li key={item.link} className="mt-10">
              <Link href={item.link}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <button className="mt-8 btn-secondary font-bold w-max">
          DOWNLOAD CV <FaDownload size={20} />
        </button>
      </div>
    </BaseLayout>
  );
}
