import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const appDir = dirname(dirname(fileURLToPath(import.meta.url)));
const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/script.js", ["script.js", "text/javascript; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
]);

function dateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

async function openWorkspace(t) {
  const server = createServer(async (request, response) => {
    const asset = files.get(new URL(request.url, "http://localhost").pathname);
    if (!asset) {
      response.writeHead(404).end();
      return;
    }
    try {
      response.writeHead(200, { "Content-Type": asset[1], "Cache-Control": "no-store" });
      response.end(await readFile(join(appDir, asset[0])));
    } catch {
      response.writeHead(500).end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, acceptDownloads: true });
  const page = await context.newPage();
  const url = `http://127.0.0.1:${server.address().port}/`;
  await page.goto(url);
  return page;
}

async function assertFocusedInViewport(page, selector) {
  const state = await page.locator(selector).evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    return { focused: document.activeElement === element, visible: bounds.bottom > 0 && bounds.top < innerHeight, top: bounds.top, bottom: bounds.bottom, scrollY, height: innerHeight };
  });
  assert.equal(state.focused, true);
  assert.equal(state.visible, true, JSON.stringify(state));
}

test("sample inquiry reaches a saved repeat follow-up", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(() => localStorage.setItem("serviceBusinessOS.leads.v1", JSON.stringify({ schema: 1, leads: [] })));
  await page.reload();
  assert.equal(await page.getByRole("heading", { name: "No requests yet." }).isVisible(), true);
  assert.equal(await page.locator("#emptyAddLink").isVisible(), true);
  assert.equal(await page.locator("#emptyResetButton").isHidden(), true);

  const customer = "Taylor Regression";
  await page.locator("#customerName").fill(customer);
  await page.locator("#customerEmail").fill("taylor@example.com");
  await page.locator("#serviceType").selectOption("Deep clean");
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
  const newCard = page.getByRole("article", { name: `${customer}, Deep clean, New inquiry` });
  assert.equal(await newCard.count(), 1);
  await assertFocusedInViewport(page, ".lead-card");
  assert.match(await newCard.textContent(), /No follow-up date set/);
  assert.equal(await page.locator("#undatedSection").isVisible(), true);
  await page.getByRole("button", { name: "No date", exact: true }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
  await page.getByRole("button", { name: "All", exact: true }).click();

  await page.locator("#leadSearch").fill("no matching customer");
  assert.equal(await page.getByRole("heading", { name: "No matching requests." }).isVisible(), true);
  await page.getByRole("button", { name: "Show all requests" }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
  assert.equal(await page.locator("#leadSearch").inputValue(), "");
  await assertFocusedInViewport(page, "#pipelineTitle");
  await page.getByRole("button", { name: "Due", exact: true }).click();
  assert.equal(await page.getByRole("heading", { name: "No follow-ups due." }).isVisible(), true);
  await page.getByRole("button", { name: "Show all requests" }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
  await page.getByRole("button", { name: "Booked", exact: true }).click();
  assert.equal(await page.getByRole("heading", { name: "No booked jobs." }).isVisible(), true);
  await page.getByRole("button", { name: "Show all requests" }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);

  await page.getByRole("button", { name: `Prepare quote for ${customer}` }).click();
  await page.locator("#quoteAmount").fill("185.50");
  await page.locator("#quoteStatus").selectOption("sent");
  await page.locator("#quoteScope").fill("First deep clean of kitchen and two bathrooms.");
  await page.getByRole("button", { name: "Save quote" }).click();
  assert.equal(await page.locator(".lead-card .status-badge").textContent(), "Quote sent");
  await page.getByRole("button", { name: `Mark quote accepted for ${customer}` }).click();
  const quotedCard = page.getByRole("article", { name: `${customer}, Deep clean, Quote accepted` });
  assert.equal(await quotedCard.count(), 1);
  assert.equal(await quotedCard.locator(".status-badge").textContent(), "Quote accepted");
  await assertFocusedInViewport(page, ".lead-card");

  await page.getByRole("button", { name: `Schedule job for ${customer}` }).click();
  await page.locator("#jobDate").fill(dateOffset(7));
  await page.getByRole("button", { name: "Save job" }).click();
  await page.getByRole("button", { name: `Mark job completed for ${customer}` }).click();

  await page.getByRole("button", { name: `Plan repeat follow-up for ${customer}` }).click();
  const repeatDate = dateOffset(0);
  await page.locator("#repeatDate").fill(repeatDate);
  await page.getByRole("button", { name: "Save reminder" }).click();
  await page.reload();

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")));
  assert.equal(saved.leads.length, 1);
  assert.equal(saved.leads[0].status, "closed");
  assert.deepEqual(saved.leads[0].quote, {
    amountCents: 18550,
    scope: "First deep clean of kitchen and two bathrooms.",
    status: "accepted",
  });
  assert.equal(saved.leads[0].job.status, "completed");
  assert.equal(saved.leads[0].job.repeatDate, repeatDate);
  assert.equal(await page.locator("#undatedSection").isHidden(), true);
  await page.getByRole("button", { name: "Due", exact: true }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
  assert.match(await page.locator(".lead-card").textContent(), /Repeat follow-up due/);
});

test("overview surfaces every open request missing a follow-up date", async (t) => {
  const page = await openWorkspace(t);
  await page.getByRole("button", { name: "No date", exact: true }).click();
  assert.equal(await page.getByRole("heading", { name: "No requests missing dates." }).isVisible(), true);
  await page.getByRole("button", { name: "Show all requests" }).click();
  await page.evaluate(() => {
    const key = "serviceBusinessOS.leads.v1";
    const payload = JSON.parse(localStorage.getItem(key));
    payload.leads = Array.from({ length: 4 }, (_, index) => ({
      ...payload.leads[0], id: `missing-date-${index}`, customerName: `Sample Customer ${index + 1}`,
      followUpDate: "", quote: null, job: null,
    }));
    localStorage.setItem(key, JSON.stringify(payload));
  });
  await page.reload();
  assert.equal(await page.locator("#undatedSection").isVisible(), true);
  assert.equal(await page.locator("#undatedList button").count(), 3);
  await page.locator("#undatedList button").first().click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="missing-date-0"]');
  await page.locator("#viewUndatedButton").click();
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.getByRole("button", { name: "No date", exact: true }).getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator(".lead-card").count(), 4);

  await page.getByRole("button", { name: "Edit details for Sample Customer 1" }).click();
  await page.locator("#followUpDate").fill(dateOffset(2));
  await page.getByRole("button", { name: "Save changes" }).click();
  await page.getByRole("button", { name: "No date", exact: true }).click();
  assert.equal(await page.locator(".lead-card").count(), 3);
});

test("deleting a request needs confirmation and updates due work and visits", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(() => localStorage.setItem("dailyFocus", '["Keep original tools data"]'));
  await page.getByRole("button", { name: "Edit details for Morgan Ellis" }).click();
  const remove = page.getByRole("button", { name: "Delete request" });
  assert.equal(await remove.isVisible(), true);

  page.once("dialog", (dialog) => {
    assert.match(dialog.message(), /Morgan Ellis.*including any quote, job, or repeat reminder/);
    dialog.dismiss();
  });
  await remove.focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(".lead-card").count(), 3);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")).leads.length), 3);
  assert.equal(await remove.evaluate((button) => document.activeElement === button), true);

  page.once("dialog", (dialog) => dialog.accept());
  await remove.click();
  assert.equal(await page.getByRole("heading", { name: "Morgan Ellis" }).count(), 0);
  assert.equal(await page.locator("#dueCount").textContent(), "0");
  assert.equal(await page.locator("#dueList").textContent(), "No follow-ups due right now.");
  assert.match(await page.locator("#undoDeleteMessage").textContent(), /Morgan Ellis.*Undo is available/);
  await assertFocusedInViewport(page, "#undoDeleteButton");
  assert.equal(await page.locator("#deleteLeadButton").isHidden(), true);

  await page.getByRole("button", { name: "Undo delete" }).click();
  assert.equal(await page.getByRole("heading", { name: "Morgan Ellis" }).count(), 1);
  assert.equal(await page.locator("#dueCount").textContent(), "1");
  assert.equal(await page.locator("#undoDeleteNotice").isHidden(), true);
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-1"]');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")).leads.length), 3);

  await page.getByRole("button", { name: "Edit details for Priya Shah" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete request" }).click();
  assert.equal(await page.locator("#visitList").textContent(), "No visits booked yet.");
  assert.match(await page.locator("#undoDeleteMessage").textContent(), /Priya Shah.*Undo is available/);
  await page.getByRole("button", { name: "Edit details for Avery Jones" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete request" }).click();
  assert.match(await page.locator("#undoDeleteMessage").textContent(), /Avery Jones.*Undo is available/);
  await page.getByRole("button", { name: "Undo delete" }).click();
  assert.equal(await page.getByRole("heading", { name: "Priya Shah" }).count(), 0);
  await page.reload();
  assert.equal(await page.locator("#undoDeleteNotice").isHidden(), true);
  const saved = await page.evaluate(() => ({
    requests: JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")).leads.map((lead) => lead.customerName),
    originalTools: localStorage.getItem("dailyFocus"),
  }));
  assert.deepEqual(saved.requests, ["Morgan Ellis", "Avery Jones"]);
  assert.equal(saved.originalTools, '["Keep original tools data"]');
});

test("booking a job retires its inquiry follow-up without hiding repeat work", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(() => localStorage.setItem("serviceBusinessOS.leads.v1", JSON.stringify({ schema: 1, leads: [] })));
  await page.reload();

  await page.locator("#customerName").fill("Alex Sample");
  await page.locator("#customerPhone").fill("(555) 010-0199");
  await page.locator("#serviceType").selectOption("Standard clean");
  await page.locator("#followUpDate").fill(dateOffset(0));
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator("#dueCount").textContent(), "1");
  assert.match(await page.locator(".lead-card").textContent(), /Follow up due/);

  await page.getByRole("button", { name: "Prepare quote for Alex Sample" }).click();
  await page.locator("#quoteAmount").fill("160");
  await page.locator("#quoteScope").fill("Standard home cleaning visit.");
  await page.locator("#quoteStatus").selectOption("accepted");
  await page.getByRole("button", { name: "Save quote" }).click();
  assert.equal(await page.locator("#dueCount").textContent(), "0");
  assert.equal(await page.locator("#readyCount").textContent(), "1");
  assert.equal(await page.locator("#dueList").textContent(), "No follow-ups due right now.");
  assert.equal(await page.locator("#readyToBookSection").isVisible(), true);
  assert.match(await page.locator("#readyToBookList").textContent(), /Alex Sample.*Quote accepted; schedule visit/);
  assert.doesNotMatch(await page.locator(".lead-card").textContent(), /Follow up due/);

  await page.getByRole("button", { name: "Schedule job for Alex Sample" }).click();
  await page.locator("#jobDate").fill(dateOffset(7));
  await page.getByRole("button", { name: "Save job" }).click();
  assert.equal(await page.locator("#dueCount").textContent(), "0");
  assert.equal(await page.locator("#dueList").textContent(), "No follow-ups due right now.");
  assert.equal(await page.locator("#readyToBookSection").isHidden(), true);
  assert.equal(await page.locator("#readyCount").textContent(), "0");
  assert.match(await page.locator("#visitList").textContent(), /Alex Sample/);
  assert.doesNotMatch(await page.locator(".lead-card").textContent(), /Follow up due/);
  await page.getByRole("button", { name: "To book" }).click();
  assert.equal(await page.getByRole("heading", { name: "No accepted quotes waiting to book." }).isVisible(), true);
  await page.getByRole("button", { name: "Show all requests" }).click();
  await page.getByRole("button", { name: "Due", exact: true }).click();
  assert.equal(await page.locator(".lead-card").count(), 0);
  await page.getByRole("button", { name: "All", exact: true }).click();

  await page.getByRole("button", { name: "Mark job completed for Alex Sample" }).click();
  await page.getByRole("button", { name: "Plan repeat follow-up for Alex Sample" }).click();
  await page.locator("#repeatDate").fill(dateOffset(0));
  await page.getByRole("button", { name: "Save reminder" }).click();
  assert.equal(await page.locator("#dueCount").textContent(), "1");
  assert.match(await page.locator("#dueList").textContent(), /Repeat follow-up/);
  await page.getByRole("button", { name: "Due", exact: true }).click();
  assert.equal(await page.locator(".lead-card").count(), 1);
});

test("accepted quotes without follow-up dates stay visible until booked", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(() => {
    const key = "serviceBusinessOS.leads.v1";
    const payload = JSON.parse(localStorage.getItem(key));
    payload.leads = Array.from({ length: 4 }, (_, index) => ({
      ...payload.leads[1], id: `ready-${index}`, customerName: `Long Sample Cleaning Customer ${index + 1}`,
      followUpDate: "", quote: { ...payload.leads[1].quote, status: "accepted" }, job: null,
    }));
    localStorage.setItem(key, JSON.stringify(payload));
  });
  await page.reload();
  assert.equal(await page.locator("#dueCount").textContent(), "0");
  assert.equal(await page.locator("#readyCount").textContent(), "4");
  assert.equal(await page.locator("#undatedSection").isHidden(), true);
  assert.equal(await page.locator("#readyToBookList button").count(), 3);
  assert.equal(await page.locator("#viewReadyToBookButton").isVisible(), true);
  await page.locator("#viewReadyToBookButton").click();
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.getByRole("button", { name: "To book" }).getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator(".lead-card").count(), 4);
  assert.doesNotMatch(await page.locator("#leadList").textContent(), /No follow-up date set/);
  await page.locator("#readyToBookList button").first().click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="ready-0"]');
  await page.getByRole("button", { name: "Schedule job for Long Sample Cleaning Customer 1" }).click();
  await page.locator("#jobDate").fill(dateOffset(7));
  await page.getByRole("button", { name: "Save job" }).click();
  assert.equal(await page.locator("#readyToBookList button").count(), 3);
  assert.doesNotMatch(await page.locator("#readyToBookList").textContent(), /Customer 1/);
  assert.match(await page.locator("#visitList").textContent(), /Customer 1/);
});

test("booked request cards distinguish overdue, today, and future visits", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(([past, today, future]) => {
    const key = "serviceBusinessOS.leads.v1";
    const payload = JSON.parse(localStorage.getItem(key));
    payload.leads = [past, today, future].map((date, index) => ({
      ...payload.leads[2], id: `visit-${index}`, customerName: `Long Sample Visit Customer ${index + 1}`,
      job: { scheduledDate: date, status: "scheduled" },
    }));
    localStorage.setItem(key, JSON.stringify(payload));
  }, [dateOffset(-2), dateOffset(0), dateOffset(2)]);
  await page.reload();
  const pastCard = page.locator('.lead-card[data-lead-id="visit-0"]');
  const todayCard = page.locator('.lead-card[data-lead-id="visit-1"]');
  const futureCard = page.locator('.lead-card[data-lead-id="visit-2"]');
  assert.match(await pastCard.locator(".job-summary").textContent(), /Visit overdue since/);
  assert.match(await todayCard.locator(".job-summary").textContent(), /Visit today/);
  assert.match(await futureCard.locator(".job-summary").textContent(), /Booked for/);
  assert.equal(await pastCard.locator(".job-summary").evaluate((item) => item.classList.contains("due-label")), true);
  assert.equal(await todayCard.locator(".job-summary").evaluate((item) => item.classList.contains("due-label")), true);
  assert.equal(await futureCard.locator(".job-summary").evaluate((item) => item.classList.contains("due-label")), false);
  assert.match(await page.locator("#visitList").textContent(), /Visit overdue since.*Visit today.*Visit/);

  await page.getByRole("button", { name: "Mark job completed for Long Sample Visit Customer 1" }).click();
  assert.match(await pastCard.locator(".job-summary").textContent(), /Completed/);
  assert.equal(await pastCard.locator(".job-summary").evaluate((item) => item.classList.contains("due-label")), false);
  assert.doesNotMatch(await page.locator("#visitList").textContent(), /Customer 1/);
});

test("skip link focuses the workspace and backup messages use one live region", async (t) => {
  const page = await openWorkspace(t);
  await page.keyboard.press("Tab");
  assert.equal(await page.getByRole("link", { name: "Skip to workspace" }).evaluate((link) => document.activeElement === link), true);
  await page.keyboard.press("Enter");
  await assertFocusedInViewport(page, "#workspace");
  await page.keyboard.press("Tab");
  assert.equal(await page.getByRole("link", { name: "+ Add inquiry" }).evaluate((link) => document.activeElement === link), true);

  await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export backup" }).click(),
  ]);
  assert.match(await page.locator("#dataStatus").textContent(), /Backup exported with 3 requests/);
  assert.equal(await page.locator("#dataStatus").getAttribute("role"), "status");
  assert.equal(await page.locator("#liveStatus").textContent(), "");

  await page.locator("#importFile").setInputFiles({
    name: "invalid.json", mimeType: "application/json", buffer: Buffer.from("not json"),
  });
  await page.waitForFunction(() => document.querySelector("#dataStatus").textContent.includes("Could not read"));
  assert.equal(await page.locator("#liveStatus").textContent(), "");
});

test("saving and canceling editors returns focus to a visible request", async (t) => {
  const page = await openWorkspace(t);
  assert.equal(await page.getByRole("form", { name: "Add an inquiry" }).count(), 1);
  await page.locator("#dueList button").first().click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-1"]');

  await page.getByRole("button", { name: "Edit details for Morgan Ellis" }).focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.getByRole("form", { name: "Edit Morgan Ellis" }).count(), 1);
  await assertFocusedInViewport(page, "#customerName");
  await page.locator("#cancelEditButton").click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-1"]');

  await page.getByRole("button", { name: "Prepare quote for Morgan Ellis" }).click();
  assert.equal(await page.getByRole("form", { name: "Prepare quote for Morgan Ellis" }).count(), 1);
  assert.equal(await page.locator("#liveStatus").textContent(), "Preparing quote for Morgan Ellis.");
  await assertFocusedInViewport(page, "#quoteAmount");
  await page.locator("#cancelQuoteButton").click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-1"]');

  await page.getByRole("button", { name: "Reschedule job for Priya Shah" }).click();
  assert.equal(await page.getByRole("form", { name: "Reschedule job for Priya Shah" }).count(), 1);
  assert.equal(await page.locator("#liveStatus").textContent(), "Rescheduling job for Priya Shah.");
  await assertFocusedInViewport(page, "#jobDate");
  await page.locator("#cancelJobButton").click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-3"]');

  await page.getByRole("button", { name: "Mark job completed for Priya Shah" }).click();
  await page.getByRole("button", { name: "Plan repeat follow-up for Priya Shah" }).click();
  assert.equal(await page.getByRole("form", { name: "Repeat follow-up for Priya Shah" }).count(), 1);
  assert.equal(await page.locator("#liveStatus").textContent(), "Planning repeat follow-up for Priya Shah.");
  await assertFocusedInViewport(page, "#repeatDate");
  await page.locator("#cancelRepeatButton").click();
  await assertFocusedInViewport(page, '.lead-card[data-lead-id="demo-3"]');

  await page.getByRole("button", { name: "Quoted", exact: true }).click();
  await page.getByRole("button", { name: "Mark quote declined for Avery Jones" }).click();
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.locator(".lead-card").count(), 0);
});

test("form errors stay beside the field that needs attention", async (t) => {
  const page = await openWorkspace(t);
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator("#customerName").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#formError").evaluate((error) => error.previousElementSibling?.contains(document.activeElement)), true);

  await page.locator("#customerName").fill("Sam Example");
  assert.equal(await page.locator("#formError").isHidden(), true);
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator("#formError").evaluate((error) => error.previousElementSibling?.classList.contains("field-hint")), true);
  assert.equal(await page.locator("#customerEmail").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#customerPhone").getAttribute("aria-invalid"), "true");
  await page.locator("#customerPhone").fill("(555) 010-0188");
  assert.equal(await page.locator("#formError").isHidden(), true);
  assert.equal(await page.locator("#customerEmail").getAttribute("aria-invalid"), null);
  assert.equal(await page.locator("#customerPhone").getAttribute("aria-invalid"), null);

  await page.getByRole("button", { name: "Prepare quote for Morgan Ellis" }).click();
  await page.getByRole("button", { name: "Save quote" }).click();
  assert.equal(await page.locator("#quoteAmount").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#quoteError").evaluate((error) => error.previousElementSibling?.contains(document.activeElement)), true);
  await page.getByRole("button", { name: "Cancel", exact: true }).click();

  await page.getByRole("button", { name: "Reschedule job for Priya Shah" }).click();
  await page.locator("#jobDate").fill("");
  await page.getByRole("button", { name: "Save job" }).click();
  assert.equal(await page.locator("#jobDate").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#jobError").evaluate((error) => error.previousElementSibling?.contains(document.activeElement)), true);
  await page.locator("#cancelJobButton").click();

  await page.getByRole("button", { name: "Mark job completed for Priya Shah" }).click();
  await page.getByRole("button", { name: "Plan repeat follow-up for Priya Shah" }).click();
  await page.getByRole("button", { name: "Save reminder" }).click();
  assert.equal(await page.locator("#repeatDate").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#repeatError").evaluate((error) => error.previousElementSibling?.contains(document.activeElement)), true);
});

test("backup preview rejects invalid files and cancellation keeps current requests", async (t) => {
  const page = await openWorkspace(t);
  assert.equal(await page.locator(".lead-card").count(), 3);

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export backup" }).click(),
  ]);
  const backup = await readFile(await download.path());
  const exported = JSON.parse(backup.toString());
  assert.equal(exported.leads.length, 3);

  await page.locator("#customerName").fill("Jordan Test");
  await page.locator("#customerPhone").fill("(555) 010-0144");
  await page.locator("#serviceType").selectOption("Standard clean");
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator(".lead-card").count(), 4);

  const validFile = { name: "sample-backup.json", mimeType: "application/json", buffer: backup };
  await page.locator("#importFile").setInputFiles(validFile);
  await page.waitForFunction(() => !document.querySelector("#importButton").disabled);
  assert.equal(await page.getByRole("button", { name: "Import backup" }).isEnabled(), true);
  const preview = await page.locator("#dataStatus").textContent();
  assert.match(preview, /sample-backup\.json/);
  assert.match(preview, /Exported /);
  assert.match(preview, /replace 4 current requests/);

  const { exportedAt, ...olderBackup } = exported;
  assert.equal(typeof exportedAt, "string");
  await page.locator("#importFile").setInputFiles({
    name: "older-backup.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(olderBackup)),
  });
  await page.waitForFunction(() => !document.querySelector("#importButton").disabled);
  assert.match(await page.locator("#dataStatus").textContent(), /older-backup\.json\. Export time unavailable/);

  await page.locator("#importFile").setInputFiles({
    name: "broken-backup.json", mimeType: "application/json", buffer: Buffer.from('{"schema":1,"leads":[{}]}'),
  });
  await page.waitForFunction(() => document.querySelector("#dataStatus").textContent.includes("does not match"));
  assert.equal(await page.getByRole("button", { name: "Import backup" }).isDisabled(), true);
  assert.match(await page.locator("#dataStatus").textContent(), /does not match/);
  assert.equal(await page.locator(".lead-card").count(), 4);

  await page.locator("#importFile").setInputFiles(validFile);
  await page.waitForFunction(() => !document.querySelector("#importButton").disabled);
  assert.equal(await page.getByRole("button", { name: "Import backup" }).isEnabled(), true);
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Import backup" }).click();
  assert.match(await page.locator("#dataStatus").textContent(), /Import canceled/);
  assert.equal(await page.locator(".lead-card").count(), 4);

  await page.getByRole("button", { name: "Edit details for Jordan Test" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete request" }).click();
  assert.equal(await page.locator("#undoDeleteNotice").isVisible(), true);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Import backup" }).click();
  assert.equal(await page.locator(".lead-card").count(), 3);
  assert.equal(await page.locator("#undoDeleteNotice").isHidden(), true);
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.locator("#pipelineTitle").evaluate((heading) => heading.getBoundingClientRect().top >= 20 && getComputedStyle(heading).outlineStyle !== "none"), true);
  await page.reload();
  assert.equal(await page.locator(".lead-card").count(), 3);
  assert.equal(await page.getByRole("heading", { name: "Jordan Test" }).count(), 0);
});

test("unreadable saved data is preserved until a scoped reset is confirmed", async (t) => {
  const page = await openWorkspace(t);
  const unreadable = "{broken prototype data";
  await page.evaluate((raw) => {
    localStorage.setItem("serviceBusinessOS.leads.v1", raw);
    localStorage.setItem("dailyFocus", '["Keep the original tools"]');
  }, unreadable);
  await page.reload();

  assert.equal(await page.locator(".lead-card").count(), 0);
  assert.equal(await page.getByRole("button", { name: "Start fresh" }).isVisible(), true);
  assert.match(await page.locator("#dataStatus").textContent(), /Saved data could not be read/);
  assert.equal(await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1")), unreadable);

  await page.locator("#customerName").fill("Unstored Sample");
  await page.locator("#customerPhone").fill("(555) 010-0133");
  await page.locator("#serviceType").selectOption("Standard clean");
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator("#saveWarning").isVisible(), true);
  assert.equal(await page.locator("#retrySaveButton").isHidden(), true);
  assert.equal(await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1")), unreadable);

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Start fresh" }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1")), unreadable);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Start fresh" }).click();
  const saved = await page.evaluate(() => ({
    prototype: JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")),
    originalTools: localStorage.getItem("dailyFocus"),
  }));
  assert.deepEqual(saved.prototype, { schema: 1, leads: [] });
  assert.equal(saved.originalTools, '["Keep the original tools"]');
  assert.equal(await page.getByRole("button", { name: "Start fresh" }).isHidden(), true);
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.locator("#pipelineTitle").evaluate((heading) => heading.getBoundingClientRect().top >= 20 && getComputedStyle(heading).outlineStyle !== "none"), true);
});

test("failed browser saves stay exportable without claiming success", async (t) => {
  const page = await openWorkspace(t);
  const original = await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1"));
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "serviceBusinessOS.leads.v1") throw new DOMException("Storage full", "QuotaExceededError");
      return originalSetItem.call(this, key, value);
    };
  });

  await page.locator("#customerName").fill("Casey Session");
  await page.locator("#customerPhone").fill("(555) 010-0155");
  await page.locator("#serviceType").selectOption("Standard clean");
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.getByRole("heading", { name: "Casey Session" }).count(), 1);
  assert.equal(await page.locator("#saveWarning").isVisible(), true);
  assert.equal(await page.getByRole("alert").count(), 1);
  assert.match(await page.locator("#saveWarning").textContent(), /only in this tab/);
  assert.equal(await page.getByRole("button", { name: "Retry save" }).isVisible(), true);
  assert.equal(await page.locator("#liveStatus").textContent(), "");
  assert.equal(await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1")), original);

  await page.getByRole("button", { name: "Retry save" }).click();
  assert.equal(await page.locator("#saveWarning").isVisible(), true);
  assert.match(await page.locator("#retrySaveStatus").textContent(), /Still not saved/);
  assert.equal(await page.evaluate(() => localStorage.getItem("serviceBusinessOS.leads.v1")), original);

  await page.getByRole("button", { name: "Mark quote accepted for Avery Jones" }).click();
  assert.equal(await page.locator("#saveWarning").isVisible(), true);
  assert.equal(await page.locator("#liveStatus").textContent(), "");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export backup" }).click(),
  ]);
  const exported = JSON.parse((await readFile(await download.path())).toString());
  assert.equal(exported.leads.length, 4);
  assert.equal(exported.leads.find((lead) => lead.customerName === "Casey Session")?.serviceType, "Standard clean");
  assert.equal(exported.leads.find((lead) => lead.customerName === "Avery Jones")?.quote.status, "accepted");

  await page.reload();
  assert.equal(await page.getByRole("heading", { name: "Casey Session" }).count(), 0);
  assert.equal(await page.getByRole("button", { name: "Mark quote accepted for Avery Jones" }).count(), 1);
  assert.equal(await page.locator("#saveWarning").isHidden(), true);
});

test("retry saves session changes after a temporary storage failure", async (t) => {
  const page = await openWorkspace(t);
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    window.blockPrototypeWrites = true;
    Storage.prototype.setItem = function (key, value) {
      if (key === "serviceBusinessOS.leads.v1" && window.blockPrototypeWrites) throw new DOMException("Storage full", "QuotaExceededError");
      return originalSetItem.call(this, key, value);
    };
  });

  await page.locator("#customerName").fill("Recovery Sample");
  await page.locator("#customerPhone").fill("(555) 010-0177");
  await page.locator("#serviceType").selectOption("Deep clean");
  await page.getByRole("button", { name: "Save inquiry" }).click();
  assert.equal(await page.locator("#saveWarning").isVisible(), true);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")).leads.length), 3);

  await page.evaluate(() => { window.blockPrototypeWrites = false; });
  await page.getByRole("button", { name: "Retry save" }).click();
  assert.equal(await page.locator("#saveWarning").isHidden(), true);
  assert.equal(await page.locator("#liveStatus").textContent(), "Changes saved in this browser.");
  await assertFocusedInViewport(page, "#pipelineTitle");
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("serviceBusinessOS.leads.v1")).leads.length), 4);
  await page.reload();
  assert.equal(await page.getByRole("heading", { name: "Recovery Sample" }).count(), 1);
});
