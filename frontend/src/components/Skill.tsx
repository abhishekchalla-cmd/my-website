import { SkillSchema } from "@abhishekchalla/schema/skill";
import z from "zod";

type SkillProps = {
  skill: z.infer<typeof SkillSchema.base>;
};

export const Skill = (props: SkillProps) => (
  <div className="flex flex-col gap-y-2">
    <span className="font-bold">{props.skill.name}</span>
    <div className="flex gap-x-1">
      {new Array(5)
        .fill(<div className="h-5 w-8 bg-blue-500" />, 0, props.skill.score)
        .fill(<div className="h-5 w-8 bg-gray-400" />, props.skill.score, 5)}
    </div>
  </div>
);
