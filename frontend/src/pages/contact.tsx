import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { withDateDeepSerializer } from "@abhishekchalla/frontend/utils/static-props-date-serializer";
import { BasicInfoSchema } from "@abhishekchalla/schema/basic-info";
import { orm } from "@abhishekchalla/services/orm";
import Link from "next/link";
import { useMemo } from "react";
import { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import z from "zod";

type ContactPageProps = {
  basicInfo: z.infer<typeof BasicInfoSchema.base>;
};

const ContactPage = (props: ContactPageProps) => {
  const { basicInfo } = props;

  const connections = useMemo<{ icon: IconType; url: string; label: string }[]>(
    () => [
      {
        icon: MdEmail,
        url: "mailto:" + basicInfo.email,
        label: basicInfo.email,
      },
      {
        icon: FaLinkedin,
        url: basicInfo.linkedinUrl || "",
        label: basicInfo.linkedinUrl?.split("/").slice(-1)[0] || "",
      },
      {
        icon: FaGithub,
        url: basicInfo.githubUrl || "",
        label: basicInfo.githubUrl?.split("/").slice(-1)[0] || "",
      },
    ],
    [],
  );

  return (
    <BaseLayout
      title={
        <>
          Let&apos;s have
          <br /> a chat!
        </>
      }
    >
      <div className="flex flex-col md:gap-y-2 md:mt-10">
        {connections.map((c) => (
          <Link href={c.url} key={c.url}>
            <div className="flex items-center gap-x-4 py-2">
              <c.icon size={30} />
              <span>{c.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </BaseLayout>
  );
};

export default ContactPage;

export const getStaticProps = withDateDeepSerializer<ContactPageProps>(() =>
  orm.basicInfo.getAll({}).then((res) => ({
    props: { basicInfo: res[0] },
    revalidate: false,
  })),
);
