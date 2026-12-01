import { MENU, PAGE_PATHS } from "@abhishekchalla/frontend/consts";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import Hamburger from "@abhishekchalla/frontend/assets/hamburger.svg";

export default function Navbar() {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  return (
    <>
      <div
        className="w-full flex justify-between sticky top-0 items-center px-6 pt-4 pb-16 mx-auto max-w-[1000px]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #ffffff, #ffffff, #ffffff, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0))",
        }}
      >
        <button onClick={() => setIsNavbarOpen(!isNavbarOpen)}>
          <Image src={Hamburger} alt="hamburger" height={25} />
        </button>
        <Link href={PAGE_PATHS.contact}>
          <button className="btn-primary">Contact Me</button>
        </Link>
      </div>

      <div
        className="fixed top-0 w-screen h-dvh z-10"
        style={{
          transition: "0.35s",
          backgroundColor: "var(--primary)",
          left: isNavbarOpen ? "0" : "-100vw",
        }}
      >
        <div className="h-dvh flex justify-center items-center w-full mx-auto max-w-250 relative">
          <button
            className="absolute top-3 left-2"
            onClick={() => setIsNavbarOpen(false)}
          >
            <IoClose color="#fff" size={45} />
          </button>

          <div
            className="flex flex-col gap-y-6 md:gap-y-8 text-2xl md:text-3xl -translate-x-4"
            onClick={() => setIsNavbarOpen(false)}
          >
            {MENU.navbar.map((item) => (
              <Link style={{ color: "#fff" }} href={item.link} key={item.link}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
