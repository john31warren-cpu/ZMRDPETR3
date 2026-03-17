# Stock sync cron

The `/api/cron/sync-stock` endpoint syncs C2O stock levels from the CSV feed into the `c2o_sku_stock` table.

## CSV row order

C2O CSV rows for the same product are **not always consecutive**. For example, Pro RTX Softshell Jacket (base 4095) has S–3XL in one block and 4XL/5XL in another. The cron processes **every row** from start to end; it does not assume rows are grouped by product.

## Vercel cron (built-in)

Configured in `vercel.json` to run every hour. Set `CRON_SECRET` in Vercel env vars; Vercel sends it in the `Authorization: Bearer <CRON_SECRET>` header.

## External cron (cron-job.org)

1. Create a cron job at [cron-job.org](https://cron-job.org)
2. URL: `https://your-domain.com/api/cron/sync-stock`
3. Method: GET or POST
4. Add header: `Authorization: Bearer <your-CRON_SECRET>`
5. Schedule: e.g. every hour (`0 * * * *`)

## Manual run

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://your-domain.com/api/cron/sync-stock
```
