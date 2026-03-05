declare module 'country-telephone-data' {
  export interface CountryData {
    name: string;
    iso2: string; // e.g., 'ng'
    dialCode: string; // e.g., '234'
    priority?: number;
    areaCodes?: string[] | null;
  }

  const countryData: {
    allCountries: CountryData[];
  };

  export default countryData;
}

