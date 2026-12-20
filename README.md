# cypress-veerswap-address-validator

Custom Cypress commands for offline multi-chain cryptocurrency address format and destination-tag/memo validation in Web3 checkout and payout E2E tests. Built and maintained by [VeerSwap](https://veerswap.com/).

## Installation

```bash
npm install -D cypress-veerswap-address-validator
```

Import the commands in `cypress/support/commands.js` (or `commands.ts`):

```js
import 'cypress-veerswap-address-validator';
```

## Usage

```js
describe('Payout form validation', () => {
  it('validates deposit and payout addresses across networks', () => {
    cy.assertValidCryptoAddress('bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4', 'BTC');
    cy.assertValidCryptoAddress('0x742d35Cc6634C0532925a3b844Bc454e4438f44e', 'ETH');
    cy.assertMemoRequired('XRP', true);
    cy.assertMemoRequired('BTC', false);
  });
});
```

## Links

- Website: https://veerswap.com/
- Read-Only OpenAPI 3.1 Catalog: https://veerswap.com/openapi.json
- License: MIT
