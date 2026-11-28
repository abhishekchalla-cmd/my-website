import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { orm } from "@abhishekchalla/services/orm";
import ProjectListItem, {
  ProjectListItemProps,
} from "@abhishekchalla/frontend/components/ProjectListItem";
import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "@abhishekchalla/frontend/utils/static-props-date-serializer";
import { useMemo } from "react";

type ProjectsListingPageProps = {
  projects: ProjectListItemProps["project"][];
};

const ProjectsListingPage = withDateDeepDeserializer(
  (props: Readonly<ProjectsListingPageProps>) => {
    const { projects } = props;

    const sortedProjects = useMemo(
      () =>
        projects.toSorted(
          (a, b) => (a.order || Infinity) - (b.order || Infinity),
        ),
      [],
    );

    return (
      <BaseLayout title="My Portfolio">
        <div className="flex flex-col gap-y-7 mt-8 -mx-6 md:mx-0">
          {sortedProjects.map((project, index) => (
            <ProjectListItem
              key={project.id}
              project={project}
              sNo={index + 1}
            />
          ))}
        </div>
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
