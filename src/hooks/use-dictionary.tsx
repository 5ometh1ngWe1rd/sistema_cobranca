"use client";

import Dictionary from "@/dictionary/dictionary";
import { ParamKey } from "@/types/url.types";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function useDictionary() {
  const params = useParams();
  const unknownLanguage = params[ParamKey.LANGUAGE];
  const language = Dictionary.safeParseLanguage(unknownLanguage);

  const dictionary = useMemo(() => new Dictionary(language), [language]);

  return { dictionary, language };
}
