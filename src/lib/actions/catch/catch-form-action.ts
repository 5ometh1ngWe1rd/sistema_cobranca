import KnownError from "@/lib/error/known-error";

import { ZodFieldError } from "@/lib/validation/schema-validator";
import { ActionState } from "@/types/commom.types";

export default function catchAction(action: (prevState: ActionState, formData: FormData) => Promise<ActionState>) {
  return async (prevState: ActionState, formData: FormData): Promise<ActionState> => {
    try {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 2000));
     
      return await action(prevState, formData);
    } catch (error) {

      if (error instanceof ZodFieldError) return { error: error.getError() };
      if (error instanceof KnownError) return { error: error.message };
      return { error: "oneUnexpectedErrorOccurredPleaseTryAgainLater" };
    }
  };
}
