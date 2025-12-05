// TaskBotPage.js
class TaskBotPage {
    constructor(page) {
        this.page = page;
    }

    async createNewTaskBot(botName) {
        console.log('Preparing dashboard…');
        await this.page.waitForTimeout(5000);

        await this.page.getByRole('link', { name: 'Automation', exact: true }).click();
        await this.page.getByRole('button', { name: 'Create', exact: true }).click();
        await this.page.locator('text=Task Bot').first().click();

        const nameInput = this.page.locator(
            'div[role="dialog"] input[type="text"]:not(.form-hidden)'
        ).first();

        await this.page.getByRole('button', { name: 'Create & edit' }).waitFor();
        await nameInput.waitFor({ state: 'visible' });
        await nameInput.fill(botName);

        await this.page.getByRole('button', { name: 'Create & edit' }).click();
    }

    async addMessageBox(messageText) {
        console.log('Loading TaskBot editor…');

        const searchBar = this.page.getByPlaceholder('Search actions');
        await searchBar.waitFor({ state: 'visible', timeout: 60000 });

        await searchBar.fill('Message Box');

        const messageBoxItem = this.page.getByText(/Message box/i).last();
        await messageBoxItem.waitFor({ state: 'visible', timeout: 30000 });

        // Drop item on canvas
        const canvas = this.page.locator('.taskbot-canvas-list__editor');
        await canvas.click({ force: true });
        await this.page.waitForTimeout(800);

        try {
            await messageBoxItem.dragTo(canvas);
        } catch {
            console.log('Drag failed, retrying with double-click.');
            await messageBoxItem.dblclick({ force: true });
        }

        const label = this.page.getByText('Enter the message to display').last();

        try {
            await label.waitFor({ state: 'visible', timeout: 5000 });
        } catch {
            await messageBoxItem.dblclick({ force: true });
            await label.waitFor({ state: 'visible', timeout: 15000 });
        }

        // Enter message
        await label.click();
        await this.page.waitForTimeout(300);
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.type(messageText);

        await this.page.getByRole('button', { name: 'Save' }).click();

        console.log('Message box added and saved.');
    }
}

module.exports = { TaskBotPage };
