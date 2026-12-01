import 'dotenv/config';

export const environment = {
    baseUrl: process.env.BASE_URL,
    email: process.env.E2E_USER_EMAIL,
    password: process.env.E2E_USER_PASSWORD
};