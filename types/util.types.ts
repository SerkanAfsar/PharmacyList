export type ResponseResult<T> = {
  entity: T | null;
  entities: T[] | null;
  statusCode: number;
  success: boolean;
  errors: {
    [key: string]: string;
  } | null;
  rowCount?: number;
};

export type GetAllDataServiceType = {
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: "id" | "name";
  descending?: boolean;
  cityId?: number;
  districtId?: number;
};

export type BaseFetchProps<T extends object> = {
  method: "GET";
  url: string;
};

export type CustomComboboxItemProps = {
  id: number;
  value: string;
};

export type EnvDataType = {
  BaseApiUrl: string;
  SiteName: string;
  SECRET_KEY: string;
  PaginationCount: number;
  GoogleMapsApiKey: string;
  Site_Url: string;
};

export type ErrorResult = { [key: string]: string } | null | undefined;

export type DataType<E extends object> = {
  data: E | E[] | null;
};

export type CitySlugPharmacyPaginationType = {
  slug: string;
  page: number;
  pageSize: number;
};
