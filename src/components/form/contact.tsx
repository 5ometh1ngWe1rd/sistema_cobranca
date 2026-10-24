"use client";

import { sendEmail } from "@/lib/utils/send-email";
import { useFormState } from "react-dom";
import { FC } from "react";
import { ForgotPassword } from "./forgot-password";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useDictionary } from "@/hooks";
import { useEffect } from "react";

import * as Input from "@/ui/input";
import * as Form from "@/ui/form";

// export type FormData = {
//   name: string;
//   email: string;
//   message: string;
// };

type FormSignInProps = { initialValues: { password: string; email: string } };

export default function Contact(props: FormSignInProps) {//TODO: Form to send the assessments infos to email
  const { dictionary, language } = useDictionary();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (searchParams.get("error") === "CredentialsSignin") {
      alert(dictionary.translate("invalidCredentials"));
      router.replace("/ptBr/signin");
    }
  }, [searchParams, dictionary, router]);

  async function handleOnAction(credentials: FormData) {
    const urlCallbackIncoming = searchParams.get("callbackUrl");

    try {
      await signIn("credentials", {
        redirect: true,
        email: credentials.get("email"),
        password: credentials.get("password"),
        callbackUrl: urlCallbackIncoming ?? "/ptBr/system/dashboard",
      });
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




// const Contact: FC = () => {
//   const initialState : FormData = {
//     name: "",
//     email: "",
//     message: "",
//   };
//   const { register, handleSubmit } = useFormState<FormData>(initialState, null);

//   function onSubmit(data: FormData) {
//     sendEmail(data);
//   }

//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <div className="mb-5">
//         <label htmlFor="name" className="mb-3 block text-base font-medium text-black">
//           Full Name
//         </label>
//         <input
//           type="text"
//           placeholder="Full Name"
//           className="w-full rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 outline-none focus:border-purple-500 focus:shadow-md"
//           {...register("name", { required: true })}
//         />
//       </div>
//       <div className="mb-5">
//         <label htmlFor="email" className="mb-3 block text-base font-medium text-black">
//           Email Address
//         </label>
//         <input
//           type="email"
//           placeholder="example@domain.com"
//           className="w-full rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 outline-none focus:border-purple-500 focus:shadow-md"
//           {...register("email", { required: true })}
//         />
//       </div>
//       <div className="mb-5">
//         <label htmlFor="message" className="mb-3 block text-base font-medium text-black">
//           Message
//         </label>
//         <textarea
//           rows={4}
//           placeholder="Type your message"
//           className="w-full resize-none rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 outline-none focus:border-purple-500 focus:shadow-md"
//           {...register("message", { required: true })}
//         ></textarea>
//       </div>
//       <div>
//         <button className="hover:shadow-form rounded-md bg-purple-500 px-8 py-3 text-base font-semibold text-white outline-none">
//           Submit
//         </button>
//       </div>
//     </form>
//   );
// };

// export default Contact;
