import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(process.argv[2] ?? import.meta.url)("playwright");
const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3100";
const browser = await chromium.launch();
const errors = [];
const appRequests = new Set();
const demoCases = [
  ["Reservation extraction", "Run extraction", ["check_availability", "2027-08-03", "request_missing_details"]],
  ["Intent classification", "Classify email", ["reservation_extraction", "meeting_extraction", "faq_agent"]],
  ["FAQ chatbot", "Ask FAQ agent", ["synthetic-arrival-guide", "synthetic-dining-guide", '"escalated": true']],
  ["RAG retrieval", "Retrieve and answer", ["synthetic-gdpr-operations", "synthetic-iso-playbook"]],
  ["Structured output", "Validate and structure", ['"status": "valid"', '"due_date": null']],
];

async function exerciseDemo(container, action, snippets) {
  const select = container.getByRole("combobox");
  await select.waitFor();
  assert.equal(await select.locator("option").count(), snippets.length);
  for (const [index, snippet] of snippets.entries()) {
    await select.selectOption(String(index));
    await container.getByRole("button", { name: action }).click();
    const jsonToggle = container.getByText("View JSON output", { exact: true });
    await jsonToggle.waitFor();
    await jsonToggle.click();
    const code = await container.locator("pre code").innerText();
    assert.ok(code.includes(snippet), `Expected ${snippet} in ${action} output`);
    assert.equal(typeof JSON.parse(code), "object");
    await container.getByRole("button", { name: "Reset", exact: true }).click();
    assert.equal(await select.inputValue(), "0");
    assert.equal(await jsonToggle.count(), 0);
  }
  await container.getByText("Technical explanation", { exact: true }).click();
  await container.locator(".pf-technical p").waitFor();
}

function watch(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => appRequests.add(new URL(request.url()).origin));
}

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"] });
  const page = await desktop.newPage();
  watch(page);
  assert.equal((await page.goto(base))?.status(), 200);
  assert.match(await page.title(), /Vusal Novruzov/);
  assert.match(await page.getByRole("heading", { level: 1 }).innerText(), /Building AI Systems That Solve Real Business Problems/);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://novraai.dev");
  assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), "https://novraai.dev/portfolio-card");
  const card = await page.request.get(`${base}/portfolio-card`);
  assert.equal(card.headers()["content-type"], "image/png");
  assert.match(await (await page.request.get(`${base}/sitemap.xml`)).text(), /https:\/\/novraai\.dev\/hotel-reservations/);
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");

  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(":focus").getAttribute("id"), "main-content");
  for (const link of await page.locator(".pf-nav a, .pf-hero .pf-actions a, .pf-footer .pf-brand").all()) {
    const destination = await link.getAttribute("href");
    await link.click();
    assert.equal(new URL(page.url()).hash, destination);
    assert.equal(await page.locator(destination).count(), 1);
  }
  for (const [label, expected] of [["Input", "enters"], ["AI Processing", "candidate"], ["Decision Making", "ask for more"], ["Structured Output", "schema"], ["Business Action", "take action"]]) {
    const button = page.getByRole("button", { name: new RegExp(`^${label} `) });
    await button.click();
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.match(await page.locator("#workflow-explainer").innerText(), new RegExp(expected));
  }

  const work = page.locator("#work");
  assert.equal(await work.locator("article").count(), 14);
  const all = work.getByRole("tab", { name: "All Projects" });
  await all.focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await work.getByRole("tab", { name: "AI Agents" }).getAttribute("aria-selected"), "true");
  for (const [label, count] of [["RAG Systems", 2], ["Automation", 7], ["Generative AI", 5], ["Full-Stack Applications", 1]]) {
    await work.getByRole("tab", { name: label }).click();
    assert.equal(await work.locator("article").count(), count, label);
  }
  await page.keyboard.press("Home");
  assert.equal(await work.locator("article").count(), 14);
  assert.match(await work.locator(".pf-evaluation").innerText(), /95\.2%.*20 of 21/);
  const projectDemos = [
    ["Hotel Room Booking Agent", "Run extraction"],
    ["HeyData — RAG Knowledge Assistant", "Retrieve and answer"],
    ["Meeting Room Reservation Agent", "Process event enquiry"],
    ["Intent Recognition Agent", "Classify email"],
    ["FAQ Agent", "Ask FAQ agent"],
  ];
  for (const [name, action] of projectDemos) {
    const project = work.locator("article").filter({ has: page.getByRole("heading", { name, exact: true }) });
    const toggle = project.locator(".pf-case > summary");
    await toggle.click();
    await project.getByText("Business problem", { exact: true }).waitFor();
    if (action === "Process event enquiry") await exerciseDemo(project, action, ['"attendees": 24', '"start_local": null']);
    else {
      await project.getByRole("button", { name: action }).click();
      await project.getByText("View JSON output", { exact: true }).waitFor();
    }
    await toggle.click();
    await project.locator(".pf-demo").waitFor({ state: "detached" });
  }
  for (const toggle of await work.locator(".pf-case > summary").filter({ hasText: /^Case study$/ }).all()) {
    await toggle.click();
    await toggle.locator("xpath=..").getByText("Solution", { exact: true }).waitFor();
    await toggle.click();
  }

  const dashboardProject = work.locator("article").filter({ has: page.getByRole("heading", { name: "Hotel Enquiry Automation Platform" }) });
  await dashboardProject.getByText("Active development").waitFor();
  await dashboardProject.locator(".pf-case > summary").click();
  const dash = dashboardProject.locator(".pf-dashboard");
  await dash.getByRole("button", { name: "Needs review", exact: true }).click();
  assert.equal(await dash.locator(".pf-dashboard-rows li").count(), 2);
  await dash.getByRole("button", { name: /Sample Guest A/ }).click();
  await dash.getByRole("button", { name: "Approve sample reservation" }).click();
  assert.equal(await dash.locator(".pf-dashboard-rows li").count(), 1);
  await dash.getByRole("button", { name: "Approved", exact: true }).click();
  assert.equal(await dash.locator(".pf-dashboard-rows li").count(), 2);
  await dash.getByRole("button", { name: "Incomplete", exact: true }).click();
  await dash.getByRole("button", { name: /Sample Guest D/ }).click();
  await dash.getByText(/Departure not provided/).waitFor();
  assert.equal(await dash.getByRole("button", { name: "Approve sample reservation" }).count(), 0);
  await dash.getByRole("button", { name: "Reset preview" }).click();
  assert.equal(await dash.locator(".pf-dashboard-rows li").count(), 4);
  await dashboardProject.locator(".pf-case > summary").click();

  const playground = page.locator("#playground");
  for (const [tab, action, snippets] of demoCases) {
    await playground.getByRole("tab", { name: tab }).click();
    await exerciseDemo(playground, action, snippets);
    if (tab === "RAG retrieval") {
      for (const node of await playground.locator(".pf-rag button").all()) {
        await node.click();
        assert.equal(await node.getAttribute("aria-pressed"), "true");
        assert.match(await playground.locator(".pf-rag > p:last-child").innerText(), new RegExp(`^${await node.innerText()}:`));
      }
      await playground.getByRole("button", { name: action }).click();
      await playground.getByRole("blockquote").waitFor();
    }
  }

  const expertise = page.locator("#expertise");
  for (const [tab, skill] of [["AI Engineering", "Ollama"], ["Backend Engineering", "Python"], ["Frontend Engineering", "Vue.js"], ["Databases and Retrieval", "FAISS"], ["Infrastructure and Deployment", "Docker"]]) {
    await expertise.getByRole("tab", { name: tab }).click();
    await expertise.getByText(skill, { exact: true }).waitFor();
  }
  assert.equal((await page.request.get(`${base}/portfolio-tech.svg`)).ok(), true);

  const form = page.locator("#contact form");
  await form.getByRole("button", { name: "Prepare email draft" }).click();
  assert.equal(await form.locator(":invalid").count() > 0, true);
  await form.getByLabel("Name", { exact: true }).fill("Demo Visitor");
  await form.getByLabel("Email", { exact: true }).fill("visitor@example.com");
  await form.getByLabel("Project type").selectOption("Custom AI Agent Development");
  await form.getByLabel(/Estimated budget/).selectOption("$5,000–$15,000");
  await form.getByLabel("Project description").fill("Automate intake & handoffs.");
  await form.getByRole("button", { name: "Prepare email draft" }).click();
  const draft = new URL(await form.getByRole("link", { name: "Open email draft" }).getAttribute("href"));
  assert.equal(draft.pathname, "vusal@novraai.dev");
  assert.match(draft.searchParams.get("subject"), /Custom AI Agent Development/);
  assert.match(draft.searchParams.get("body"), /visitor@example\.com.*\$5,000–\$15,000.*intake & handoffs/s);
  await form.getByText("Preview draft", { exact: true }).click();
  assert.match(await form.locator("pre").innerText(), /Automate intake & handoffs/);
  await form.getByRole("button", { name: "Copy message" }).click();
  await form.getByText("Message copied.", { exact: true }).waitFor();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Automate intake & handoffs/);
  await form.getByLabel("Project description").fill("Different text.");
  assert.equal(await form.getByRole("link", { name: "Open email draft" }).count(), 0);
  for (const [name, href] of [
    ["Book a call", "https://calendly.com/novruzovvusal364/new-meeting"],
    ["LinkedIn", "https://www.linkedin.com/in/vusal-novruzovv/"],
    ["YouTube", "https://www.youtube.com/@VusalNovruzov55"],
    ["vusal@novraai.dev", "mailto:vusal@novraai.dev"],
  ]) {
    assert.equal(await page.getByRole("link", { name, exact: true }).getAttribute("href"), href);
  }
  assert.deepEqual([...appRequests], [new URL(base).origin], "Portfolio must not call external services");

  await page.getByRole("link", { name: "Novra AI for hotels" }).click();
  await page.getByRole("heading", { name: "Turn More Hotel Enquiries Into Booked Revenue" }).waitFor();
  assert.equal(new URL(page.url()).pathname, "/hotel-reservations");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://novraai.dev/hotel-reservations");
  const hotelLinks = await page.locator('a[href^="/"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  for (const link of hotelLinks) {
    const url = new URL(link, base);
    const response = await page.request.get(url.href);
    assert.equal(response.status(), 200, link);
    if (url.hash) assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`), link);
  }
  await desktop.close();
  console.log("Desktop: navigation, filters, case studies, all playground samples, RAG, dashboard, contact, and legacy routes passed.");

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const phone = await mobile.newPage();
  watch(phone);
  await phone.goto(base);
  await phone.evaluate(() => document.fonts.ready);
  const fits = () => phone.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.equal(await fits(), true);
  if (process.env.PORTFOLIO_MOBILE_SCREENSHOT) await phone.screenshot({ path: process.env.PORTFOLIO_MOBILE_SCREENSHOT });
  const menu = phone.getByRole("button", { name: "Open menu" });
  await menu.click();
  await phone.keyboard.press("Escape");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  await menu.click();
  await phone.getByRole("navigation", { name: "Portfolio navigation" }).getByRole("link", { name: "Playground" }).click();
  assert.equal(new URL(phone.url()).hash, "#playground");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  const phoneDemo = phone.locator("#playground .pf-demo");
  await phoneDemo.getByRole("button", { name: "Run extraction" }).click();
  await phoneDemo.locator("[data-state=active]").waitFor();
  await phoneDemo.getByText("View JSON output", { exact: true }).waitFor();
  await phoneDemo.getByText("View JSON output", { exact: true }).click();
  assert.equal(await fits(), true);
  await phoneDemo.getByRole("button", { name: "Reset" }).click();
  await phoneDemo.getByRole("button", { name: "Run extraction" }).click();
  await phoneDemo.getByRole("button", { name: "Reset" }).click();
  await phoneDemo.getByText("Run the demo to see the result.").waitFor();
  assert.equal(await phoneDemo.locator("[data-state=active]").count(), 0);
  await phone.setViewportSize({ width: 320, height: 720 });
  await phone.locator("#playground").getByRole("tab", { name: "RAG retrieval" }).click();
  await phoneDemo.getByRole("button", { name: "Vector Database" }).click();
  assert.equal(await fits(), true);
  assert.deepEqual(errors, []);
  await mobile.close();
  console.log("Mobile: menu, animated processing, reset, RAG, and no horizontal overflow at 390px or 320px passed.");

  const noScripts = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noScripts.newPage();
  await staticPage.goto(base);
  assert.equal(await staticPage.getByRole("button", { name: "Prepare email draft" }).isDisabled(), true);
  assert.equal(await staticPage.getByRole("link", { name: "vusal@novraai.dev", exact: true }).getAttribute("href"), "mailto:vusal@novraai.dev");
  await noScripts.close();
  console.log("No JavaScript: draft submission is disabled and the direct email link remains available.");
} finally {
  await browser.close();
}
