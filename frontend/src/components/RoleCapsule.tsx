import {
  NOTION_PROJECT_TO_PROJECT_ROLE,
  PROJECT_ROLE,
} from "@abhishekchalla/schema/project";
import _invert from "lodash/invert";

type RoleCapsuleProps = {
  role: (typeof PROJECT_ROLE)[keyof typeof PROJECT_ROLE];
};

export const RoleCapsule = (props: RoleCapsuleProps) => (
  <span
    className="capsule"
    style={{ backgroundColor: PROJECT_ROLE_TO_COLOR[props.role] }}
  >
    {
      (_invert(NOTION_PROJECT_TO_PROJECT_ROLE) as Record<string, string>)[
        props.role
      ]
    }
  </span>
);

const PROJECT_ROLE_TO_COLOR: { [Role in keyof typeof PROJECT_ROLE]: string } = {
  owner: "#fca979",
  tech_lead: "#fc7979",
  full_stack_developer: "#54d152",
  frontend_developer: "#79d3fc",
  creator: "#bf79fc",
};
