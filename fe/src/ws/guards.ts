import type { BasicData, ErrorData, DetailsData } from "@ws/types";

export function isErrorBasicData(data: ErrorData | BasicData): data is ErrorData {
  return data.type === "error";
}

export function isErrorDetailsData(data: ErrorData | DetailsData): data is ErrorData {
  return data.type === "error";
}
