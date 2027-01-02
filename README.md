# TokenMeter by Besfort

Real LLM API pricing in USD, CHF and EUR, including the cache costs that headline prices leave out.

Built with Astro 7, Tailwind CSS v4 and Cloudflare Workers Static Assets.

## What it does

- **Pricing in three currencies:** compare LLM API prices in USD, CHF and EUR.
- **Hidden cache meters:** see cache-related charges alongside input and output token prices.
- **Confidence markers:** see how well supported each price is.
- **Dated prices:** every provider file records effective dates, so old data can be found and reviewed.

## Data

The site publishes its chat model prices as JSON at [tokenmeter.besfort.ai/prices.json](https://tokenmeter.besfort.ai/prices.json). The [data page](https://tokenmeter.besfort.ai/data) shows how to read it from an MCP client.

## Local development

Requires Node.js 26 and npm.

```sh
npm ci
npm run dev
```

| Task | Command |
| --- | --- |
| Start the dev server | `npm run dev` |
| Run the tests | `npm test` |
| Build for production | `npm run build` |
| Check provider data | `node scripts/sync-fx-and-check.mjs` |
| Update FX rates | `node scripts/sync-fx-and-check.mjs --write` |
| Watch Foundry meters and provider pages | `npm run watch:models` |
| Fail if the catalog audit is older than 7 days (run by hand) | `node scripts/check-catalog-freshness.mjs` |

## Deploy

Sign in to Cloudflare once, then build and deploy:

```sh
npx wrangler login
npm run build
npx wrangler deploy
```

## Add a model

1. Open the provider's file in `src/data/providers/`. For a new provider, create a file there and register it in `index.ts`.
2. Add the model, following the structure of the existing entries.
3. Enter prices in USD from the provider's official pricing page, including any cache charges.
4. Set `effectiveDate` in `YYYY-MM-DD` format and choose a confidence marker that reflects the evidence.
5. Validate the change:

   ```sh
   node scripts/sync-fx-and-check.mjs
   npm test
   npm run build
   ```

6. Open a pull request with a link to the pricing source.

## Daily FX and model watch

A daily GitHub Actions workflow (06:00 UTC) refreshes USD to CHF/EUR rates from [Frankfurter](https://frankfurter.dev), checks Azure Retail Prices and official pricing pages listed in `src/data/source-links.ts`, flags entries older than 30 days, runs tests and build, and opens a PR with a diff report when changes are detected. It never changes provider prices.

The PR needs an approving review and a passing `check` before it merges. GitHub holds this check because a workflow opened the PR. Somebody with write access starts it with **Approve workflows to run** on the PR page.

The reviewer (a person or a coding agent) first compares the prices in `src/data/providers/`, following the steps under "Before approving" in the report, when the report lists:

- a changed or newly tracked pricing page, or a changed meter
- a source under "Fetch Warnings". It could not be fetched, or its page had too little text to hold a price table. It keeps its old snapshot, so it is not listed as a change.

The watch covers only the pages in `src/data/source-links.ts` and the Foundry meters in `eastus2`. A test checks that every pricing page linked in `src/data/providers/` is on that list. The one exception is the Azure OpenAI pricing page, because the Foundry meters cover the prices that cite it. The watch does not notice a change to:

- a price that cites only another page, such as a model page or an announcement
- a price that a page shows only after a tab or button is selected, such as Mistral batch prices

## Accuracy

Prices change without notice; verify with each provider before purchasing. Provided as-is. Your bill may differ because of taxes, discounts, regional pricing or your bank's exchange rate.

## License

Released under the MIT License. The Inter and JetBrains Mono fonts are under the SIL Open Font License; see [public/fonts/OFL.txt](public/fonts/OFL.txt).

## Trademark disclaimer

TokenMeter by Besfort is an independent project. It is not affiliated with, endorsed by or sponsored by any of the providers listed. All product names, logos and trademarks belong to their respective owners and are used for identification only.
