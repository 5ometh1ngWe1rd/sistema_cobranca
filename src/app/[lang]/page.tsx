import { redirect } from "next/navigation";
import { Params } from "next/dist/server/request/params";

export default async function LanguageHomePage({ params }: { params: Promise<Params> }) {
  const { lang } = await params;
  redirect(`/${lang}/system/dashboard`);
}
