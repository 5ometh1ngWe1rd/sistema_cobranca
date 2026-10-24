"use client";

import { ForgotPassword } from "./forgot-password";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { getSession, signIn } from "next-auth/react";
import { useDictionary } from "@/hooks";
import { useEffect } from "react";

import * as Input from "@/ui/input";
import * as Form from "@/ui/form";

type FormSignInProps = { initialValues: { password: string; email: string } };

export default function SignInForm(props: FormSignInProps) {
  const { dictionary, language } = useDictionary();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (searchParams.get("error") === "CredentialsSignin") {
      alert(dictionary.translate("invalidCredentials"));
      router.replace(`/${language}/signin`);
    }
  }, [searchParams, dictionary, language, router]);

  async function handleOnAction(credentials: FormData) {
    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: credentials.get("email"),
        password: credentials.get("password"),
      });

      if (!result || result.error) {
        alert(dictionary.translate("invalidCredentials"));
        return;
      }

      const session = await getSession();
      const roles = session?.user.roles ?? [];
      const isManagementUser = roles.some(({ role }) => role === "ADMIN" || role === "SUPERVISOR");
      const isOperator = roles.some(({ role }) => role === "OPERATOR");

      if (isManagementUser) {
        router.replace(`/${language}/system/dashboard`);
      } else if (isOperator) {
        router.replace(`/${language}/operator`);
      } else {
        alert("Seu usuário não possui um perfil de acesso configurado.");
      }
    } catch (error) {
      console.error("erro aqui", error);
    }
  }

  return (
    <Form.Root id="form-sign-up-id" action={handleOnAction} initialValues={props.initialValues}>
      {({ values, setValues }) => (
        <>
          <Form.Field name="email" serverInvalid>
            <Form.Label>{dictionary.translate("email")}</Form.Label>
            <Form.Control>
              <Input.Root value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })}>
                <Input.Input />
              </Input.Root>
            </Form.Control>
            <Form.Message />
          </Form.Field>

          <Form.Field name="password" serverInvalid>
            <Form.Label>{dictionary.translate("password")}</Form.Label>
            <Form.Control>
              <Input.Root value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })}>
                <Input.Input />
              </Input.Root>
            </Form.Control>
            <Form.Message />
            <ForgotPassword />
          </Form.Field>
          <Form.Submit className="w-full">{dictionary.translate("signin")}</Form.Submit>
        </>
      )}
    </Form.Root>
  );
}
