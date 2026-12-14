# Agent Business Profile — Spec

## Where the change is

**Agent profile → User Details → edit (pencil icon).** Page: `/agents/:id` (e.g. `/agents/CPC980`).

The pencil opens an inline form. After Save, the values show as read-only rows right below **Business Category**. Cancel discards the draft.

Frontend: `src/components/Agents/AgentBusinessProfile.jsx`, options and storage in `src/data/mockAgentProfile.js`. Storage is currently localStorage per agent id; it must move to the backend.

## Fields and options

All fields are dropdowns.

| Field | Type | Options |
|---|---|---|
| Projects | Multi-select, searchable | Projects master + **Not listed** |
| Monthly marketing spend | Single select | No marketing spend · Under ₹10k · ₹10k – 25k · ₹25k – 50k · ₹50k – 1L · ₹1L – 2L · ₹2L – 5L · ₹5L+ |
| Marketing channels | Multi-select | Property platforms · Google Ads · Meta Ads (Facebook / Instagram) · Organic social media |
| Marketing handled by | Multi-select | Self · In-house team · Agency |
| CRM | Single select | LeadRat (top) · Sell.Do · LeadSquared · Zoho CRM · Kylas · TeleCRM · Freshsales · Excel / Google Sheets · No CRM · Other |

## Projects

### Options list
- Options come from the projects master.
- **Restack suggestions:** we already have the agent's data from Restack. Projects that are **primary** for that agent in Restack are shown first, under a "Suggested" group at the top of the dropdown. Restack's recommendation only suggests; the user still has to select.
- **Not listed** is always the last option. Selecting it opens a free-text box for the project name. These entries have no project id.

### Date on every project
Each selected project is saved with the date it was added.

### Deleting a project: never hard delete
Removing a project (X on the tag, or unticking it) must **not** delete the record on the backend. Keep a log so we can tell when it was added and when it was removed.

Suggested shape:

```json
"projects": [
  {
    "projectId": "PRJ123",
    "name": "Sobha Dream Acres",
    "source": "master",
    "addedAt": "2026-12-14T10:30:00Z",
    "removedAt": null
  },
  {
    "projectId": null,
    "name": "Free text project name",
    "source": "not_listed",
    "addedAt": "2026-12-14T10:30:00Z",
    "removedAt": "2026-12-20T09:00:00Z"
  }
]
```

- `source`: `master`, `restack` or `not_listed`.
- Remove → set `removedAt`; the profile only shows entries where `removedAt` is null.
- Adding the same project again after removal → new entry with a new `addedAt`, so history is kept.

## CRM → Other
- Selecting **Other** opens a text box labelled "CRM name".
- The agent's own CRM name is saved in `crmOther`.
- If another CRM is selected later, clear `crmOther`.
- In the read-only row, show the typed name; if empty, show "Other".

## Payload (agent profile)

```json
{
  "projects": [ /* see above */ ],
  "marketingSpend": "₹25k – 50k",
  "marketingChannels": ["Google Ads", "Organic social media"],
  "marketingHandlers": ["Self", "Agency"],
  "crm": "Other",
  "crmOther": "My CRM"
}
```
