import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "@abhishekchalla/frontend/utils/static-props-date-serializer";
import { orm, ORMQueryAllResponse } from "@abhishekchalla/services/orm";
import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { ExperienceItem } from "@abhishekchalla/frontend/components/ExperienceItem";
import { DB_TYPES } from "@abhishekchalla/schema/db-types";

type ExperiencePageProps = {
  experiences: ORMQueryAllResponse<
    typeof DB_TYPES.experience,
    { company: true }
  >;
};

const ExperiencePage = withDateDeepDeserializer(
  (props: ExperiencePageProps) => {
    const { experiences } = props;

    return (
      <BaseLayout title="Experience">
        <div className="flex flex-col">
          {experiences.map((e) => (
            <ExperienceItem
              key={e.id}
              experience={e}
              className="border-b border-gray-300"
            />
          ))}
        </div>
      </BaseLayout>
    );
  },
);

export default ExperiencePage;

export const getStaticProps = withDateDeepSerializer<ExperiencePageProps>(
  async () => {
    const experiences = await orm.experience.getAll({ company: true });

    return {
      props: { experiences },
      revalidate: false,
    };
  },
);
