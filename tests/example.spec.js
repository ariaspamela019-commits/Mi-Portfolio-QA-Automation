// @ts-check
import { test, expect } from '@playwright/test';
async function iniciarSesion(page, usuario, password) {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', usuario);
  await page.fill('[data-test="password"]', password);
  await page.click('[data-test="login-button"]');
}
async function iniciarSesionTheInternet(page, usuario, password) {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByLabel('Username').fill(usuario);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}
async function verificarMensajeError(page, mensaje) {
  const error = page.locator('[data-test="error"]');

  await expect(error).toBeVisible();
  await expect(error).toHaveText(mensaje);
}

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
test('login correcto', async ({ page }) => {
  await iniciarSesionTheInternet(page, 'tomsmith', 'SuperSecretPassword!');
  await verificarLoginTheInternet(page);
});
test('login incorrecto', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('usuario_incorrecto');
    await page.locator('[data-test="password"]').fill('password_incorrecta');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('login con campos vacios', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('[data-test="username"]')).toHaveValue('');
  await expect(page.locator('[data-test="password"]')).toHaveValue('');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('login con contraseña vacia', async ({ page }) => {
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').fill('standard_user');
await expect(page.locator('[data-test="password"]')).toHaveValue('');
await page.locator('[data-test="login-button"]').click();
await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('agregar producto al carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('eliminar producto del carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

test('verificar nombre del producto en el carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('.shopping_cart_link').click();

  await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');;
});

test('verificar precio del producto en el carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('.shopping_cart_link').click();

await expect(page.locator('.cart_item .inventory_item_price')).toHaveText('$29.99');
});

test('verificar campos del checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('.shopping_cart_link').click();

  await page.locator('[data-test="checkout"]').click();

  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
  await expect(page.locator('[data-test="lastName"]')).toBeVisible();
  await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
});

test('checkout sin completar el nombre', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="lastName"]').fill('Arias');
  await page.locator('[data-test="postalCode"]').fill('04001');

  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
});

test('checkout con datos correctos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Pamela');
  await page.locator('[data-test="lastName"]').fill('Arias');
  await page.locator('[data-test="postalCode"]').fill('04001');

  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(page.locator('.title')).toHaveText('Checkout: Overview');
});

test('finalizar compra correctamente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Pamela');
  await page.locator('[data-test="lastName"]').fill('Arias');
  await page.locator('[data-test="postalCode"]').fill('04001');

  await page.locator('[data-test="continue"]').click();

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

test('ordenar productos por precio de menor a mayor', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
const precios = await page.locator('.inventory_item_price').allTextContents();
const preciosNumericos = precios.map(precio => Number(precio.replace('$', '')));
expect(preciosNumericos).toEqual([...preciosNumericos].sort((a, b) => a - b));
expect(preciosNumericos[0]).toBe(7.99);
});

test('ordenar productos por precio de mayor a menor', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

  const precios = await page.locator('.inventory_item_price').allTextContents();

  const preciosNumericos = precios.map(precio => Number(precio.replace('$', '')));

  expect(preciosNumericos).toEqual(
    [...preciosNumericos].sort((a, b) => b - a)
  );

  expect(preciosNumericos[0]).toBe(49.99);
});
test('login con contraseña incorrecta', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('contraseña_incorrecta');
  await page.locator('[data-test="login-button"]').click();


});

test('ordenar productos alfabeticamente de A a Z', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="product-sort-container"]').selectOption('az');

  const nombres = await page.locator('.inventory_item_name').allTextContents();

  expect(nombres).toEqual([...nombres].sort());
});

test('ordenar productos alfabeticamente de Z a A', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  const nombres = await page.locator('.inventory_item_name').allTextContents();

  expect(nombres).toEqual([...nombres].sort().reverse());
});

test('verificar contador al agregar dos productos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

test('verificar contador al eliminar un producto', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('verificar que el contador desaparece al eliminar el ultimo producto', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.click('[data-test="remove-sauce-labs-backpack"]');

  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  await page.click('.shopping_cart_link');

await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('intentar checkout con carrito vacio', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await page.click('.shopping_cart_link');

  await expect(page.locator('.cart_item')).toHaveCount(0);

  await page.locator('[data-test="checkout"]').click();

  await expect(page).toHaveURL(/checkout-step-one/);
});

test('checkout sin codigo postal', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');

  await page.fill('[data-test="firstName"]', 'Pamela');
  await page.fill('[data-test="lastName"]', 'Arias');

  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toHaveText(
  'Error: Postal Code is required'
);
await expect(page).toHaveURL(/checkout-step-one/);
});

test('checkout sin completar el apellido', async ({ page }) => {
  await iniciarSesion(page, 'standard_user', 'secret_sauce');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');

  await page.fill('[data-test="firstName"]', 'Pamela');
  await page.fill('[data-test="postalCode"]', '04001');

  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Error: Last Name is required');

  await expect(page).toHaveURL(/checkout-step-one/);
});

test('checkout con todos los campos vacios', async ({ page }) => {
  await iniciarSesion(page, 'standard_user', 'secret_sauce');

  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('[data-test="checkout"]');

  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Error: First Name is required');

  await expect(page).toHaveURL(/checkout-step-one/);
});

test('login con usuario bloqueado', async ({ page }) => {
  await iniciarSesion(page, 'locked_out_user', 'secret_sauce');

 await verificarMensajeError(
  page,
  'Epic sadface: Sorry, this user has been locked out.'
);
});

async function verificarLoginCorrecto(page) {
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
}
async function verificarLoginTheInternet(page) {
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  await expect(page.locator('h2')).toHaveText('Secure Area');
}