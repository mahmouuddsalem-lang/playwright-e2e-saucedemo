import { test, expect } from '../fixtures/pages';
import { customer, products } from '../fixtures/test-data';

test.describe('Checkout', () => {
  test('customer can buy two items end to end', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(products.backpack.id);
    await loggedIn.addToCart(products.boltTShirt.id);
    await loggedIn.openCart();

    await cartPage.expectLoaded();
    await expect(cartPage.itemNames).toHaveText([products.backpack.name, products.boltTShirt.name]);
    await cartPage.checkout();

    await checkoutPage.fillInformation(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('order summary totals are calculated correctly', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(products.backpack.id);
    await loggedIn.addToCart(products.bikeLight.id);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation(customer.firstName, customer.lastName, customer.postalCode);

    const subtotal = await checkoutPage.amountOf(checkoutPage.subtotal);
    const tax = await checkoutPage.amountOf(checkoutPage.tax);
    const total = await checkoutPage.amountOf(checkoutPage.total);

    expect(subtotal).toBeCloseTo(products.backpack.price + products.bikeLight.price, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const requiredFields = [
    { field: 'First Name', data: ['', customer.lastName, customer.postalCode] },
    { field: 'Last Name', data: [customer.firstName, '', customer.postalCode] },
    { field: 'Postal Code', data: [customer.firstName, customer.lastName, ''] },
  ] as const;

  for (const { field, data } of requiredFields) {
    test(`checkout is blocked when ${field} is empty`, async ({ loggedIn, cartPage, checkoutPage, page }) => {
      await loggedIn.addToCart(products.backpack.id);
      await loggedIn.openCart();
      await cartPage.checkout();

      const [firstName, lastName, postalCode] = data;
      await checkoutPage.fillInformation(firstName, lastName, postalCode);
      await expect(checkoutPage.error).toContainText(`${field} is required`);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  test('removing an item in the cart updates the cart', async ({ loggedIn, cartPage, page }) => {
    await loggedIn.addToCart(products.backpack.id);
    await loggedIn.addToCart(products.bikeLight.id);
    await loggedIn.openCart();

    await page.getByTestId(`remove-${products.backpack.id}`).click();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText([products.bikeLight.name]);
  });
});
