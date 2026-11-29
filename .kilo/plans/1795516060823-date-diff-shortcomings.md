# Website Inconsistencies Analysis & Fix Plan

## Current Issues Identified

### 1. Navigation Tab Parameter Inconsistency (Primary Issue)
- **Holidays page → Main page**: Links use `/?tab=duration` and `/?tab=add-subtract` 
- **Expected**: Direct navigation to `/` (default duration) or `/?tab=add-subtract` without polluting URL when not needed
- **Impact**: User sees `?tab=duration` in URL when returning from holidays page

### 2. Missing `data-tab` Attributes on Index Page
- Index page nav links lack `data-tab` attributes; relies on complex URL parsing in `getButtonTab()`
- Holidays page correctly uses `data-tab` attributes
- **Inconsistency**: Different tab detection logic between pages

### 3. "Count Days" Button Flow Incomplete
- Sets `holiday_target_date` in localStorage and redirects to `/`
- Index page reads it and populates end date, triggers calculation
- **Missing**: Doesn't explicitly activate the "Date Difference" tab (user may be on add-subtract tab)

### 4. Holidays "Tab" on Index Page Is Not a Real Tab
- Index page has 3 nav items: Duration, Add/Subtract, Holidays
- "Holidays" links to `/holidays` (separate page) not an in-page tab
- Holiday content on index page (`#tab-holidays`) is always hidden
- **Confusing**: Looks like a tab but navigates away

### 5. Country Selector State Not Synced via URL
- Country selection saved to localStorage only
- No URL parameter for shareable links with specific country
- Deep linking to holidays for a specific country not possible

### 6. Mobile vs Desktop Nav Inconsistencies
- Index mobile nav: "Duration", "Add / Sub", "Holidays" (3 items)
- Holidays mobile nav: "Duration", "Add / Sub", "Holidays" (3 items) ✓
- But holidays desktop nav had only 2 items before recent fix

### 7. Active Tab State Logic Complexity
- Index page uses `getButtonTab()` with URL parsing + `data-tab` fallback
- Holidays page uses simple `data-tab` attributes
- Popstate/pageshow listeners on index only

---

## Fix Plan

### Task 1: Fix Navigation Links - Remove Unnecessary Tab Parameters
**Files**: `src/pages/holidays.astro`
- Change `/?tab=duration` → `/` (default is duration)
- Keep `/?tab=add-subtract` for explicit add/subtract navigation
- Ensure `data-tab` attributes remain for active state detection

### Task 2: Add `data-tab` Attributes to Index Page Nav
**Files**: `src/pages/index.astro`
- Add `data-tab="duration"` to Date Difference link
- Add `data-tab="add-subtract"` to Add/Subtract link  
- Add `data-tab="holidays"` to Holidays link
- Simplify `getButtonTab()` to prefer `data-tab` attribute

### Task 3: Fix "Count Days" Flow to Activate Duration Tab
**Files**: `src/pages/index.astro`
- After reading `holiday_target_date` and triggering calculation, explicitly switch to 'duration' tab
- Update URL to clean `/` (remove any tab param)

### Task 4: Decide on Holidays "Tab" Behavior on Index Page
**Option A**: Keep as external link (current), rename to "Holidays" with external icon
**Option B**: Make it a real in-page tab showing holiday hub content
**Recommendation**: Option A - keep as external link, add `target="_blank"` or visual indicator it's a separate page

### Task 5: Add Country Code to URL for Shareable Links
**Files**: Both pages
- Add `?country=US` parameter when country changes
- Read on page load, fallback to localStorage, then default
- Update both index and holidays pages

### Task 6: Clean Up Tab Active State Logic
**Files**: `src/pages/index.astro`
- Simplify `switchTab()` and `getButtonTab()`
- Use consistent `data-tab` attribute approach
- Remove URL parsing fallback since all links now have `data-tab`

### Task 7: Verify Mobile Nav Consistency
**Files**: Both pages
- Ensure both have identical 3-tab mobile nav
- Holiday tab on index mobile nav should go to `/holidays`

---

## Validation Steps
1. Navigate from holidays page → "Date Difference" → URL should be `/` (clean)
2. Navigate from holidays page → "Add / Subtract" → URL should be `/?tab=add-subtract`
3. Click "Count Days" on holiday → redirects to `/`, duration tab active, calculation shown
4. Switch country on holidays page → URL updates with `?country=XX`
5. Share URL with `?country=FR` → opens with France selected
6. Browser back/forward works correctly for tab navigation
7. Mobile nav has 3 tabs on both pages

---

## Open Questions
1. **Holidays tab on index**: Keep as external link to `/holidays` or make in-page tab?
2. **Default tab on direct `/` visit**: Currently 'duration' - keep as is?
3. **Country in URL**: Add `?country=` param or keep localStorage only?