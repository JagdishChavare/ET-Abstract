import { expect, type Page } from "@playwright/test";

export class ManageScoreCard {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigate to Manage Scorecard section
    async navigateToScorecardPage() {
 await this.page.getByText('Manage Scorecard').click();
    }

    // Create a new scorecard
    async createScorecard(name: string, description: string, cutoff: string) {
        
        // Wait for any loading spinner to disappear
await this.page.locator('.spinner-overlay').waitFor({ state: 'detached' }).catch(() => {});

// Click the app-generic-button directly, not its inner button
await this.page.locator('app-generic-button:has-text("Add New Scorecard")').click();

// Wait for the form to appear
await this.page.getByRole('textbox', { name: 'Scorecard Name' }).waitFor();
        
      
        await this.page.getByRole('textbox', { name: 'Scorecard Name' }).waitFor();
        await this.page.getByRole('textbox', { name: 'Scorecard Name' }).fill(name);
        await this.page.getByRole('textbox', { name: 'Scorecard Description' }).fill(description);
        await this.page.getByRole('spinbutton', { name: 'Cut-off Score' }).fill(cutoff);
        await this.page.getByRole('button', { name: 'Submit' }).click();
        await this.page.getByRole('textbox', { name: 'Search Scorecards...' }).fill(name);
        
    }
        
    // Add multiple criteria to the scorecard 
    async addCriteria(criteria: { name: string; description: string; weight: number }[]) {
        for (const c of criteria) {
            await this.page.getByRole('button', { name: 'Add Criteria' }).click();
            await this.page.getByRole('textbox', { name: 'Criteria Name' }).fill(c.name);
            await this.page.getByRole('textbox', { name: 'Criteria Description' }).fill(c.description);
            await this.page.getByRole('spinbutton', { name: 'Weight (%)' }).fill(c.weight.toString());
            await this.page.getByRole('button', { name: 'Save Criteria' }).click();
        }
    }
}
