import type { APIRequestContext } from '@playwright/test';
import { newCustomer, type Customer } from '../test-data/customer';
import { apiURL } from '../test-data/urls';

export type Session = { token: string; user: { id: string; name: string; email: string } };

export class ShopApi {
  private readonly url = apiURL;

  constructor(private readonly request: APIRequestContext) {}

  async register(customer: Customer = newCustomer()): Promise<Customer> {
    const response = await this.request.post(`${this.url}auth/register`, {
      data: { ...customer, gender: customer.gender.toLowerCase() },
    });
    if (!response.ok()) throw new Error(`Register failed: ${response.status()} ${await response.text()}`);
    return customer;
  }

  async login(customer: Customer): Promise<Session> {
    const { email, password } = customer;
    const response = await this.request.post(`${this.url}auth/login`, { data: { email, password } });
    if (!response.ok()) throw new Error(`Login failed: ${response.status()} ${await response.text()}`);
    return response.json();
  }
}
