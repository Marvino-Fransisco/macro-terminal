import { XMLParser } from "fast-xml-parser";
import { LIST_TAGS } from "../constants/sec";

export const createSecXmlParser = () =>
  new XMLParser({
    ignoreAttributes: true,
    parseTagValue: false,
    removeNSPrefix: true,
    isArray: (name) => LIST_TAGS.has(name),
  });
