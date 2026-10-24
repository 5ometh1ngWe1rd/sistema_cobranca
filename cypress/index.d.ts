import { Language } from "@prisma/client";
import { DataTestId } from "../src/types/data-test.types";
import { Route } from "./lib/types";

declare global {
  namespace Cypress {
    interface Chainable {
      component(dataTest: DataTestId): Chainable<JQuery<HTMLElement>>;
      visitRoute(visitProps: { language: Language; route: Route }, exactRoute?: boolean): Chainable<any>;
    }
  }
}
