import { test as base, expect } from '@playwright/test';
import { login, loadCredentials, applyAuthToLocalStorage } from '../helpers/auth.js';

export const test = base.extend({
    authedPage: async ({ request, page }, use) => {
        const auth = await login(request, loadCredentials());

        await applyAuthToLocalStorage(page, auth);

        await use(page);
    },
});

export { expect };