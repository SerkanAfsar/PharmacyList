export type BaseEntityType = {
  id: number;
};
export type CityType = BaseEntityType & {
  cityName: string;
  plateCode: number;
  slug: string;
  sourceUrl: string;
  nobetciEczaneUrl: string;
  districts: DistrictType[];
};

export type DistrictType = BaseEntityType & {
  cityId: null;
  districtName: string;
  slug: string;
  sourceUrl: string;
  city: CityType;
};
export type PharmacyType = BaseEntityType & {
  cityId: null;
  districtId: number;
  pharmacyName: string;
  address: string;
  phone: string;
  latitude?: number;
  longitude?: number;
  sourceUrl: string;
  district?: DistrictType | null;
  cityName: string;
  districtName: string;
};

export type DutyCityType = {
  cityId: number;
  cityName: string;
  sourceUrl: string;
  fetchedAt?: Date;
  sourceUpdatedAt?: Date;
  dutyStartsAt: string;
  dutyEndsAt: string;
  items: DutyPharmacyType[];
  districtName: string;
};

export type DutyPharmacyType = Pick<
  PharmacyType,
  | "pharmacyName"
  | "address"
  | "phone"
  | "latitude"
  | "longitude"
  | "sourceUrl"
  | "districtName"
  | "cityName"
>;

export type DutyPharmacyCityItemType = {
  cityId: number;
  cityName: string;
  sourceUrl: string;
  fetchedAt: Date;
  sourceUpdatedAt: string | null;
  dutyStartsAt: string | null;
  dutyEndsAt: string | null;
  plateCode: number;
  [DayType.YESTERDAY]: DayDistrictPharmacyListType;
  [DayType.TODAY]: DayDistrictPharmacyListType;
  [DayType.TOMORROW]: DayDistrictPharmacyListType;
};

export enum DayType {
  YESTERDAY = "yesterday",
  TODAY = "today",
  TOMORROW = "tomorrow",
}

export type DayDistrictPharmacyListType = {
  date: string;
  page: number;
  pageSize: number;
  rowCount: number;
  totalPages: number;
  items: { districtName: string; pharmacies: DutyPharmacyType[] }[];
};
