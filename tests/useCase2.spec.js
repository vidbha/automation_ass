const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { FormPage } = require('../pages/FormPage');
const path = require('path');

test.setTimeout(120000);

test('Use Case 2: Form with Upload Flow', async ({ page }) => {
    const login = new LoginPage(page);
    const form = new FormPage(page);

    await login.navigate();
    await login.login('vidhibhardwaj6@gmail.com', 'B367@vidhi');

    const formName = `Assignment_Form_${Math.floor(Math.random() * 1000)}`;
    await form.createNewForm(formName);

    await form.addFormElements();

    const uploadFile = path.join(__dirname, '../upload_test.txt');
    await form.previewAndInteract('Test Data', uploadFile);

    console.log('Use Case 2 completed.');
});
