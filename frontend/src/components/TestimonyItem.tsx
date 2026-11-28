import { DB_TYPES } from "@abhishekchalla/schema/db-types";
import { ORMQueryByIdResponse } from "@abhishekchalla/services/orm";
import Image from "next/image";
import Link from "next/link";
import { BsStarFill } from "react-icons/bs";

type TestimonyItemProps = {
  testimony: ORMQueryByIdResponse<typeof DB_TYPES.testimony, { person: true }>;
};

export const TestimonyItem = ({ testimony }: TestimonyItemProps) => (
  <div className="flex items-center gap-x-4">
    <Image
      src={testimony.person?.pictureUrl || ""}
      alt=""
      height={110}
      width={110}
      className="object-contain rounded-xl"
    />
    <div className="flex flex-col">
      <Rating value={testimony.rating} />
      <h3 className="mt-2">{testimony.title}</h3>
      <p className="mb-2">{testimony.testimony}</p>
      <Link href={testimony.person?.linkedinUrl || ""}>
        {testimony.person?.name}
      </Link>
    </div>
  </div>
);

const Rating = ({ value }: { value: number }) => (
  <div className="flex gap-x-2">
    {new Array(5)
      .fill(<BsStarFill color="blue" />, 0, value)
      .fill(<BsStarFill color="#999" />, value, 5)}
  </div>
);
