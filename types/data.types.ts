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
};

export type DutyPharmacyType = Pick<
  PharmacyType,
  "pharmacyName" | "address" | "phone" | "latitude" | "longitude" | "sourceUrl"
> & { districtName: string };
