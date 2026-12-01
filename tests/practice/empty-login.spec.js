import { test, expect } from '@playwright/test';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
    const mainPage = new MainPage(page);
    const loginPopup = new LoginPopupPage(page);

    await mainPage.open();
    await mainPage.openLogin();

    await loginPopup.submit();

    await expect(loginPopup.emailError).toHaveText('Email обязателен');
    await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});