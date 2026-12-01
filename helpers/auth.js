import { environment } from '../configs/environment.js';

export function loadCredentials() {
    const { email, password } = environment;

    if (!email || !password) {
        throw new Error('Не заполнены данные аккаунта в .env');
    }

    return { email, password };
}

export async function login(request, credentials) {
    const response = await request.post('/api/v1/auth/login', {
        data: credentials
    });

    if (!response.ok()) {
        throw new Error(`Login failed: ${response.status()}`);
    }

    return await response.json();
}

export async function applyAuthToLocalStorage(page, auth) {
    await page.goto('/');

    await page.evaluate((auth) => {
        localStorage.setItem('auth_token', auth.token);

        localStorage.setItem('auth_user', JSON.stringify(auth.user));

        localStorage.setItem(
            'auth-storage',
            JSON.stringify({
                state: {
                    user: auth.user,
                    token: auth.token
                },
                version: 0
            })
        );
    }, auth);

    await page.reload();
}