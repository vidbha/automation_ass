# Automation Assignment – UI & API Testing

This project contains Playwright-based automation scripts created for the Automation Anywhere assignment.  
The test suite follows a **Page Object Model (POM)** structure to keep the code organized, reusable, and easy to maintain.

## Tech Stack

- **Framework:** Playwright (Node.js)  
- **Language:** JavaScript  
- **Pattern:** Page Object Model (POM)  
- **Assertions:** Playwright `expect` API  

## Project Structure

```
AutomationAssignment/
├── pages/
│   ├── LoginPage.js          # User login actions
│   ├── FormPage.js           # Form creation, drag-and-drop, iframe handling
│   └── TaskBotPage.js        # Task Bot creation and message box setup
├── tests/
│   ├── useCase1.spec.js      # Message Box Task automation
│   ├── useCase2.spec.js      # Form + File Upload automation
│   └── useCase3.spec.js      # Learning Instance creation + API monitoring
├── upload_test.txt           # Sample file used for uploads
├── package.json              # Project dependencies
├── playwright.config.js      # Playwright configuration
└── README.md                 # Project documentation
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
npx playwright install
```

### 2. Run All Tests

```bash
npx playwright test
```

### 3. Run a Specific Test File

```bash
npx playwright test tests/useCase1.spec.js
npx playwright test tests/useCase2.spec.js
npx playwright test tests/useCase3.spec.js
```

## Use Case Overview

### Use Case 1 — Message Box Task (UI)
**Result:** ✔ Passed  

Creates a Task Bot and adds a Message Box action.  
Uses a keyboard-based approach (Tab + type) to interact with fields that don’t behave like normal inputs.

---

### Use Case 2 — Form with File Upload (UI)
**Result:** ✔ Passed (with known limitation)

Automates the creation of a form within an iframe editor, including drag-and-drop actions and file upload.

**Note:**  
The UI accepts the uploaded file, but does not preview it due to a platform-side defect.  
The test handles this gracefully.

---

### Use Case 3 — Learning Instance Creation (API)
**Result:** ✔ Passed (expected Community Edition behavior)

Logs in through the UI and captures backend API calls by listening to network responses.  
Community Edition restricts Learning Instance creation without a Bot Runner, so the API returns an expected 400/404.

---

## Summary

All three use cases run reliably.  
The framework handles:

- Iframes  
- Dynamic UI  
- Drag-and-drop  
- Network interception  
- Community Edition limitations  

This setup is stable and easy to extend for additional test cases.
