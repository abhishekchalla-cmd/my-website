import Navbar from "@abhishekchalla/frontend/components/navbar";
import { getNodeText } from "@abhishekchalla/frontend/utils/dom";
import Head from "next/head";
import React from "react";

export default function BaseLayout({
  children,
  title,
  padBottom = true,
}: {
  readonly children: React.ReactNode;
  readonly title?: string | React.ReactNode;
  readonly padBottom?: boolean;
}) {
  return (
    <div className="w-full min-h-dvh flex flex-col">
      <Head>
        <title>
          Abhishek Challa{" "}
          {title &&
            "- " + (typeof title === "string" ? title : getNodeText(title))}
        </title>
      </Head>
      <Navbar />
      <div
        className={`w-full max-w-250 mx-auto px-6 flex-1 flex flex-col ${padBottom ? "pb-40" : ""}`}
      >
        {title && <h1 className="mb-6 md:mb-10">{title}</h1>}
        {children}
      </div>
    </div>
  );
}
