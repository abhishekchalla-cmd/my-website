import Navbar from "@abhishekchalla/frontend/components/navbar";
import Head from "next/head";

export default function BaseLayout({
  children,
  title,
  padBottom = true,
}: {
  readonly children: React.ReactNode;
  readonly title?: string;
  readonly padBottom?: boolean;
}) {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Head>
        <title>Abhishek Challa {title && `- ${title}`}</title>
      </Head>
      <Navbar />
      <div
        className={`w-full max-w-250 mx-auto px-6 flex-1 flex flex-col ${padBottom ? "pb-40" : ""}`}
      >
        {title && <h1 className="mb-6">{title}</h1>}
        {children}
      </div>
    </div>
  );
}
