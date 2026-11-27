import { withDateDeepDeserializer } from "@abhishekchalla/frontend/utils/static-props-date-serializer";
// import { DB_TYPES } from "@abhishekchalla/schema/db-types";
// import { ORMQueryAllResponse } from "@abhishekchalla/services/orm";

// type TestimoniesPageProps = {
//   testimonies: ORMQueryAllResponse<typeof DB_TYPES.testimony, { person: true }>;
// };

const TestimoniesPage = withDateDeepDeserializer(() => <></>);

export default TestimoniesPage;
