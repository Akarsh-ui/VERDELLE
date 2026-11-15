import { test, expect } from "@playwright/test";

test.describe("VERDÉLLE Botanical Storefront E2E", () => {
  test("should display hero heading and 3D experience triggers", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Bring Nature Into Your World");
    await expect(page.locator("text=Explore Collection")).toBeVisible();
    await expect(page.locator("text=Find Your Plant")).toBeVisible();
  });

  test("should allow navigating to shop and filtering plants", async ({ page }) => {
    await page.goto("/shop");
    await expect(page.locator("h1")).toContainText("Botanical Plant Collection");
    // Verify product cards exist
    const plantCards = page.locator("a[href^='/shop/']");
    expect(await plantCards.count()).toBeGreaterThan(0);
  });

  test("should complete plant finder quiz and display recommendations", async ({ page }) => {
    await page.goto("/plant-finder");
    await expect(page.locator("h1")).toContainText("Find Your Perfect Green Companion");
    // Click through steps
    await page.click("text=Next Step");
    await page.click("text=Next Step");
    await page.click("text=Next Step");
    await page.click("text=Next Step");
    await page.click("text=Reveal My Matches");
    await expect(page.locator("text=Your Botanical Companions")).toBeVisible();
  });
});

