import type { Page } from "@playwright/test";
export class LoginPage {
    private page : Page;
     constructor(page : Page){
        this.page = page;
     }

     async login(username: string, password: string) {
        const url = process.env.LOGIN_URL!;
        await this.page.goto(url, {
      timeout: 120_000,
      waitUntil: "networkidle",
    });
        
    if (await this.page.getByRole('heading', { name: 'Analytics Dashboard' }).isVisible().catch(() => false)) {
      return;
    }
    await this.page.getByRole('button', { name: 'Login' }).click();
        await this.page.getByRole('textbox', { name: 'Email' }).click({timeout: 60000});
        await this.page.getByRole('textbox', { name: 'Email' }).fill(username);
        await this.page.getByRole('textbox', { name: 'Password' }).click();
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'Log In' }).click();
     }
}