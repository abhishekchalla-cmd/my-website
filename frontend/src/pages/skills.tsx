import {
  NOTION_SKILL_TYPE_TO_SKILL_TYPE,
  SKILL_TYPE,
  SkillSchema,
} from "@abhishekchalla/schema/skill";
import z from "zod";
import BaseLayout from "../components/layouts/base";
import {
  withDateDeepDeserializer,
  withDateDeepSerializer,
} from "../utils/static-props-date-serializer";
import { orm } from "@abhishekchalla/services/orm";
import _invert from "lodash/invert";
import { Skill } from "../components/Skill";

type SkillsPageProps = {
  skills: z.infer<typeof SkillSchema.base>[];
};

const SkillsPage = withDateDeepDeserializer((props: SkillsPageProps) => {
  const { skills } = props;

  return (
    <BaseLayout title="Skills">
      <div className="flex flex-col gap-y-12 mt-4">
        {Object.keys(SKILL_TYPE).map((st) => {
          const skillsSelection = skills.filter((s) => s.type === st);

          return (
            <div key={st} className="flex flex-col gap-y-4">
              <h2>{_invert(NOTION_SKILL_TYPE_TO_SKILL_TYPE)[st]}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-5">
                {skillsSelection
                  .toSorted((a, b) => (b.score || 0) - (a.score || 0))
                  .map((s) => (
                    <Skill skill={s} key={s.id} />
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </BaseLayout>
  );
});

export default SkillsPage;

export const getStaticProps = withDateDeepSerializer<SkillsPageProps>(
  async () => {
    const skills = await orm.skill.getAll({});

    return { props: { skills } };
  },
);
