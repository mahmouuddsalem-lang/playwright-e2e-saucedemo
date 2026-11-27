import { test, expect } from '../fixtures/pages';
import { products } from '../fixtures/test-data';

test.describe('Inventory', () => {
  test('sorting by price low to high orders the products correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorting by price high to low orders the products correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sorting by name Z to A orders the products correctly', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('cart badge counts items as they are added and removed', async ({ loggedIn }) => {
    await expect(loggedIn.cartBadge).toBeHidden();

    await loggedIn.addToCart(products.backpack.id);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.addToCart(products.bikeLight.id);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart(products.backpack.id);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.removeFromCart(products.bikeLight.id);
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart keeps its items after a page reload', async ({ loggedIn, page }) => {
    await loggedIn.addToCart(products.backpack.id);
    await page.reload();
    await expect(loggedIn.cartBadge).toHaveText('1');
  });
});
