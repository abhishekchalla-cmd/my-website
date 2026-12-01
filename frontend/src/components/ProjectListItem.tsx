import { ProjectSchema } from "@abhishekchalla/schema/project";
import moment from "moment";
import { z } from "zod/v4";
import { NotionRichText } from "@abhishekchalla/notion/ui/rich-text";
import Link from "next/link";
import { PAGE_PATHS } from "@abhishekchalla/frontend/consts";
import Image from "next/image";
import { RoleCapsule } from "@abhishekchalla/frontend/components/RoleCapsule";
import { MOMENT_FORMATS } from "@abhishekchalla/frontend/utils/date";
import { BiChevronRight } from "react-icons/bi";

export type ProjectListItemProps = {
  project: z.infer<typeof ProjectSchema.base>;
  sNo: number;
};

export default function ProjectListItem(props: Readonly<ProjectListItemProps>) {
  const {
    // sNo,
    project: { id, name, description, startDate, endDate, role, thumbnailUrl },
  } = props;

  return (
    <Link href={PAGE_PATHS.projects + "/" + id} className="link-container">
      <div className="flex flex-col pl-7 py-3 border-l-10 md:border-l-6 border-blue-600">
        <div className="flex items-center justify-start mb-6">
          <div>
            <Image
              src={thumbnailUrl || ""}
              alt={"Project: " + name}
              className="rounded-lg w-25 h-25 object-contain mr-6"
              width={100}
              height={100}
            />
          </div>
          <div className="flex flex-col gap-y-2 justify-start">
            <h2>{name}</h2>
            <span className="font-bold text-gray-400">
              {moment(startDate).format(MOMENT_FORMATS.MONTH_SPELT__YEAR)} -{" "}
              {moment(endDate).format(MOMENT_FORMATS.MONTH_SPELT__YEAR)}
            </span>
            <div>
              {role.map((r) => (
                <RoleCapsule key={r} role={r} />
              ))}
            </div>
          </div>
        </div>
        <NotionRichText value={description.rich_text} />
        <button className="btn-secondary w-max mt-6">
          KNOW MORE <BiChevronRight size={20} />
        </button>
      </div>
    </Link>
  );
}
