import { test, expect } from "@playwright/test";
import { ManageScoreCard } from "../../pages/admin/manage-scorecard.js";

test.setTimeout(300000);

test.describe("Create Scorecard Flow", () => {

    test("Create Scorecard and Verify Criteria", async ({ page }) => {
        const scorecardPage = new ManageScoreCard(page);

        // The user is already logged in because of globalSetup and storageState
        await page.goto(process.env.BASE_URL!); // Navigate to dashboard (baseURL is used)

        

        // Navigate to Manage Scorecard
        await scorecardPage.navigateToScorecardPage();

        // Create a new scorecard
        const scorecardName = "Emergency Impact Scorecard";
        await scorecardPage.createScorecard(
            scorecardName, 
            "Measures innovation in emergency care", 
            "500"
        );
      //  await expect(page.getByText('Scorecard created successfully')).toBeVisible();
       await page.waitForLoadState('networkidle');
        await expect(page.getByRole('cell', { name: scorecardName })).toBeVisible();
        await page.getByRole('cell', { name: scorecardName }).click(); 
        
        // Add criteria to the scorecard
    
        const criteria = [
            { name: "Relevance to Emergency Care", description: "How relevant the abstract is to emergency care and patient outcomes.", weight: 60 },
            { name: "Innovation & Problem Solving", description: "Assesses creative solutions and practical innovations presented.", weight: 40 }
        ];
        await scorecardPage.addCriteria(criteria);

        // Verify criteria names and descriptions
        for (const c of criteria) {
            await expect(page.getByText(c.name)).toBeVisible();
            await expect(page.getByText(c.description)).toBeVisible();
        }
    });

});
