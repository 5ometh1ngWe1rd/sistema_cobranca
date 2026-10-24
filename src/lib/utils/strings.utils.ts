import { Language } from "@prisma/client";

export default class StringUtils {
  public static getInitialsFromName(name: string) {
    const nameWords = name.split(" ");
    const initials = nameWords.map((word) => word.at(0));
    const validInitials: string[] = initials.filter((char) => char !== undefined);

    if (validInitials.length < 2) return validInitials[0];
    return [validInitials[0], validInitials[validInitials.length - 1]].join("");
  }

  public static isInclude(target: string, value: string, options?: { insesitiveCase?: boolean }): boolean {
    if (options?.insesitiveCase) {
      const targetLower = target.toLowerCase();
      const valueLower = value.toLowerCase();
      return targetLower.includes(valueLower);
    }

    return target.includes(value);
  }

  public static getDateString(
    date: Date,
    options?: { language?: Language; monthStyle?: "short" | "2-digit" | "long" }
  ): string {
    const locale = options?.language === Language.ptBr ? "pt-BR" : "en-US";

    return date.toLocaleDateString(locale, {
      day: "2-digit",
      month: options?.monthStyle ?? "2-digit",
      year: "numeric",
    });
  }
}
