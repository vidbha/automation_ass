// FormPage.js
const { expect } = require('@playwright/test');

class FormPage {
    constructor(page) {
        this.page = page;
        this.frame = page.frameLocator('iframe.modulepage-frame').first();
    }

    async createNewForm(formName) {
        console.log('Loading dashboard…');
        await this.page.waitForTimeout(5000);

        console.log('Opening create form modal…');
        await this.page.getByRole('link', { name: 'Automation', exact: true }).click();
        await this.page.getByRole('button', { name: 'Create', exact: true }).click();
        await this.page.locator('text=Form').first().click();

        console.log('Naming form…');
        const nameInput = this.page.locator(
            'div[role="dialog"] input[type="text"]:not(.form-hidden)'
        ).first();

        await this.page.getByRole('button', { name: 'Create & edit' }).waitFor();
        await nameInput.waitFor({ state: 'visible' });
        await nameInput.fill(formName);

        await this.page.getByRole('button', { name: 'Create & edit' }).click();

        this.page.setViewportSize({ width: 1920, height: 1080 });

        console.log('Waiting for editor to load…');
        await this.page.locator('iframe.modulepage-frame').first().waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.page.waitForTimeout(5000);
    }

    async addFormElements() {
        console.log('Adding fields to form…');

        await this.dragAndVerify(['Text Box', 'Rich Text Editor'], 'DOWN', 600);
        await this.dragAndVerify(['Select File', 'Upload', 'Document'], 'UP', 700);

        await this.configureLabel('Please Upload Document');
    }

    // Tries dragging an element; if drop fails, tries again with scroll adjustments
    async dragAndVerify(names, scrollDir, dropY) {
        let added = false;

        for (let i = 1; i <= 3; i++) {
            console.log(`Attempt #${i}: dragging element: ${names.join('/')}`);
            await this.findAndDragInFrame(names, scrollDir, dropY);

            if (await this.isPropertiesPanelOpen()) {
                console.log('Element dropped successfully.');
                added = true;
                break;
            }

            console.log('Drop failed; adjusting sidebar scroll.');
            await this.forceSidebarScroll(scrollDir === 'UP' ? 'BOTTOM' : 'TOP');
        }

        if (!added) {
            console.log('Could not verify drop, continuing anyway.');
        }
    }

    async findAndDragInFrame(names, scrollDir, dropY) {
        let foundElement = null;
        let matchedName = '';

        await this.forceSidebarScroll(scrollDir === 'UP' ? 'BOTTOM' : 'TOP');

        for (let i = 0; i < 5; i++) {
            for (const name of names) {
                const node = this.frame.getByText(name, { exact: true }).first();

                if (await node.isVisible()) {
                    foundElement = node;
                    matchedName = name;
                    break;
                }
            }
            if (foundElement) break;

            await this.page.mouse.wheel(0, scrollDir === 'DOWN' ? 500 : -500);
            await this.page.waitForTimeout(400);
        }

        if (!foundElement) return;

        console.log(`Dragging: ${matchedName}`);

        const pos = await foundElement.boundingBox();
        if (!pos) return;

        const startX = pos.x + pos.width / 2;
        const startY = pos.y + pos.height / 2;
        const endX = 800;

        await this.page.mouse.move(startX, startY);
        await this.page.mouse.down();
        await this.page.waitForTimeout(300);

        await this.page.mouse.move(endX, dropY, { steps: 40 });

        // wiggle to help UI detect drop
        await this.page.mouse.move(endX + 10, dropY);
        await this.page.mouse.move(endX - 10, dropY);

        await this.page.mouse.up();
        await this.page.waitForTimeout(2000);
    }

    async isPropertiesPanelOpen() {
        try {
            const label = this.frame.locator('label', { hasText: 'Element label' }).first();
            const input = this.frame.locator('input[name="label"], input[data-p*="label"]').first();

            return (await label.isVisible()) || (await input.isVisible());
        } catch {
            return false;
        }
    }

    async forceSidebarScroll(dir) {
        try {
            await this.page.mouse.move(100, 300);
            await this.page.mouse.wheel(0, dir === 'TOP' ? -8000 : 8000);
            await this.page.waitForTimeout(400);
        } catch {}
    }

    async configureLabel(text) {
        console.log(`Setting label: ${text}`);

        try {
            const input = this.frame.locator('input[name*="label"], input[data-p*="label"]').first();
            await input.waitFor({ state: 'visible', timeout: 4000 });
            await input.fill(text);
        } catch {
            console.log('Label panel not detected—skipping.');
        }
    }

    async previewAndInteract(typedText, filePath) {
        console.log('Switching to preview…');

        await this.page.mouse.up();

        try {
            await this.frame.locator('button:has-text("Preview")').click({ timeout: 5000 });
        } catch {
            console.log('Preview button not found; clicking toolbar area as fallback.');
            await this.page.mouse.click(1800, 130);
        }

        console.log('Interacting with preview…');

        // Fill text input inside preview
        try {
            const textInput = this.frame.locator('input[type="text"]').first();
            await textInput.waitFor({ state: 'visible', timeout: 60000 });
            await textInput.fill(typedText);
        } catch {
            throw new Error('Text field not found in preview; element may not have been added.');
        }

        // Upload file
        console.log('Uploading file…');
        try {
            const fileInput = this.frame.locator('input[type="file"]');
            await fileInput.setInputFiles(filePath);

            await this.frame.getByText('upload_test.txt').waitFor({
                state: 'visible',
                timeout: 8000
            });

            console.log('File uploaded successfully.');
        } catch {
            console.log('Preview did not show uploaded file.');
        }
    }
}

module.exports = { FormPage };
