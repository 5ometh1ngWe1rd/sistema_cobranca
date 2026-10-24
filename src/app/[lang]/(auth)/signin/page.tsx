import { Params } from "next/dist/server/request/params";

import ListSignInProviders from "@/components/list/signin-providers";
import Separator from "@/ui/separator/separator";
import Dictionary from "@/dictionary/dictionary";
import Router from "@/lib/router";
import Url from "@/lib/url/url";

import * as Form from "@/components/form";
import * as Card from "@/ui/card";
import * as Box from "@/ui/box";
import Link from "@/ui/link";

export default async function SigInPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);

  const language = await url.getLanguage();

  const dictionary = new Dictionary(language);

  return (
    <Box.Content className="size-full items-center justify-center">
      <Card.Root className="flex !w-[400px] items-center justify-center rounded-lg py-md shadow-sm">
        <Card.Header className="flex-col items-center justify-center gap-y-sm px-md">
          <h1 className="text-2xl text-primary">Linha de Produção</h1>
          <h3>{dictionary.translate("welcome")}!</h3>
        </Card.Header>
        <Card.Body className="flex-col gap-y-xs px-md pt-md">
          {/* <ListSignInProviders /> */}
          {/* <Separator />
          <Link href={Router.getAssessmentPathname(language)} className="text-center text-primary">
            Acesse o painel de tarefas da linha de produção
          </Link> */}

          {/* <Box.SubContent className="relative items-center justify-center">
            <Separator />
            <span className="absolute bg-background px-xs lowercase">{dictionary.translate("or")}</span>
          </Box.SubContent> */}
          
          <Form.SignInForm initialValues={{ email: "", password: "" }} />
        </Card.Body>
      </Card.Root>
    </Box.Content>
  );
}
