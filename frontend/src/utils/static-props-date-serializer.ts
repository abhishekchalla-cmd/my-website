/* eslint-disable @typescript-eslint/no-explicit-any */
import { GetStaticProps } from "next";
import React from "react";

export const isoDateRegex =
  /\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)/;

export const withDateDeepSerializer = <Props extends object>(
  getStaticPropsFn: GetStaticProps<Props>,
) => {
  const deepSerialise = (o: any): any => {
    if (Array.isArray(o)) {
      return o.map(deepSerialise);
    } else if (typeof o === "object" && !(o instanceof Date) && o) {
      return Object.keys(o).reduce((acc, k): object => {
        return {
          ...acc,
          [k]: deepSerialise((o as Record<string, unknown>)[k]),
        };
      }, {});
    } else if (o instanceof Date) return o.toISOString();
    else return o;
  };

  return (async (context) => {
    const result = await getStaticPropsFn(context);
    const serialized = deepSerialise(result) as ReturnType<
      typeof getStaticPropsFn
    >;
    return JSON.parse(JSON.stringify(serialized));
  }) satisfies GetStaticProps<Props>;
};

export const withDateDeepDeserializer = <
  CFn extends (...args: any[]) => ReturnType<React.FC>,
>(
  componentFn: CFn,
) => {
  const deepDeserialise = (o: any): any => {
    if (Array.isArray(o)) {
      return o.map(deepDeserialise);
    } else if (typeof o === "object" && !(o instanceof Date) && o) {
      return Object.keys(o).reduce((acc, k): object => {
        return {
          ...acc,
          [k]: deepDeserialise((o as Record<string, unknown>)[k]),
        };
      }, {});
    } else if (typeof o === "string" && isoDateRegex.test(o))
      return new Date(o);
    else return o;
  };

  return (...fnArgs: Parameters<CFn>) => {
    const args = deepDeserialise(fnArgs) as Parameters<CFn>;
    return componentFn(...args);
  };
};
