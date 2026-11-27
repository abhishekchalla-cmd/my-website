import { generateOrm } from "@abhishekchalla/orm";

import {
  getBasicInfo,
  getBasicInfos,
} from "@abhishekchalla/services/db/basic-info";
import {
  getExperience,
  getExperiences,
} from "@abhishekchalla/services/db/experience";
import {
  getOrganisation,
  getOrganisations,
} from "@abhishekchalla/services/db/organisations";
import { getPeople, getPerson } from "@abhishekchalla/services/db/people";
import {
  getProjectClientRelation,
  getProjectClientRelations,
} from "@abhishekchalla/services/db/project-client-relations";
import {
  getProjectPeopleRelation,
  getProjectPeopleRelations,
} from "@abhishekchalla/services/db/project-people-relations";
import { getProject, getProjects } from "@abhishekchalla/services/db/projects";
import { getSkill, getSkills } from "@abhishekchalla/services/db/skills";
import {
  getTestimonies,
  getTestimony,
} from "@abhishekchalla/services/db/testimonies";
import {
  getOffering,
  getOfferings,
} from "@abhishekchalla/services/db/offerings";
import { DB_TYPES, DBTypes } from "@abhishekchalla/schema/db-types";
import { getAllObjectRelations } from "@abhishekchalla/notion/index";
import {
  finalBaseSchema,
  finalRelationsSchema,
  finalSchemaVRawSchemaRelationsMapping,
} from "@abhishekchalla/schema";
import { relationPropertiesInfo } from "@abhishekchalla/services/notion-data.json";
import {
  getProjectDetailPage,
  getProjectDetailPages,
} from "@abhishekchalla/services/db/project-detail-page";
import {
  Prettify,
  RelationsResolverOpts,
  Schema,
} from "@abhishekchalla/orm/types";

export const orm = generateOrm(
  DB_TYPES,

  // Final schema
  finalBaseSchema,
  finalRelationsSchema,

  // Get By Id
  {
    basicInfo: getBasicInfo,
    experience: getExperience,
    organisation: getOrganisation,
    person: getPerson,
    projectClientRelation: getProjectClientRelation,
    projectPeopleRelation: getProjectPeopleRelation,
    project: getProject,
    skill: getSkill,
    testimony: getTestimony,
    offerings: getOffering,
    projectDetailPage: getProjectDetailPage,
  },

  // Get All
  {
    basicInfo: getBasicInfos,
    experience: getExperiences,
    organisation: getOrganisations,
    person: getPeople,
    projectClientRelation: getProjectClientRelations,
    projectPeopleRelation: getProjectPeopleRelations,
    project: getProjects,
    skill: getSkills,
    testimony: getTestimonies,
    offerings: getOfferings,
    projectDetailPage: getProjectDetailPages,
  },

  // Get related data function
  async (rootDBType, objectId, finalSchemaRelationKey) => {
    const relationKeyId = (
      relationPropertiesInfo as typeof finalSchemaVRawSchemaRelationsMapping
    )[rootDBType][finalSchemaRelationKey];

    return getAllObjectRelations(objectId, relationKeyId as string);
  },
);

export type ORMQueryByIdResponse<
  BaseDBType extends keyof DBTypes,
  RRO extends RelationsResolverOpts<
    DBTypes,
    BaseDBType,
    typeof finalRelationsSchema
  >,
> = Prettify<
  Schema<
    DBTypes,
    typeof finalBaseSchema,
    typeof finalRelationsSchema,
    BaseDBType,
    RRO
  >
>;

export type ORMQueryAllResponse<
  BaseDBType extends keyof DBTypes,
  RRO extends RelationsResolverOpts<
    DBTypes,
    BaseDBType,
    typeof finalRelationsSchema
  >,
> = Prettify<ORMQueryByIdResponse<BaseDBType, RRO>[]>;
