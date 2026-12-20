declare namespace Cypress {
  interface Chainable {
    validateCryptoAddress(address: string, network: string): Chainable<boolean>;
    assertValidCryptoAddress(address: string, network: string): Chainable<boolean>;
    assertMemoRequired(network: string, expected?: boolean): Chainable<boolean>;
  }
}

export function registerVeerSwapCommands(): void;
