import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import { RoleCapsule } from "@abhishekchalla/frontend/components/RoleCapsule";
import { PAGE_PATHS } from "@abhishekchalla/frontend/consts";
import { MOMENT_FORMATS } from "@abhishekchalla/frontend/utils/date";
import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "@abhishekchalla/frontend/utils/static-props-date-serializer";
import { getBlockRecordMap } from "@abhishekchalla/notion/index";
import { ProjectSchema } from "@abhishekchalla/schema/project";
import { orm } from "@abhishekchalla/services/orm";
import { resolveNotionDBPageMediaUrl } from "@abhishekchalla/services/utils/notion";
import moment from "moment";
import { GetStaticPaths } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExtendedRecordMap } from "notion-types";
import { NotionRenderer } from "react-notion-x";
import z from "zod";

type ProjectDetailPageContextParams = { projectId: string };

type ProjectDetailPageProps = {
  project: z.infer<typeof ProjectSchema.base>;
  projectDetailPageData: ExtendedRecordMap;
};

const ProjectDetailPage = withDateDeepDeserializer(
  (props: ProjectDetailPageProps) => {
    const { project, projectDetailPageData } = props;

    return (
      <BaseLayout>
        <div className="flex items-center gap-x-5 mb-10">
          <Image
            src={project.thumbnailUrl || ""}
            alt={project.name}
            height={80}
            width={80}
            className="h-20 w-20 object-contain"
          />
          <div className="flex flex-col gap-y-2">
            <Link href={PAGE_PATHS.projects}>PROJECTS/</Link>
            <span className="font-bold text-xl md:text-3xl">
              {project.name}
            </span>
            <span className="font-bold text-gray-400">
              {moment(project.startDate).format(
                MOMENT_FORMATS.MONTH_SPELT__YEAR,
              )}{" "}
              -{" "}
              {moment(project.endDate).format(MOMENT_FORMATS.MONTH_SPELT__YEAR)}
            </span>
            <div>
              {project.role.map((r) => (
                <RoleCapsule key={r} role={r} />
              ))}
            </div>
          </div>
        </div>

        <NotionRenderer
          recordMap={projectDetailPageData}
          mapImageUrl={resolveNotionDBPageMediaUrl}
        />
      </BaseLayout>
    );
  },
);

export default ProjectDetailPage;

export const getStaticPaths: GetStaticPaths<
  ProjectDetailPageContextParams
> = async () => {
  const projects = await orm.project.getAll({});

  return {
    paths: projects.map((p) => ({ params: { projectId: p.id } })),
    fallback: false,
  };
};

export const getStaticProps = withDateDeepSerializer<ProjectDetailPageProps>(
  async (ctx) => {
    const params = ctx.params as ProjectDetailPageContextParams;
    const project = await orm.project.getById(params.projectId || "", {
      projectDetailPage: {},
    });

    const projectPageData = await getBlockRecordMap(
      project.projectDetailPage?.id || project.id,
    );

    return {
      props: {
        project,
        projectDetailPageData: projectPageData,
      },
      revalidate: false,
    };
  },
);
