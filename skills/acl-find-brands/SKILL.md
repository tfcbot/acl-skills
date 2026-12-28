---
name: acl-find-brands
description: Find Shopify prospects by niche and estimated revenue, then check a selected store’s ads for pitch ideas.
disable-model-invocation: true
---

# Find brands for a video ad pitch

## 1. Install

If this skill is installed in this project, continue to Step 2. Otherwise, install this skill from the project root. For an unmerged draft, replace `tfcbot/acl-skills` with the absolute path to the draft checkout.

```sh
npx skills add tfcbot/acl-skills --skill acl-find-brands
```

Choose the current agent if prompted. If blocked, show the command and wait for permission or confirmation of installation.

## 2. Choose the shortest route

For discovery, ask once for missing details. Get the product or niche, optional country, estimated monthly revenue range and currency (or “any”), desired count (default five) and whether actual ads matter. Check that the floor is no higher than the ceiling.

- **Quick path** — Run one focused search and return the shortlist. Skip individual lookups unless the user wants ad evidence.
- **Known store** — Skip discovery. For ads, go straight to the selected domain after checking access and cost. For a product-only concept, hand off the user’s sourced product facts without a lookup.

## 3. Connect the buyer’s account

Undercart covers Shopify stores only. Use the buyer’s authenticated [Undercart MCP](https://undercart.co/docs/mcp). If disconnected, add `https://undercart.co/api/mcp` as a remote HTTP server and have the buyer sign in and authorize via OAuth. Only if OAuth is unavailable and secure custom headers are supported, have the buyer configure `X-API-Key` in the client’s secret settings. Never request, paste or display secrets in chat.

Check the available tools and current plan terms without a test search. Explain how much of the search and store lookup allowances the planned calls will use. A new MCP query or store lookup can cost multiple free credits. Reuse existing results. Before spending money or paid credits, show the rate, available balance if known and maximum total debit, then wait for explicit approval. Stop if the cost is unclear. Never upgrade, top up or run extra queries without approval.

## 4. Search once

Combine the requested filters in one `search_stores` call. Use `products` for what the store sells. Use a valid `category` or `description` when that better captures the niche. Filters intersect. For actual Meta ads, narrow with `enriched: true` and `advertisingOn: "meta"` and explain that fewer stores may qualify.

Convert each supplied monthly USD bound to annual USD by multiplying by 12. Omit absent bounds. Confirm a USD equivalent for other currencies. For example, $10,000/month becomes $120,000/year. For up to five US stores selling running socks with that floor and Meta activity, use these arguments.

```json
{"products":"running socks","country":"US","revenueMin":120000,"enriched":true,"advertisingOn":"meta","limit":5}
```

Apply `revenueMax` the same way. Check the returned estimates against both bounds. A preliminary `revenueBand` alone cannot qualify a store for a numeric filter. An `enriched: false` record has limited public data and lacks researched ad evidence.

Deduplicate brands. Report the actual count, shortfall and any known limiting filters or plan cap. Continue requested checks and drafts with the available matches. Offer one filter to relax and wait for approval before broadening or searching again. Never pad the list.

## 5. Check ads only when requested

Use `get_store_ads` on the selected store. Omitting `platform` returns only a cross-platform presence summary. For Meta creatives, skip the preliminary summary call and use the following arguments with the real domain.

```json
{"domain":"store.example","platform":"meta","limit":6}
```

- Treat this as a first batch (default 6, maximum 24). Keep the platform ad count, `totalCreatives` and number returned separate. Report `lastCheckedAt` for platform presence and `creativesFetchedAt` for the creative sample when available. Neither timestamp dates an individual ad.
- Check `adLibraryUrl`, `linkUrl` and advertiser identity against the official store. Read `firstSeen`, `lastSeen`, `isActive` and `publisherPlatforms` per creative. Summarize the hook, offer and call to action from `headline`, `body` and `ctaText` in your own words.
- Read `format`, `hasImage`, `hasVideo` and available `imageUrl` or `videoUrl` separately. Count actual video links within this batch only. Media links expire in about a day. Cite the public ad library entry. The tool does not classify animation. Describe motion only from permitted visual inspection. Otherwise mark it unknown. Never fetch or reproduce copyrighted music.
- For deeper Meta research, use ScrapeCreators only after checking access, scope and cost under Step 3. Match a candidate numeric Meta Page ID to the store’s official site, linked social profile or corroborating destination link. A name match alone is insufficient. Query company ads by verified `pageId` only. Skip ambiguous pages. Keep any additional pages within the approved allowance.

## 6. Hand off evidence or a fallback

Give the buyer one concise row per brand with name, domain, product, fit, source link and date, estimated annual USD revenue first and monthly equivalent second (annual ÷ 12) when available. Label estimates clearly. Actual sales, budget, results and hiring intent remain unverified. Report confirmed usage and any quota reset message.

Label **Verified store ads** with public links and check dates. If checked without a reliable match, use **No verified store ads** and explain the gap. Mark a skipped check **Not checked**. For other references, separate **Competitor paid** ads from **Viral organic** posts. Cite the advertiser or creator and source, and support any claim of virality with reach data. Never treat these as the store’s ads or infer that the store is not advertising.

If disconnected, capped, unsupported or empty, describe the blocker and offer a product-only draft from a user-supplied page or confirmed facts. If evidence is missing, ask for it. Never invent a match. Keep provider details in the buyer’s research notes. Do not host or redistribute raw vendor records, ad copy or media.
