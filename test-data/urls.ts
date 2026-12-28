// The pipeline can test another address: BASE_URL=https://test.my-shop.com npm test
export const baseURL = process.env.BASE_URL ?? 'http://localhost:5173';
export const apiURL = process.env.API_URL ?? 'http://localhost:3000/api/';
