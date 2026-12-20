const validator = require("veerswap-address-validator");

function registerVeerSwapCommands() {
  if (typeof Cypress === "undefined" || !Cypress.Commands) {
    return;
  }

  Cypress.Commands.add("validateCryptoAddress", (address, network) => {
    const fn = validator.validateAddress || validator.default?.validateAddress;
    const isValid = typeof fn === "function" ? Boolean(fn(address, network)) : false;
    return cy.wrap(isValid, { log: false });
  });

  Cypress.Commands.add("assertValidCryptoAddress", (address, network) => {
    return cy.validateCryptoAddress(address, network).should("eq", true);
  });

  Cypress.Commands.add("assertMemoRequired", (network, expected = true) => {
    const fn = validator.requiresMemo || validator.default?.requiresMemo;
    const needsMemo = typeof fn === "function" ? Boolean(fn(network)) : false;
    return cy.wrap(needsMemo, { log: false }).should("eq", expected);
  });
}

if (typeof Cypress !== "undefined" && Cypress.Commands) {
  registerVeerSwapCommands();
}

module.exports = { registerVeerSwapCommands };
