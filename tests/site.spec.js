import { test, expect } from "@playwright/test";

// ==========================================
// PUBLIC WEBSITE ROUTES
// ==========================================

const pages = [
  {
    path: "/",
    title: "findoSoft | Cloud ERP for UAE & GCC Businesses",
  },
  {
    path: "/features",
    title: "ERP Features | Inventory, B2B Billing & B2C POS | findoSoft",
  },
  {
    path: "/pricing",
    title: "Pricing & Plans | B2B and B2C ERP | findoSoft",
  },
  {
    path: "/about",
    title: "About findoSoft | Cloud ERP for UAE & GCC Businesses",
  },
  {
    path: "/contact",
    title: "Contact findoSoft | Sales, Demo & Support Enquiries",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | findoSoft",
  },
  {
    path: "/terms",
    title: "Terms of Service | findoSoft",
  },
];

// ==========================================
// 1. ROUTE TESTS
// ==========================================

test.describe("Public website routes", () => {

  for (const pageData of pages) {

    test(`${pageData.path} loads correctly`, async ({ page }) => {

      await page.goto(pageData.path);

      await expect(
        page.getByRole("heading", { level: 1 })
      ).toBeVisible();

      await expect(page).toHaveTitle(pageData.title);

      await expect(
        page.locator("header")
      ).toBeVisible();

      await expect(
        page.locator("footer")
      ).toBeVisible();

    });

  }

  test("Unknown routes show the 404 page", async ({ page }) => {

    await page.goto("/this-page-does-not-exist");

    await expect(
      page.getByRole("heading", {
        name: "Page Not Found",
      })
    ).toBeVisible();

  });

});

// ==========================================
// 2. NAVBAR TESTS
// ==========================================

test.describe("Navbar functionality", () => {

  test("Navbar contains all public navigation links", async ({ page }) => {

    await page.goto("/");

    const navbar = page.getByRole("navigation", {
      name: "Main navigation",
    });

    for (const name of [
      "Home",
      "Features",
      "Pricing",
      "About",
      "Contact",
    ]) {

      await expect(
        navbar.getByRole("link", { name, exact: true })
      ).toBeVisible();

    }

  });

  test("Navbar Login uses correct ERP URL", async ({ page }) => {

    await page.goto("/");

    await expect(
      page.locator("header").getByRole("link", {
        name: "Login",
      })
    ).toHaveAttribute(
      "href",
      "https://erp.findosoft.com/login"
    );

  });

  test("Navbar Signup uses correct ERP URL", async ({ page }) => {

    await page.goto("/");

    await expect(
      page.locator("header").getByRole("link", {
        name: /Start Free Trial/,
      })
    ).toHaveAttribute(
      "href",
      "https://erp.findosoft.com/signup"
    );

  });

  test("Mobile navigation opens and closes after navigation", async ({ page }) => {

    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await page.goto("/");

    const openButton = page.getByRole("button", {
      name: "Open navigation menu",
    });

    await expect(openButton).toBeVisible();

    await openButton.click();

    const navbar = page.getByRole("navigation", {
      name: "Main navigation",
    });

    await expect(
      navbar.getByRole("link", {
        name: "Features",
      })
    ).toBeVisible();

    await navbar.getByRole("link", {
      name: "Features",
    }).click();

    await expect(page).toHaveURL(/\/features$/);

    await expect(
      page.getByRole("button", {
        name: "Open navigation menu",
      })
    ).toBeVisible();

  });

});

// ==========================================
// 3. ERP REDIRECT TESTS
// ==========================================

test.describe("ERP portal redirects", () => {

  test("Footer Login uses correct destination", async ({ page }) => {

    await page.goto("/");

    await expect(
      page.locator("footer").getByRole("link", {
        name: "Company Login",
      })
    ).toHaveAttribute(
      "href",
      "https://erp.findosoft.com/login"
    );

  });

  test("Footer Signup uses correct destination", async ({ page }) => {

    await page.goto("/");

    await expect(
      page.locator("footer").getByRole("link", {
        name: "Start Free Trial",
      })
    ).toHaveAttribute(
      "href",
      "https://erp.findosoft.com/signup"
    );

  });

  test("Home page CTA destinations are correct", async ({ page }) => {

    await page.goto("/");

    await expect(
      page.locator('a[href="https://erp.findosoft.com/signup"]').first()
    ).toBeVisible();

    await expect(
      page.locator('a[href="https://erp.findosoft.com/login"]').first()
    ).toBeVisible();

  });

  test("Pricing plan CTAs redirect to signup", async ({ page }) => {

    await page.goto("/pricing");

    const signupLinks = page.locator(
      '.pricing-card a[href="https://erp.findosoft.com/signup"]'
    );

    await expect(signupLinks).toHaveCount(2);

  });

});

// ==========================================
// 4. PRICING FAQ TESTS
// ==========================================

test.describe("Pricing FAQ", () => {

  test("FAQ accordion opens and closes", async ({ page }) => {

    await page.goto("/pricing");

    const question = page.getByRole("button", {
      name: /Who is eligible for the free trial/,
    });

    const answer = page.locator("#faq-answer-0");

    await expect(answer).toBeVisible();

    await question.click();

    await expect(answer).toBeHidden();

    await question.click();

    await expect(answer).toBeVisible();

  });

  test("FAQ supports switching between questions", async ({ page }) => {

    await page.goto("/pricing");

    const firstAnswer = page.locator("#faq-answer-0");
    const secondAnswer = page.locator("#faq-answer-1");

    await page.getByRole("button", {
      name: /Can I switch between the B2B and B2C plans/,
    }).click();

    await expect(firstAnswer).toBeHidden();

    await expect(secondAnswer).toBeVisible();

  });

});

// ==========================================
// 5. CONTACT FORM TESTS
// ==========================================

test.describe("Contact form validation", () => {

  test("Empty form displays validation errors", async ({ page }) => {

    await page.goto("/contact");

    await page.getByRole("button", {
      name: /Validate Contact Form/,
    }).click();

    await expect(
      page.locator("#contact-name-error")
    ).toBeVisible();

    await expect(
      page.locator("#contact-email-error")
    ).toBeVisible();

    await expect(
      page.locator("#contact-inquiry-error")
    ).toBeVisible();

    await expect(
      page.locator("#contact-message-error")
    ).toBeVisible();

  });

  test("Invalid email is rejected", async ({ page }) => {

    await page.goto("/contact");

    await page.locator("#contact-name").fill("Test User");

    await page.locator("#contact-email").fill("invalid-email");

    await page.locator("#contact-inquiry").selectOption("sales");

    await page.locator("#contact-message").fill(
      "I would like to know about findoSoft ERP."
    );

    await page.getByRole("button", {
      name: /Validate Contact Form/,
    }).click();

    await expect(
      page.locator("#contact-email-error")
    ).toBeVisible();

  });

  test("Invalid phone number is rejected", async ({ page }) => {

    await page.goto("/contact");

    await page.locator("#contact-name").fill("Test User");

    await page.locator("#contact-email").fill("test@example.com");

    await page.locator("#contact-phone").fill("invalid");

    await page.locator("#contact-inquiry").selectOption("sales");

    await page.locator("#contact-message").fill(
      "I would like to know about findoSoft ERP."
    );

    await page.getByRole("button", {
      name: /Validate Contact Form/,
    }).click();

    await expect(
      page.locator("#contact-phone-error")
    ).toBeVisible();

  });

  test("Valid form shows honest submission-not-configured status", async ({ page }) => {

    await page.goto("/contact");

    await page.locator("#contact-name").fill("Test User");

    await page.locator("#contact-company").fill("Test Company");

    await page.locator("#contact-email").fill("test@example.com");

    await page.locator("#contact-phone").fill("1234567890");

    await page.locator("#contact-inquiry").selectOption("sales");

    await page.locator("#contact-message").fill(
      "I would like to know more about findoSoft ERP features."
    );

    await page.getByRole("button", {
      name: /Validate Contact Form/,
    }).click();

    await expect(
      page.getByRole("status")
    ).toContainText("No message was sent");

  });

});

// ==========================================
// 6. SECTION NAVIGATION TESTS
// ==========================================

test.describe("Section navigation", () => {

  test("Features section navigation works", async ({ page }) => {

    await page.goto("/features");

    await page.locator(".feature-jump-nav").getByRole("link", {
      name: /Masters & Inventory/,
    }).click();

    await expect(page).toHaveURL(/#inventory-batches$/);

    await expect(
      page.locator("#inventory-batches")
    ).toBeVisible();

  });

  test("Footer legal navigation works", async ({ page }) => {

    await page.goto("/");

    await page.locator("footer").getByRole("link", {
      name: "Privacy Policy",
    }).click();

    await expect(page).toHaveURL(/\/privacy$/);

    await expect(
      page.getByRole("heading", {
        name: "Privacy Policy",
      })
    ).toBeVisible();

  });

});

// ==========================================
// 7. SEO TESTS
// ==========================================

test.describe("SEO metadata", () => {

  for (const pageData of pages) {

    test(`${pageData.path} has a title and description`, async ({ page }) => {

      await page.goto(pageData.path);

      const description = page.locator(
        'meta[name="description"]'
      );

      await expect(description).toHaveAttribute(
        "content",
        /.+/
      );

      const canonical = page.locator(
        'link[rel="canonical"]'
      );

      await expect(canonical).toHaveAttribute(
        "href",
        `https://findosoft.com${pageData.path === "/" ? "/" : pageData.path}`
      );

    });

  }

  test("Legal pages are not indexed while awaiting approval", async ({ page }) => {

    for (const path of ["/privacy", "/terms"]) {

      await page.goto(path);

      await expect(
        page.locator('meta[name="robots"]')
      ).toHaveAttribute(
        "content",
        "noindex, follow"
      );

    }

  });

});

// ==========================================
// 8. RESPONSIVE OVERFLOW TESTS
// ==========================================

test.describe("Responsive layout", () => {

  const viewports = [
    { name: "Desktop", width: 1440, height: 900 },
    { name: "Laptop", width: 1024, height: 768 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "Mobile", width: 390, height: 844 },
    { name: "Small Mobile", width: 320, height: 720 },
  ];

  for (const viewport of viewports) {

    for (const pageData of pages) {

      test(
        `${pageData.path} has no page-level horizontal overflow at ${viewport.name}`,
        async ({ page }) => {

          await page.setViewportSize({
            width: viewport.width,
            height: viewport.height,
          });

          await page.goto(pageData.path);

          const dimensions = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            page: document.documentElement.scrollWidth,
          }));

          expect(
            dimensions.page,
            `Horizontal overflow on ${pageData.path} at ${viewport.width}px`
          ).toBeLessThanOrEqual(dimensions.viewport + 1);

        }
      );

    }

  }

});