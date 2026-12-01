import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { environment } from '../../configs/environment.js';

test('вход через API', async ({ authedPage }) => {
    const mainPage = new MainPage(authedPage);
    const profilePage = new ProfilePage(authedPage);

    await mainPage.openProfile();

    await expect(profilePage.email).toHaveText(environment.email);
});