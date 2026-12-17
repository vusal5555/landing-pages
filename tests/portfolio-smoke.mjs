import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(process.argv[2] ?? import.meta.url)("playwright");
const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3100";
const site = "https://novraai.dev";
const bookingUrl = "https://calendly.com/novruzovvusal364/new-meeting";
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
  assert.equal(await page.title(), "Novra AI | Applied AI Engineering & Consulting");
  await page.getByRole("heading", { level: 1, name: "Your AI Engineering Partner. From Strategy to Production.", exact: true }).waitFor();
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), site);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), site);
  assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), `${site}/portfolio-card`);
  assert.match(await page.locator('meta[property="og:image:alt"]').getAttribute("content"), /Applied AI Engineering & Consulting/);
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  assert.match(description, /AI agencies and B2B SaaS companies.*fractional engineering partnerships/);
  assert.equal(await page.locator('meta[name="twitter:description"]').getAttribute("content"), description);
  const organization = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  assert.equal(organization["@type"], "Organization");
  assert.equal(organization.founder.name, "Vusal Novruzov");
  assert.deepEqual(organization.areaServed, ["United States", "United Kingdom", "Europe"]);
  const card = await page.request.get(`${base}/portfolio-card`);
  assert.equal(card.headers()["content-type"], "image/png");
  const sitemap = await (await page.request.get(`${base}/sitemap.xml`)).text();
  for (const route of ["", "/hotel-reservations", "/product", "/how-it-works", "/pricing", "/contact", "/terms", "/privacy", "/refund-policy"]) {
    assert.ok(sitemap.includes(`<loc>${site}${route}</loc>`), route);
  }
  assert.ok(!sitemap.includes("#pricing"));
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
  assert.deepEqual(await page.locator("main > section").evaluateAll((sections) => sections.map((section) => section.getAttribute("aria-labelledby"))), [
    "hero-title", "audience-title", "services-title", "case-studies-title", "pricing-title", "work-title", "playground-title", "experience-title", "expertise-title", "process-title", "about-title", "contact-title",
  ]);
  if (process.env.PORTFOLIO_DESKTOP_SCREENSHOT) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: process.env.PORTFOLIO_DESKTOP_SCREENSHOT });
  }

  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(":focus").getAttribute("id"), "main-content");
  for (const link of await page.locator('.pf a[href^="#"]:not(.pf-skip)').all()) {
    const destination = await link.getAttribute("href");
    await link.click();
    assert.equal(new URL(page.url()).hash, destination);
    assert.equal(await page.locator(destination).count(), 1);
  }

  const bookingLinks = page.locator(`a[href="${bookingUrl}"]`);
  assert.deepEqual((await bookingLinks.allTextContents()).map((label) => label.trim()), [
    "Book a Call", "Book a Discovery Call", "Book an AI Consultation", "Discuss Your Project", "Become a Partner", "Book a Free Discovery Call",
  ]);
  for (const link of await bookingLinks.all()) {
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.match(await link.getAttribute("rel"), /noopener/);
  }

  assert.equal(await page.locator("#who-we-help article").count(), 2);
  assert.equal(await page.locator("#services article").count(), 6);
  const studies = page.locator("#case-studies article");
  assert.equal(await studies.count(), 3);
  for (const [index, title, result] of [
    [0, "AI-Powered Compliance Knowledge Assistant", /over 60 PDF documents/],
    [1, "Multi-Agent AI Reservation System", /20 correct predictions out of 21 samples \(95\.2%\)/],
    [2, "AI Customer Support & Knowledge Synchronization", /without requiring manual reindexing/],
  ]) {
    const study = studies.nth(index);
    await study.getByRole("heading", { name: title, exact: true }).waitFor();
    assert.equal(await study.locator("details").getAttribute("open"), null);
    await study.locator("summary").focus();
    await page.keyboard.press("Enter");
    await study.getByText(result).waitFor();
    if (index === 1) {
      await study.getByText(/over 500 hotels.*approximately 15,000 emails daily/).waitFor();
      await study.getByText("Broader SaaS platform scale", { exact: true }).waitFor();
      await study.getByText("Special Rate Agent evaluation", { exact: true }).waitFor();
    }
    await page.keyboard.press("Enter");
    await study.getByText(result).waitFor({ state: "hidden" });
  }
  assert.ok(!(await page.locator("#case-studies").textContent()).includes("Hotel Res Bot UG"), "Commercial case studies do not name clients");
  const pricing = page.locator("#pricing");
  assert.equal(await pricing.locator("article").count(), 3);
  for (const price of ["$750–$1,500", "$3,000–$10,000+", "$3,000–$5,000/month"]) await pricing.getByText(price, { exact: true }).waitFor();
  await pricing.locator("article.pf-price-featured").getByRole("heading", { name: "Fractional AI Engineering Partner" }).waitFor();
  await pricing.getByText(/agreed scope, priorities and engineering capacity/).waitFor();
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
  await form.getByLabel("Engagement type").selectOption("Fractional AI Engineering Partner");
  await form.getByLabel(/Estimated budget/).selectOption("$3,000–$5,000");
  await form.getByLabel("Project description").fill("Automate intake & handoffs.");
  await form.getByRole("button", { name: "Prepare email draft" }).click();
  const draft = new URL(await form.getByRole("link", { name: "Open email draft" }).getAttribute("href"));
  assert.equal(draft.pathname, "vusal@novraai.dev");
  assert.equal(draft.searchParams.get("subject"), "Novra AI consulting enquiry: Fractional AI Engineering Partner");
  assert.match(draft.searchParams.get("body"), /visitor@example\.com.*\$3,000–\$5,000.*intake & handoffs/s);
  await form.getByText("Preview draft", { exact: true }).click();
  assert.match(await form.locator("pre").innerText(), /Automate intake & handoffs/);
  await form.getByRole("button", { name: "Copy message" }).click();
  await form.getByText("Message copied.", { exact: true }).waitFor();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /Automate intake & handoffs/);
  await form.getByLabel("Project description").fill("Different text.");
  assert.equal(await form.getByRole("link", { name: "Open email draft" }).count(), 0);
  for (const [name, href] of [
    ["LinkedIn", "https://www.linkedin.com/in/vusal-novruzovv/"],
    ["GitHub", "https://github.com/vusal5555"],
    ["YouTube", "https://www.youtube.com/@VusalNovruzov55"],
    ["vusal@novraai.dev", "mailto:vusal@novraai.dev"],
  ]) {
    assert.equal(await page.getByRole("link", { name, exact: true }).getAttribute("href"), href);
  }
  assert.deepEqual([...appRequests], [new URL(base).origin], "Portfolio must not call external services");

  await page.getByRole("link", { name: "Novra AI for Hotels" }).click();
  await page.getByRole("heading", { name: "Turn More Hotel Enquiries Into Booked Revenue" }).waitFor();
  assert.equal(new URL(page.url()).pathname, "/hotel-reservations");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `${site}/hotel-reservations`);
  const hotelLinks = await page.locator('a[href^="/"]').evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute("href")))]);
  for (const link of hotelLinks) {
    const url = new URL(link, base);
    const response = await page.request.get(url.href);
    assert.equal(response.status(), 200, link);
    if (url.hash) assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`), link);
  }
  for (const route of ["/hotel-reservations", "/product", "/how-it-works", "/pricing", "/contact"]) {
    await page.goto(`${base}${route}`);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `${site}${route}`);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), `${site}${route}`);
    assert.match(await page.locator('meta[property="og:description"]').getAttribute("content"), /hotel|revenue recovery/i);
    assert.ok(!(await page.title()).includes("Applied AI Engineering"));
    if (route === "/contact") assert.equal(await page.getByRole("link", { name: "Open Demo Calendar" }).getAttribute("href"), bookingUrl);
    if (route === "/pricing") assert.match(await page.locator('meta[name="description"]').getAttribute("content"), /\$2,500 USD per month/);
  }
  for (const route of ["/accounting", "/compliance", "/customs", "/immigration", "/mortgage", "/title"]) {
    const response = await page.request.get(`${base}${route}`, { maxRedirects: 0 });
    assert.equal(response.status(), 308);
    assert.equal(response.headers().location, "/product");
  }
  assert.equal((await page.request.get(`${base}/thank-you`)).status(), 200);
  await desktop.close();
  console.log("Desktop: consulting sections, SEO, links, pricing, commercial case studies, all portfolio demos, contact, and legacy hotel routes passed.");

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
  await phone.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Pricing" }).click();
  assert.equal(new URL(phone.url()).hash, "#pricing");
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  assert.equal(await phone.locator("#pricing article").count(), 3);
  await phone.locator("#case-studies summary").first().click();
  assert.equal(await fits(), true);
  await phone.locator("#playground").getByRole("tab", { name: "Reservation extraction" }).scrollIntoViewIfNeeded();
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
  await phone.setViewportSize({ width: 768, height: 1024 });
  assert.equal(await fits(), true);
  assert.equal(await phone.getByRole("navigation").getByRole("link", { name: "Book a Call" }).isVisible(), true);
  assert.deepEqual(errors, []);
  await mobile.close();
  console.log("Mobile/tablet: menu, pricing, commercial disclosures, animated demos, and no horizontal overflow at 320px, 390px, or 768px passed.");

  const noScripts = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noScripts.newPage();
  await staticPage.goto(base);
  assert.equal(await staticPage.getByRole("button", { name: "Prepare email draft" }).isDisabled(), true);
  assert.equal(await staticPage.getByRole("link", { name: "vusal@novraai.dev", exact: true }).getAttribute("href"), "mailto:vusal@novraai.dev");
  assert.equal(await staticPage.getByRole("link", { name: "Book a Discovery Call" }).getAttribute("href"), bookingUrl);
  await staticPage.locator("#case-studies summary").first().click();
  await staticPage.getByText(/over 60 PDF documents/).waitFor();
  await noScripts.close();
  console.log("No JavaScript: commercial details, Calendly, and direct email remain available.");
} finally {
  await browser.close();
}
