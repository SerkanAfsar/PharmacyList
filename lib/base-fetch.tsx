"use server";
import { BaseFetchProps, ResponseResult } from "@/types";
import { EnvValues } from "./utils";

export async function BaseFetch<EntityType extends object>({
  method,
  url,
}: BaseFetchProps<EntityType>): Promise<ResponseResult<EntityType>> {
  const newUrl = EnvValues.BaseApiUrl + url;

  const headers = new Headers();
  headers.set("Content-Type", "application/json; charset=utf-8");

  const response = await fetch(newUrl, {
    method,
    headers,
  });

  const contentHeader = response.headers.get("Content-Type");
  if (!contentHeader || !contentHeader.includes("application/json"))
    throw new Error(response.statusText ?? "Backend Error");

  const result: ResponseResult<EntityType> = await response.json();

  return result;
}
