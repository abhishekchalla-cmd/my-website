import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { TestimonyItem } from "@abhishekchalla/frontend/components/TestimonyItem";
import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "@abhishekchalla/frontend/utils/static-props-date-serializer";
import { DB_TYPES } from "@abhishekchalla/schema/db-types";
import { orm, ORMQueryAllResponse } from "@abhishekchalla/services/orm";

type TestimoniesPageProps = {
  testimonies: ORMQueryAllResponse<typeof DB_TYPES.testimony, { person: true }>;
};

const TestimoniesPage = withDateDeepDeserializer(
  (props: TestimoniesPageProps) => {
    const { testimonies } = props;

    return (
      <BaseLayout title="Testimonies">
        <div className="grid md:grid-cols-2 gap-y-10 md:gap-y-12 mt-4 md:mt-8">
          {testimonies
            .toSorted((a, b) => (a.order || Infinity) - (b.order || Infinity))
            .map((t) => (
              <TestimonyItem key={t.id} testimony={t} />
            ))}
        </div>
      </BaseLayout>
    );
  },
);

export default TestimoniesPage;

export const getStaticProps = withDateDeepSerializer<TestimoniesPageProps>(() =>
  orm.testimony
    .getAll({ person: true })
    .then((testimonies) => ({ props: { testimonies } })),
);
