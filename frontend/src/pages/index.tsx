import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { PAGE_PATHS } from "@abhishekchalla/frontend/consts";
import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <BaseLayout padBottom={false}>
      <Head>
        <title>Abhishek Challa - Software Developer</title>
      </Head>
      <div className="flex flex-col flex-1 justify-center">
        <div className="font-bold text-[42px] leading-12 -mt-20">
          <b>
            Hi! I am
            <br /> Abhishek
          </b>
        </div>
        <p className="mt-5 w-40 md:w-80 font-semibold text-gray-500">
          ...and I would love to help you out with your{" "}
          <b className="underline">Software Dev</b> needs!
        </p>
        <ul className="mt-16 text-2xl flex flex-col gap-y-3">
          <li className="mt-10">
            <Link href={PAGE_PATHS.about}>About Me</Link>
          </li>
          <li className="mt-10">
            <Link href={PAGE_PATHS.offerings}>My Offerings</Link>
          </li>
          <li className="mt-10">
            <Link href={PAGE_PATHS.projects}>My Portfolio</Link>
          </li>
          <li className="mt-10">
            <Link href={PAGE_PATHS.skills}>My Skills</Link>
          </li>
          <li className="mt-10">
            <Link href={PAGE_PATHS.experience}>My Experience</Link>
          </li>
          <li className="mt-10">
            <Link href={PAGE_PATHS.testimonies}>Testimonies</Link>
          </li>
        </ul>
      </div>
    </BaseLayout>
  );
}
