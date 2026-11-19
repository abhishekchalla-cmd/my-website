import { ProjectSchema } from "@abhishekchalla/schema/project";
import moment from "moment";
import { z } from "zod/v4";
import { NotionRichText } from "@abhishekchalla/notion/ui/rich-text";
import Link from "next/link";
import { PAGE_PATHS } from "../consts";
import Image from "next/image";

export type ProjectListItemProps = {
  project: z.infer<typeof ProjectSchema.base>;
  sNo: number;
};

export default function ProjectListItem(props: Readonly<ProjectListItemProps>) {
  const {
    sNo,
    project: { id, name, description, startDate, endDate, role, thumbnailUrl },
  } = props;

  return (
    <Link href={PAGE_PATHS.projects + "/" + id}>
      <div className="link-container flex flex-col">
        <div className="flex items-start justify-start">
          <div>
            <Image
              src={thumbnailUrl || ""}
              alt={"Project: " + name}
              className="rounded-lg"
              width={200}
              height={200}
            />
          </div>
          <div>
            <h2>
              {sNo}. {name}
            </h2>
            <span>
              {moment(startDate).format("M/Y")} -{" "}
              {moment(endDate).format("M/Y")}
            </span>
            <br />
            <span>
              <b>Role:</b> {role}
            </span>
          </div>
        </div>
        <NotionRichText value={description.rich_text} />
      </div>
    </Link>
  );
}
