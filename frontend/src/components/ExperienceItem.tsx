import { MOMENT_FORMATS } from "@abhishekchalla/frontend/utils/date";
import { NotionRichText } from "@abhishekchalla/notion/ui/rich-text";
import { DB_TYPES } from "@abhishekchalla/schema/db-types";
import { ORMQueryByIdResponse } from "@abhishekchalla/services/orm";
import moment from "moment";
import Image from "next/image";

export const ExperienceItem = (props: {
  experience: ORMQueryByIdResponse<
    typeof DB_TYPES.experience,
    { company: true }
  >;
  className?: string;
}) => {
  const { experience, className } = props;

  return (
    <div className={`flex flex-col pb-10 pt-8 ${className || ""}`}>
      <div className="flex items-center gap-x-5 mb-2">
        <Image
          src={experience.company?.logoUrl || ""}
          width={80}
          height={80}
          className="object-fit rounded-lg bg-gray-200"
          alt=""
        />
        <div className="flex flex-col">
          <h3>{experience.company?.name}</h3>
          <span className="font-bold text-blue-600">{experience.title}</span>
          <span className="font-bold text-gray-500">
            {moment(experience.startDate).format(
              MOMENT_FORMATS.MONTH_SPELT__YEAR,
            )}{" "}
            -{" "}
            {experience.endDate
              ? moment(experience.endDate).format(
                  MOMENT_FORMATS.MONTH_SPELT__YEAR,
                )
              : "Present"}
          </span>
        </div>
      </div>

      {(experience.company?.description.rich_text.length || 0) > 0 && (
        <div className="mt-5">
          <NotionRichText
            value={experience.company?.description.rich_text || []}
          />
        </div>
      )}
    </div>
  );
};
