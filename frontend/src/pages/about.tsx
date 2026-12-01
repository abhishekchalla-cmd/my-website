import BaseLayout from "@abhishekchalla/frontend/components/layouts/base";
import {
  getAllDbRecords,
  getBlockRecordMap,
} from "@abhishekchalla/notion/index";
import { resolveNotionDBPageMediaUrl } from "@abhishekchalla/services/utils/notion";
import { ExtendedRecordMap } from "notion-types";
import { NotionRenderer } from "react-notion-x";
import * as config from "@abhishekchalla/config";
import { NotionBasicInfoSchema } from "@abhishekchalla/schema/notion/basic-info";
import { GetStaticProps } from "next";

type AboutPageProps = {
  readonly content: ExtendedRecordMap;
};

export default function AboutPage(props: AboutPageProps) {
  return (
    <BaseLayout title="About Me">
      <NotionRenderer
        recordMap={props.content}
        mapImageUrl={resolveNotionDBPageMediaUrl}
      />
    </BaseLayout>
  );
}

export const getStaticProps: GetStaticProps<AboutPageProps> = async () => {
  const basicInfoRecord = await getAllDbRecords<typeof NotionBasicInfoSchema>(
    config.notion.db.basicInfo,
  ).then((res) => res[0]);

  return { props: { content: await getBlockRecordMap(basicInfoRecord.id) } };
};
