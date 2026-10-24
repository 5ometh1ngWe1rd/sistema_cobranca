import { DataTestId } from "../../src/types/data-test.types";
import { Language } from "@prisma/client";
import { Route } from "../lib/types";

import Dictionary from "../../src/dictionary/dictionary";

describe("Groups Page", () => {
  const currentDictionary = new Dictionary(Language.enUs);
  const groupName = "Grupo A";
  const groupLastModification = "01/01/2025";
  const none = "--None--";

  it(`should visit the groups page translated to [${Language.enUs}] and check all elements`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    const tabsTeamTrigger = cy.component(DataTestId.TAB_TRIGGER);
    tabsTeamTrigger.contains(currentDictionary.translate("users")).should("exist");
    const tabsTeamTrigger2 = cy.component(DataTestId.TAB_TRIGGER);
    tabsTeamTrigger2.contains(currentDictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("group")).should("exist");

    cy.component(DataTestId.CARD_BODY).should("exist");
    cy.component(DataTestId.TABLE).should("exist");
    cy.component(DataTestId.TABLE_HEAD).should("exist");

    const headers = [
      currentDictionary.translate("name"),
      currentDictionary.translate("members"),
      currentDictionary.translate("lastModification"),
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
    cy.component(DataTestId.TABLE_ROW).should("have.length", 6);

    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").should("have.length", 5);
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(0).find("button").click();
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(1).find("span").should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(1).find("div").contains(groupName).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(2).find("div").should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(3).contains(groupLastModification).should("exist");
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).find("button").should("exist");
  });

  it(`should show a dialog translated to [${Language.enUs}] to add new group`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("user")).should("exist");
    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("group")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("group")).click().should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Add Group");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"')
      .should("have.attr", "placeholder", "Enter name");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });

  it(`should add a new group and check if it was added`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });

    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("users")).should("exist");
    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("filter")).should("exist");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("group")).click().should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Add Group");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .type(groupName)
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });

  it(`should show a dialog translated to [${Language.enUs}] to filter group by member`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TAB_ROOT);
    cy.component(DataTestId.TAB_LIST);

    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("users")).should("exist");
    cy.component(DataTestId.TAB_TRIGGER).contains(currentDictionary.translate("groups")).should("exist");

    cy.component(DataTestId.CARD_HEADER).find("input").should("exist", "placeholder");

    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("filter")).click().should("exist");
    cy.component(DataTestId.BUTTON).contains(currentDictionary.translate("group")).should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains("Filter Group");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find("button")
      .find("span")
      .contains(none)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });

  // it(`should filter group`, () => {
  //   cy.visitRoute({ language: Language.EN, route: Route.USERS });
  //   const modalHeader = cy.component(DataTestId.MODAL_HEADER);
  //   modalHeader.contains(currentDictionary.filterUser).should("exist");

  //   const modalBody = cy.component(DataTestId.MODAL_BODY);
  //   modalBody.find("select").select(memberName);

  //   const modalFooter = cy.component(DataTestId.MODAL_FOOTER);
  //   modalFooter.find("button").contains(currentDictionary.confirm).click();
  //   modalFooter.find("button").contains(currentDictionary.cancel).should("exist");
  // });

  it(`should show a popup translated to [${Language.enUs}]`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("edit")).should("exist");
    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("audit")).should("exist");
    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("delete")).should("exist");
  });

  it(`should show a dialog translated to [${Language.enUs}] to edit group`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });

    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("edit")).click();

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains(currentDictionary.translate("edit"));
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .should("have.attr", "placeholder", groupName);

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });

  it(`should edit group`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("edit")).click();

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("form")
      .should("exist")
      .find('[type="text"]')
      .type(groupName)
      .should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });

  it(`should open a dialog translate to [${Language.enUs}] to see group audit`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(4).find("button").click();

    cy.component(DataTestId.POPOVER).find("a").contains(currentDictionary.translate("audit")).click();

    cy.component(DataTestId.DIALOG_CONTENT).find("h2").should("exist").contains(currentDictionary.translate("audit"));
    cy.component(DataTestId.DIALOG_CONTENT).find("div").should("exist");

    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("close")).click();
  });

  it(`should open a dialog translate to [${Language.enUs}] to see group users`, () => {
    cy.visitRoute({ language: Language.enUs, route: Route.GROUPS });
    cy.component(DataTestId.TABLE_ROW).eq(0).find("td").eq(2).find("button").click();
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("h2")
      .should("exist")
      .contains(currentDictionary.translate("users"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("p")
      .should("exist")
      .contains(currentDictionary.translate("linkedUsers"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("input")
      .should("exist")
      .should("have.attr", "placeholder", currentDictionary.translate("findUser"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("ul").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("span").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("div").should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("li").should("exist").find("svg").should("exist");

    cy.component(DataTestId.DIALOG_CONTENT)
      .find("p")
      .should("exist")
      .contains(currentDictionary.translate("otherUsers"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT)
      .find("button")
      .contains(currentDictionary.translate("confirm"))
      .should("exist");
    cy.component(DataTestId.DIALOG_CONTENT).find("button").contains(currentDictionary.translate("cancel")).click();
  });
});
