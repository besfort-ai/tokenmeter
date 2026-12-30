# TokenMeter by Besfort

Real LLM API pricing in USD, CHF and EUR, including the cache costs that headline prices leave out.

Built with Astro 5, Tailwind CSS v4 and Cloudflare Workers Static Assets.

## What it does

- **Pricing in three currencies:** compare LLM API prices in USD, CHF and EUR.
- **Hidden cache meters:** see cache-related charges alongside input and output token prices.
- **Confidence markers:** see how well supported each price is.
- **Dated prices:** every provider file records effective dates, so old data can be found and reviewed.

**Upcoming:** [Cost per Safe IT Change](https://besfort.ai/range), which looks beyond token prices to the cost of completing an IT change safely.

## Local development

Requires Node.js 22 and npm.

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

## Daily FX sync

A GitHub Actions workflow runs every day at 06:00 UTC and can also be started manually. It:

1. Fetches USD to CHF and USD to EUR reference rates from [Frankfurter](https://frankfurter.dev).
2. Checks provider files and reports effective dates older than 30 days.
3. Runs the tests and the production build.
4. Opens a pull request if the exchange rate files changed.

The workflow updates exchange rates only. Model prices are updated by hand.

If the FX service is unavailable, the existing rates are kept and the script logs a warning. Add `--strict` alongside `--write` to treat this as a failure.

To let the workflow open pull requests, enable **Allow GitHub Actions to create and approve pull requests** in the repository's Actions settings.

## Accuracy

Prices and exchange rates are for information only. Check the provider's official pricing before making purchasing decisions. Your bill may differ because of taxes, discounts, regional pricing or your bank's exchange rate.

## License

Released under the MIT License.

## Trademark disclaimer

TokenMeter by Besfort is an independent project. It is not affiliated with, endorsed by or sponsored by any of the providers listed. All product names, logos and trademarks belong to their respective owners and are used for identification only.
