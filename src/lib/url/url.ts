import { langSchema, paramSchema, searchParamSchema } from "@/lib/validation/url-schemas";
import { ParamKey, SearchParamKey } from "@/types/url.types";

type Params = Record<string, string | string[] | undefined>;
type SearchParams = { [key: string]: string | undefined };

export default class Url {
  private readonly params: Params;
  private readonly searchParams?: SearchParams;

  constructor(props: { params: Params; searchParams?: SearchParams }) {
    this.params = props.params;
    this.searchParams = props.searchParams;
  }

  public getLanguage() { //GET Lenguage from url : ptBr or Eng
    const unknownLanguage = this.params[ParamKey.LANGUAGE];
    return langSchema.extractData(unknownLanguage);
  }

  public getParamByKey(key: keyof typeof ParamKey) {//GET param of url that specifies what data is: role= ... userId= ....
    const unknownParamValue = this.params[ParamKey[key]];
    return paramSchema.extractData(unknownParamValue);
  }

  public getSearchParamByKey(key: keyof typeof SearchParamKey) { //GET the value of the search param on the url: role=[ADMIN]
    const unknownQueryValue = this.searchParams?.[SearchParamKey[key]];
    if (!unknownQueryValue) return undefined;

    return searchParamSchema.extractData(unknownQueryValue);
  }

  public static async create(props: { params: Promise<Params>; searchParams?: Promise<SearchParams> }) {
    const params = await props.params;
    const searchParams = await props.searchParams;

    return new Url({ params, searchParams });
  }
}
