import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { orm } from "@abhishekchalla/services/orm";
import ProjectListItem, {
  ProjectListItemProps,
} from "@abhishekchalla/frontend/components/ProjectListItem";
import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "@abhishekchalla/frontend/utils/static-props-date-serializer";

type ProjectsListingPageProps = {
  projects: ProjectListItemProps["project"][];
};

const ProjectsListingPage = withDateDeepDeserializer(
  (props: Readonly<ProjectsListingPageProps>) => {
    const { projects } = props;

    return (
      <BaseLayout title="My Portfolio">
        {projects.map((project, index) => (
          <ProjectListItem key={project.id} project={project} sNo={index + 1} />
        ))}
      </BaseLayout>
    );
  },
);

export default ProjectsListingPage;

export const getStaticProps = withDateDeepSerializer<ProjectsListingPageProps>(
  async () => {
    const projects = (await orm.project.getAll({})).filter(
      (e) => e.visibility === "public",
    );

    return { props: { projects }, revalidate: false };
  },
);
