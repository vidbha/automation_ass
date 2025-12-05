const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { TaskBotPage } = require('../pages/TaskBotPage');

test('Use Case 1: Create Message Box Task', async ({ page }) => {
    const login = new LoginPage(page);
    const taskBot = new TaskBotPage(page);

    await login.navigate();
    await login.login('vidhibhardwaj6@gmail.com', 'B367@vidhi');

    const botName = `Assignment_Task_${Math.floor(Math.random() * 1000)}`;
    await taskBot.createNewTaskBot(botName);

    await taskBot.addMessageBox('Hi My Name is Vidhi');

    console.log('Use Case 1 completed.');
});
