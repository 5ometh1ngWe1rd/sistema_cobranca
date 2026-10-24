type FormDataKeyType = "number" | "boolean" | "object" | "string";

export default class FormDataConverter {
  private static OBJECT_KEY_SYMBOL = "{}";
  private static BOOLEAN_KEY_SYMBOL = "{b}";
  private static NUMBER_KEY_SYMBOL = "{n}";

  public static fromRecord(record: Record<string, any>) {
    const formData = new FormData();
    const allKeys = Object.keys(record);

    allKeys.forEach((key) => {
      const value = record[key];

      switch (typeof value) {
        case "string":
          return formData.append(key, value);
        case "number":
          return formData.append(this.getKeyByType(key, "number"), value.toString());
        case "bigint":
          return formData.append(this.getKeyByType(key, "number"), value.toString());
        case "boolean":
          return formData.append(this.getKeyByType(key, "boolean"), value ? "true" : "");
        case "symbol":
          return formData.append(key, value.toString());
        case "undefined":
          return;
        case "object": {
          if (value === null) return;
          formData.append(this.getKeyByType(key, "object"), JSON.stringify(value));
        }
        case "function":
          return;
      }
    });
    return formData;
  }

  public static getRecordFrom(formData: FormData): Record<string, any> {
    const allUniqueKeys = new Set(formData.keys());

    let result: Record<string, any> = {};

    allUniqueKeys.forEach((key) => {
      const value = formData.get(key);
      if (!value || typeof value !== "string") return;

      switch (this.getKeyType(key)) {
        case "number":
          return (result = { ...result, [this.getKeyWithouSymbol(key)]: Number(value) });
        case "boolean":
          return (result = { ...result, [this.getKeyWithouSymbol(key)]: value === "true" });
        case "object":
          return (result = { ...result, [this.getKeyWithouSymbol(key)]: JSON.parse(value) });
        case "string":
          return (result = { ...result, [key]: value });
      }
    });

    return result;
  }

  private static getKeyByType(key: string, type: FormDataKeyType) {
    switch (type) {
      case "number":
        return key + this.NUMBER_KEY_SYMBOL;
      case "boolean":
        return key + this.BOOLEAN_KEY_SYMBOL;
      case "object":
        return key + this.OBJECT_KEY_SYMBOL;
      case "string":
        return key;
    }
  }

  private static getKeyType(key: string): FormDataKeyType {
    if (key.endsWith(this.OBJECT_KEY_SYMBOL)) return "object";
    if (key.endsWith(this.BOOLEAN_KEY_SYMBOL)) return "boolean";
    if (key.endsWith(this.NUMBER_KEY_SYMBOL)) return "number";
    return "string";
  }

  private static getKeyWithouSymbol(key: string) {
    return key
      .replace(this.OBJECT_KEY_SYMBOL, "")
      .replace(this.BOOLEAN_KEY_SYMBOL, "")
      .replace(this.NUMBER_KEY_SYMBOL, "");
  }
}
