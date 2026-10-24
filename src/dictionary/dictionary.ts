import { translationEnUs, translationPtBr } from "./translations";
import { Translation } from "./translations/translation.types";
import type { Language } from "@prisma/client";

const languageEnUs = "enUs" as Language;
const languagePtBr = "ptBr" as Language;
const possibleLanguages: Language[] = [languageEnUs, languagePtBr];

export default class Dictionary {
  public translation: Translation = translationPtBr;
  private language: Language;

  constructor(language: Language) {
    this.language = language;

    switch (language) {
      case languageEnUs:
        this.translation = translationEnUs;
        break;
      case languagePtBr:
        this.translation = translationPtBr;
        break;
    }
  }

  public translate(key: keyof Translation): string {
    return this.translation[key];
  }

  public resolve<T extends { language: Language }, K extends keyof T>(translations: T[], key: K): T[K] | string {
    const selectedTranslation = translations.find((translation) => translation.language === this.language);
    const translation = selectedTranslation || translations.at(0);

    return translation?.[key] ?? "-- No translation --";
  }

  public static safeParseLanguage = (language: unknown): Language => {
    if (possibleLanguages.includes(language as Language)) return language as Language;
    return languagePtBr;
  };
}
