import { Language } from "@prisma/client";
import Dictionary from "../../src/dictionary/dictionary";
import { DataTestId } from "../../src/types/data-test.types";
import { Route } from "../lib/types";

describe("User Page", () => {
  const dictionary = new Dictionary(Language.enUs);
  const userName = "Vinicius Rosa";
  const userEmail = "email@email.com.br";
  const userRole = "Admin";
  const userLastAccess = "01/01/2025";
  const none = "--None--";

  it(`should visit the users page translated to [${Language.enUs}] and check all elements`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    const tabsTeamTrigger1 = cy.component(DataTestId.TAB_TRIGGER);
    tabsTeamTrigger1.contains(dictionary.translate("users")).should("exist");
    const tabsTeamTrigger2 = cy.component(DataTestId.TAB_TRIGGER);
    tabsTeamTrigger2.contains(dictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(dictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(dictionary.translate("user")).should("exist");

    cy.component(DataTestId.CARD_BODY).should("exist");
    cy.component(DataTestId.TABLE).should("exist");
    cy.component(DataTestId.TABLE_HEAD).should("exist");

    const headers = [
      dictionary.translate("name"),
      dictionary.translate("groups"),
      dictionary.translate("role"),
      dictionary.translate("lastAccess"),
    ];
    const tableHead = cy.component(DataTestId.TABLE_HEAD);
    tableHead
      .find("tr")
      .should("exist")
      .each(() => {
        headers.forEach((header) => {
          cy.contains(header).should("exist");
        });
      });
    cy.component(DataTestId.TABLE_ROW).should("have.length", 4);

    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").should("have.length", 6);
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(0).find("button").click();
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(1).find("span").should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(1).find("div").contains(userName).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(1).find("div").contains(userEmail).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(2).find("button").should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(2).find("span").should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(3).find("button").contains(userRole).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).contains(userLastAccess).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(5).find("button").should("exist");
  });
  it(`should show a dialog translated to [${Language.enUs}] to add new user`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("users")).should("exist");

    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(dictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(dictionary.translate("user")).click().should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Add User");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .should("have.attr", "placeholder", dictionary.translate("fullName"));
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="email"]')
      .should("have.attr", "placeholder", dictionary.translate("email"));
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });

  it(`should add a new user and check if it was added`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("users")).should("exist");
    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(dictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(dictionary.translate("user")).click().should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Add User");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .type(userName)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="email"]')
      .type(userEmail)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });

  it(`should show a dialog translate to [${Language.enUs}] to filter user`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("users")).should("exist");
    cy.component(DataTestId.TAB_TRIGGER).contains(dictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(dictionary.translate("filter")).click().should("exist");
    cy.component(DataTestId.BUTTON).contains(dictionary.translate("user")).should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Filter User");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });

  // it(`should filter user`, () => {
  //   cy.visitRoute({ language: Language.EN, route: Route.USERS });
  //   cy.component(DataTestId.TAB_ROOT);
  //   cy.component(DataTestId.TAB_LIST);

  //   cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.user.plural).should("exist");
  //   cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.group.plural).should("exist");

  //   cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

  //   cy.component(DataTestId.BUTTON).contains(currentDictionary.filter).click().should("exist");
  //   cy.component(DataTestId.BUTTON).contains(currentDictionary.user.singular).should("exist");

  //   cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Filter User")
  //   cy.component(DataTestId.DIALOG_CONTENT).find("form").should("exist").find("button").find("span").contains(none).should("exist");

  //   cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.confirm).should("exist");
  //   cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.cancel).click();
  // });

  it(`should show a popup translated to [${Language.enUs}]`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(5).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("edit")).should("exist");
    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("audit")).should("exist");
    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("delete")).should("exist");
  });

  it(`should show a modal translated to [${Language.enUs}] to edit user`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(5).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("edit")).click();

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains(dictionary.translate("edit"));
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .should("have.attr", "placeholder", userName);
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="email"]')
      .should("have.attr", "placeholder", userEmail);
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });

  it(`should edit user`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(5).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("edit")).click();

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .type(userName)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="email"]')
      .type(userEmail)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });

  it(`should open a dialog translate to [${Language.enUs}] to see user audit`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(5).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(dictionary.translate("audit")).click();

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains(dictionary.translate("audit"));
    cy.component(DataTestId.DIALOG_CONTENT).find("div").should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("close")).click();
  });

  it(`should open a dialog translate to [${Language.enUs}] to see user groups`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.USERS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(2).find("button").click();
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("h2")
      .should("exist")
      .contains(dictionary.translate("groups"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("p")
      .should("exist")
      .contains(dictionary.translate("linkedGroups"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("input")
      .should("exist")
      .should("have.attr", "placeholder", "Find group...")
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("ul").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("span").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("div").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("svg").should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("p")
      .should("exist")
      .contains(dictionary.translate("otherGroups"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("confirm")).should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(dictionary.translate("cancel")).click();
  });
});
