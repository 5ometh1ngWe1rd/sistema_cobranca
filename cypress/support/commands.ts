Cypress.Commands.add("component", (value) => {
  return cy.get(`[data-test=${value}]`);
});

Cypress.Commands.add("visitRoute", (visitProps) => {
  return cy.visit(`/${visitProps.language}/${visitProps.route}`);
});
