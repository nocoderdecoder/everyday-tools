# Service Business OS and Everyday Tools

This repository is beginning a long-running product project: **Service Business OS**, a mobile-first workspace for solo home service providers to move an inquiry through a quote, a booked job, and repeat work. The first target is residential cleaning providers. The working product brief is in [PRODUCT.md](PRODUCT.md), the delivery plan is in [ROADMAP.md](ROADMAP.md), and shipped work is logged in [PROGRESS.md](PROGRESS.md).

The new prototype is in [app/](app/). It connects inquiries to priced quotes, customer decisions, scheduled or completed jobs, and reminders to ask about repeat work. Request cards distinguish quotes awaiting a decision from accepted quotes ready to schedule. An owner overview lists due follow-ups, accepted quotes waiting for a visit date, and booked visits, plus open requests missing a follow-up date so they do not disappear from attention. Accepted quotes have their own Ready to schedule count and To book filter; their old inquiry follow-up is retired once the next action becomes scheduling. Booking a job moves the request to booked visits; a repeat reminder can become due after the visit is completed. Each overview item links to its request; Due, To book, and No date filters show the corresponding full lists. Filtered empty views explain what is missing and offer a way back to all requests. A first-visit guide explains the full workflow and remains available afterward as a collapsible reference. Form errors appear beside the field that needs attention; opening an editor or jumping to a request immediately reveals the focused field or card. Each editor form has a customer-specific name for screen-reader navigation, and opening quote, job, or repeat work announces the customer context. After saving or canceling, the affected request returns to view with visible focus. Navigation identifies the selected section, and request cards and actions announce their customer and context. Quotes, jobs, and repeat reminders stay with each request and are included in its JSON backup. If browser storage rejects a save, a visible warning says the changes are only in this tab and points to backup export. Before restoring a backup, the app checks the file and shows its name, export time when available, request counts, and replacement count; replacement still requires confirmation. The [data lifecycle plan](DATA_LIFECYCLE.md), [owner-first access model](ACCESS_MODEL.md), and [pilot decision sheet](PILOT_READINESS.md) record what must work before real customer records are used. The original Everyday Tools website remains at the repository root, with its existing tools and saved browser data unchanged. The product project now receives the daily improvements; the tool collection is preserved for people who already use it.

Keyboard users can skip the navigation and land focus on the workspace. Backup and restore updates use one visible status message for screen-reader announcements. After a confirmed import or Start fresh reset, focus moves to the updated request list.

If browser storage rejects a save after the workspace was read safely, the warning offers Retry save. A successful retry keeps the current session changes after reload; if it still fails, export a backup before leaving. Retry is withheld when stored data is unreadable, so that data is not overwritten accidentally.

An incorrect sample request can be deleted from its Edit details form after confirmation. This also removes its quote, job, and repeat reminder from the current browser workspace. Undo delete restores the most recently deleted request until the tab reloads, another request is deleted, or the workspace is replaced. Existing exported backup files are unchanged.

Booked request cards label visits scheduled for today or earlier, matching the owner overview. An overdue visit stays visible until it is rescheduled or marked completed.

## Open the projects

- Open [app/index.html](app/index.html) to explore the Service Business OS prototype. It is a browser-local demo; use example information rather than real customer records.
- Open [index.html](index.html) for the original Everyday Tools collection. No technical setup is required.

No paid service is required for the local prototype. Hosting, real customer accounts, billing, and external integrations are later decisions that require explicit approval.

## Check the main workflow

Contributors can run headless browser checks for the full sample inquiry-to-repeat workflow and backup safety. The backup checks verify file identity and export-time preview, rejection of invalid files, an older-file fallback, canceled restore preserving current requests, confirmed restore surviving a reload, a scoped reset that preserves original Everyday Tools data, and an exportable session after browser storage fails. Checks use a temporary local server and isolated browser data; they do not open a visible browser window.

```bash
npm ci
npx playwright install chromium
npm run test:workflow
```

## Original Everyday Tools collection

Everyday Tools is a small website that collects simple, practical tools for daily life. The following features remain available as the new product takes shape.

## First version

The starter version includes:

- Tip Splitter: split a bill and tip between people.
- Text Cleaner: tidy messy copied text.
- Daily Focus: save three priorities in the browser, then copy or download them.
- Next Step: get a simple suggestion for what to do right now.
- Reading Time: estimate how long text takes to read.
- Sleep Planner: choose a wake-up time and get bedtime options.
- Date Span: count total days and weekdays between two dates.
- Event Countdown: save an important date and see how long remains.
- Unit Converter: convert common measurements quickly.
- Percentage Helper: work out a tip, tax, discount, or markup quickly.
- Price After Discount: see a final sale price after discount and tax.
- Coupon Stack: check two discounts plus tax before checkout.
- Commute Cost: estimate weekly and monthly fuel costs for a work commute.
- Charge Time: estimate how long a laptop, phone, or tablet battery needs to reach a target level.
- Electricity Cost: estimate monthly energy use and cost for a device or appliance.
- Return Deadline: see the last day to return or exchange a purchase, with an example and Clear action.
- Price Per Use: see the current and expected cost of a purchase each time you use it.
- Luggage Weight Check: see how much room is left in a bag before a trip.
- Warranty Reminder: see when a product warranty ends and when to check repair options.
- Air Filter Reminder: see when a home air filter should be replaced and when to remind yourself.
- Tire Pressure Check: compare current tire pressure with the recommended PSI before a drive.
- Subscription Cost: compare monthly and yearly cost, renewal timing, and a cancel-by date.
- Data Plan Check: stretch phone or hotspot data until the next renewal.
- Emergency Fund Runway: see how many months of essential costs current savings could cover.
- Trip Cost Split: share a group trip total and settle what one person already paid.
- Budget Splitter: turn one total budget into simple daily and weekly spending targets.
- Paycheck Planner: split take-home pay into bills, savings, and daily spending money.
- Hourly Pay Check: translate an annual salary into simple hourly, weekly, and monthly gross-pay estimates.
- Bill Reminder: see when a bill is due and how much to set aside each week, with an example and Clear action.
- Savings Goal: see how much to save each week or month for a target.
- Unit Price Compare: compare two package prices and sizes to find the better deal.
- Fee Calculator: estimate what you keep after seller/platform fees and shipping or materials.
- Borrowing Cost: estimate simple interest and payback total before borrowing.
- Fuel Cost: estimate gas money and gallons needed for a drive.
- Recipe Scaler: scale an ingredient amount for a different number of servings.
- Meal Cost Per Serving: see what a home-cooked meal costs per plate.
- Safe-to-Spend: set aside upcoming bills, then see a simple daily spending guide.
- Coffee Ratio: estimate coffee grounds from water amount and brew strength.
- Caffeine Cutoff: choose a latest coffee or tea time before bed.
- Leftover Planner: turn extra portions into simple meals and a use-by plan.
- Freezer Label: create a copyable frozen-food label with portions and a use-by date.
- Pantry Shelf Life: see when opened pantry food should be used and when to remind yourself.
- Water Planner: estimate a simple daily water target in ounces, cups, and bottles.
- Medication Refill: estimate when a supply will run out and when to request a refill.
- Time Zone Buddy: compare a meeting time with another city.
- Leave Time: work backward from an arrival time to know when to leave and when to start getting ready.
- Countdown Timer: set minutes and stay on track.
- Work Break Planner: plan focus blocks, breaks, and a finish time.
- Parking Meter: see when paid parking expires and when to head back.
- Laundry Planner: estimate when a few washer and dryer loads will be done.
- Trash Day Planner: see the next pickup day and when to set bins out.
- Umbrella Check: decide whether to carry an umbrella, jacket, or rain shell before heading out.
- Paint Calculator: estimate gallons needed for a simple room painting project.
- Pet Food Planner: estimate when pet food will run out and when to buy more.
- Plant Watering Planner: see the next watering day and reminder day for a plant.
- Packing Checklist: keep a simple list for trips, then copy or download it.
- Grocery List: keep a simple shopping list, then copy or download it (saved in your browser).
- Random Picker: pick one option from a list, with an example and clearer empty actions.
- Quick Notes: save a scratchpad, copy it, and download it as a text file.
- Password Ideas: generate a memorable passphrase, copy it, and clear it.
- Habit Tracker: check off a habit for the current week (saved in your browser).
- Meeting Notes Cleaner: clean up notes copied from calls.
- Backup & Restore: download your saved tools as a file and restore them later.

Polish features:

- Theme toggle (System / Dark / Light, saved in your browser).
- Tool search (find tools by name or related words, with a visible match count announced to screen readers, a saved Favorites filter, quick search chips including All tools, Payday, Productivity, Loans, Subscriptions, Digital, Shopping, Deals, Food, Kitchen, Maintenance, Errands, Car, Medication, Weather, Home, Pets, and Plants, “/” or Ctrl/⌘ K to jump to search, and a Clear button).
- Tool jump menu so you can hop to any tool without scrolling the whole page, with the list staying in sync with your current search.
- Related-word search now covers the older saved-list and utility tools too, such as groceries, packing, passwords, and backups.
- Favorite stars on every tool card make frequently used tools easier to find; favorites stay in this browser and are included in Backup & Restore.
- A visible tool-count summary plus a friendly empty state when a search filters everything out.
- Back to Top button on long pages, especially helpful on phones.
- Result rows, buttons, and long checklist items wrap more cleanly on smaller phones so totals are easier to scan.
- Stacked mobile result rows now keep labels and values closer together.
- Countdown Timer now shows the clock time a timer should end.
- Packing and grocery lists now show friendly empty states and disable actions that do not apply yet.
- Tip Splitter and Reading Time now have copy buttons for quick sharing.
- Daily Focus now has copy and `.txt` download actions for sharing the day’s top priorities.
- Reading Time now has example and Clear buttons so it is easier to demo and reset.
- Next Step now has an example button, Clear action, and disabled copy/clear states until a suggestion exists.
- Password Ideas now has a Clear button and disabled copy/clear states until a passphrase exists.
- Text Cleaner now has a Clear action plus disabled copy/clear states when the text box is empty.
- Meeting Notes Cleaner now disables copy/clear actions when there are no notes to reuse.
- Habit Tracker now has a copy action and clearer disabled states when the week is empty.
- Percentage Helper now has example and Clear buttons so tax, tip, and discount math is easier to demo and reset.
- Example buttons in the text-based cleaners so people can try them without hunting for sample content.

## Original tool data and behavior

Open [index.html](index.html) in a browser to use the original collection. No technical setup is required.

Notes:

- Daily Focus saves to your browser only (localStorage), with copy and `.txt` download actions.
- Sleep Planner saves your last wake-up time and fall-asleep setting in your browser only (localStorage).
- Date Span does not save anything. It only calculates from the dates on screen.
- Event Countdown saves one event name and date in your browser only (localStorage).
- Budget Splitter does not save anything. It only calculates from the numbers on screen.
- Paycheck Planner does not save anything. It only calculates from the numbers on screen.
- Hourly Pay Check does not save anything. It only estimates gross hourly, weekly, and monthly pay from the numbers on screen; taxes, benefits, and deductions are not included.
- Bill Reminder does not save anything. It only calculates from the bill amount and due date on screen.
- Savings Goal does not save anything. It only calculates from the target, saved amount, and target date on screen.
- Unit Price Compare does not save anything. It only compares the package prices and sizes on screen.
- Price After Discount does not save anything. It only calculates from the original price, sale percent, and tax rate on screen.
- Coupon Stack does not save anything. It only calculates from the shelf price, two discounts, and tax rate on screen.
- Commute Cost does not save anything. It only estimates fuel from commute distance, work days, MPG, and gas price; parking, tolls, and maintenance are not included.
- Return Deadline does not save anything. It only calculates from the purchase date and return window on screen.
- Price Per Use does not save anything. It only calculates from the price and use counts on screen.
- Luggage Weight Check does not save anything. It only compares the packed weight with the limit you enter; check your airline’s exact allowance before traveling.
- Warranty Reminder does not save anything. It only calculates from the purchase date, warranty length, and reminder buffer on screen.
- Air Filter Reminder does not save anything. It only calculates from the last changed date, replacement interval, and reminder buffer on screen.
- Tire Pressure Check does not save anything. It only compares the current PSI with the recommended PSI on screen.
- Subscription Cost does not save anything. It only calculates from the price, billing cycle, renewal date, and cancel buffer on screen.
- Data Plan Check does not save anything. It only calculates from data left, days left, and usual daily use on screen.
- Emergency Fund Runway does not save anything. It only calculates from savings, monthly essentials, and a target on screen, and is not financial advice.
- Trip Cost Split does not save anything. It only divides the total and compares one person's payment with an equal share.
- Fee Calculator does not save anything. It only estimates from the sale price, fee, and costs on screen.
- Borrowing Cost does not save anything. It only estimates simple interest from amount, APR, and days borrowed, and is not financial advice.
- Time Zone Buddy does not save anything. It uses your browser's time zone rules for the selected date and city.
- Leave Time does not save anything. It only calculates from the arrival time and minutes on screen.
- Work Break Planner does not save anything. It only calculates from the focus blocks, breaks, and start time on screen.
- Parking Meter does not save anything. It only calculates from the start time, paid hours, and reminder buffer on screen.
- Trash Day Planner does not save anything. It only calculates from the pickup day and set-out time on screen.
- Umbrella Check does not save anything. It only combines your forecast numbers into a simple carry-or-skip suggestion.
- Paint Calculator does not save anything. It only estimates from room size, coats, and paint coverage on screen.
- Pet Food Planner does not save anything. It only estimates from pets, cups per day, food on hand, and a reminder buffer.
- Plant Watering Planner does not save anything. It only calculates from the last watered date and watering interval on screen.
- Recipe Scaler does not save anything. It only calculates from the numbers on screen.
- Coffee Ratio does not save anything. It only estimates from the water amount and brew strength on screen.
- Caffeine Cutoff does not save anything. It only estimates from bedtime, last caffeine time, and a simple buffer, and is not medical advice.
- Leftover Planner does not save anything. It only calculates from the portions and use-by days on screen.
- Freezer Label does not save anything. It only calculates from food name, portions, frozen date, and use-within month choice, and is not food safety advice.
- Pantry Shelf Life does not save anything. It only calculates from the opened/bought date, shelf-life days, and reminder buffer on screen, and is not food safety advice.
- Water Planner does not save anything. It only estimates from the numbers on screen and is not medical advice.
- Medication Refill does not save anything. It only estimates from the supply and dose numbers on screen and is not medical advice.
- Packing Checklist saves to your browser only (localStorage), with copy and `.txt` download actions.
- Grocery List saves to your browser only (localStorage), with copy and `.txt` download actions.
- Charge Time does not save anything. It estimates charging from the battery size, charger power, and chosen start/target charge; actual charging can slow near full.
- Electricity Cost does not save anything. It estimates energy use from a device's watts, daily use, and your electricity rate; the built-in example and Clear action make it easy to compare devices. Actual draw and utility pricing can vary.
- Safe-to-Spend does not save anything. It subtracts the bills you enter from available money and divides what remains by the days you choose; it is a simple planning estimate, not financial advice.
- Quick Notes saves to your browser only (localStorage), with copy and `.txt` download actions.
- Habit Tracker saves to your browser only (localStorage).
- Backup & Restore saves nothing new — it just downloads/restores the same localStorage data, including Sleep Planner and Event Countdown settings.
- Theme preference saves to your browser only (localStorage).
- Copy may be blocked in some browsers unless you open the page from a local server.

## Current daily work

Daily work now follows [the Service Business OS roadmap](ROADMAP.md): complete the next useful part of the lead-to-repeat-work workflow, verify it, update the progress log, and push reviewable commits to GitHub. Future work should not add unrelated mini-tools to the original collection.

## Recent highlights

- Sleep Planner now suggests a few bedtime options from one wake-up time.
- Date Span makes trip, deadline, and planning math quick without opening a calendar app.
- A new jump menu makes the growing tool list easier to browse on phones and laptops.
- Text Cleaner and Meeting Notes Cleaner now include built-in example content for faster demos.
- Backup & Restore continues to carry the saved browser-based tools together.
- Percentage Helper makes quick tax, tip, markup, and discount math easier without reaching for a calculator app.
- Budget Splitter makes trip, event, and pay-period planning easier from one number.
- Paycheck Planner makes payday easier by splitting take-home pay into set-aside money and daily spending.
- Hourly Pay Check makes it easier to compare a salary with an hourly schedule before taxes or deductions.
- Bill Reminder makes upcoming payments easier to plan by showing days until due and a weekly set-aside amount.
- Savings Goal turns a target amount and date into weekly and monthly saving targets.
- Unit Price Compare makes grocery, bulk, and sale-shelf math easier to compare.
- Price After Discount makes sale, coupon, and checkout math easier to understand before paying.
- Coupon Stack makes stacked sale and promo-code math easier to check before checkout.
- Coupon Stack now has a Clear action and disables its copy action until a shelf price is available.
- Commute Cost makes it easier to see the fuel-only weekly and monthly cost of getting to work.
- Charge Time makes it easier to estimate when a laptop, phone, or tablet will reach a chosen charge level.
- Electricity Cost makes it easier to estimate what a device or appliance adds to a monthly utility bill.
- Return Deadline makes receipts, refunds, and exchanges easier to track before the window closes.
- Price Per Use makes it easier to compare the value of clothes, gear, and other repeat-use purchases.
- Luggage Weight Check makes it easier to catch an over-limit suitcase before heading to the airport.
- Bill Reminder now includes an example and Clear action for quicker planning and reset.
- Warranty Reminder makes electronics, appliances, and repair windows easier to check before coverage ends.
- Air Filter Reminder makes home maintenance easier by showing the next filter replacement date.
- Tire Pressure Check makes car maintenance easier by showing whether to add air, release air, or leave tires alone.
- Subscription Cost makes recurring plans easier to compare before a trial, app, or membership renews.
- Data Plan Check makes phone, hotspot, and travel data easier to stretch before renewal.
- Emergency Fund Runway turns savings and essential costs into a simple coverage snapshot and target gap.
- Trip Cost Split makes shared travel costs easier to settle when one person paid upfront.
- Fee Calculator helps sellers, freelancers, and side projects estimate take-home money after fees and costs.
- Borrowing Cost helps estimate simple interest before taking on a short-term loan or balance.
- Fuel Cost helps estimate gas money for commutes, errands, and road trips.
- Fuel Cost now has a Clear action and quieter disabled buttons when its fields are empty.
- Recipe Scaler helps adjust cooking and baking amounts when serving counts change.
- Meal Cost Per Serving makes meal prep and grocery budgeting easier by turning a recipe total into a per-plate cost.
- Safe-to-Spend makes it easier to reserve upcoming bills before deciding on a simple daily spending amount.
- The new Payday search shortcut groups paycheck and safe-to-spend planning tools faster.
- Recipe Scaler now includes an example and Clear action, with quieter copy controls until the inputs are ready.
- Coffee Ratio makes drip, pour-over, and French press measurements easier to copy.
- Caffeine Cutoff makes late-day coffee and tea timing easier to plan around bedtime.
- Leftover Planner makes cooked food, takeout, and meal prep easier to turn into a simple use-by plan.
- Freezer Label makes frozen leftovers easier to label, date, and reuse later.
- Pantry Shelf Life makes opened pantry items easier to use before they get forgotten.
- Water Planner turns a simple hydration estimate into ounces, cups, and bottle counts.
- Medication Refill makes refill timing easier to estimate before a supply gets low.
- Time Zone Buddy helps compare meeting times across common cities without opening a calendar.
- Leave Time helps avoid last-minute rushing by working backward from appointments, errands, and commute plans.
- Work Break Planner helps plan focus blocks and breaks before starting a work session.
- Parking Meter helps avoid surprise meter expirations during errands, appointments, and downtown trips.
- Laundry Planner makes it easier to time washer and dryer loads without doing schedule math.
- Trash Day Planner makes weekly pickup reminders easier to check and share.
- Paint Calculator makes room-painting estimates easier before buying gallons.
- Pet Food Planner makes it easier to know when to buy more food for a dog, cat, or other pet.
- Plant Watering Planner makes houseplant reminders easier to check and share.
- Umbrella Check makes weather-prep decisions easier before a commute, walk, or errand.
- Countdown Timer now shows an estimated ending clock time as the timer changes.
- Event Countdown keeps one important deadline, birthday, trip, or launch date easy to check and share.
- Packing Checklist can now copy or download the current list for easier trip prep and sharing.
- Grocery List can now copy or download the current list for easier shopping and sharing.
- Packing Checklist and Grocery List can now copy only unchecked items, which is handy for a quick errand or packing handoff.
- Charge Time now has a Clear action, so switching between devices does not leave an old estimate on screen.
- Quick Notes can now copy or download the current scratchpad text for easier reuse.
- Daily Focus can now copy or download the current priority list for easier reuse.
- Tip Splitter and Reading Time can now copy their results for messages, notes, and quick updates.
- Reading Time is easier to try with a built-in example and a Clear action.
- Next Step is easier to demo and reset with an example, Clear action, and clearer disabled copy/clear buttons.
- Random Picker is easier to demo and reset with a built-in example, clearer disabled buttons, and a Clear action.
- Password Ideas is easier to reset with a Clear action and disabled empty-state buttons.
- Text Cleaner is easier to reset with a Clear action and quieter empty-state buttons.
- Meeting Notes Cleaner now keeps copy and clear buttons quiet until notes are available.
- Unit Converter is easier to try and reset with an example button, Clear action, and quieter empty-state copy button.
- Packing and grocery list actions are clearer when there is nothing to copy, download, or clear.
- Search and long-page navigation are smoother on mobile thanks to a filtered jump menu, a visible tool count, a no-results state, and a Back to Top button.
- Favorite tools can now be saved and filtered without losing normal keyword search.
- Quick search chips make common groups like money, travel, lists, text, time, health, home, and pets easier to browse.
- The Productivity quick search now surfaces focus, timer, and next-action tools quickly.
- The Errands quick search now surfaces parking, return-deadline, leave-time, and list helpers quickly.
- The Loans quick search now surfaces borrowing and debt-cost helpers quickly.
- The Subscriptions quick search now surfaces renewal and recurring-cost helpers quickly.
- The Digital quick search now surfaces data, subscription, password, notes, and backup helpers quickly.
- The Shopping quick search now surfaces return, sale-price, and unit-price helpers quickly.
- The Deals quick search now surfaces coupon, discount, unit-price, and fee helpers quickly.
- The Food quick search now surfaces freezer, pantry, leftover, grocery, recipe, and coffee helpers quickly.
- The Maintenance quick search now surfaces filter, warranty, paint, and home upkeep helpers quickly.
- The Car quick search now surfaces fuel, commute, warranty, and return-deadline helpers quickly.
- The Kitchen quick search now surfaces recipe, coffee, and leftover helpers quickly.
- The Health quick search now surfaces wellness-related helpers like Water Planner.
- The Medication quick search now surfaces refill planning quickly.
- The Weather quick search now surfaces Umbrella Check quickly.
- The Pets quick search now surfaces Pet Food Planner quickly.
- The Plants quick search now surfaces Plant Watering Planner quickly.
- Search now understands related words such as “restaurant,” “pomodoro,” “tax,” “groceries,” and “backup,” and Ctrl/⌘ K opens it from anywhere.

## Project direction

This should become a friendly public collection of tiny tools that are useful, calm, and easy to understand.
