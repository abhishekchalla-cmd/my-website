import { isValidElement, ReactNode } from "react";

export function getNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(getNodeText).join("");
  }
  if (isValidElement(node) && node.props) {
    return getNodeText((node.props as { children?: ReactNode }).children);
  }
  return "";
}
