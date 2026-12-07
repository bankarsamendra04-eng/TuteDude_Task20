# FreshFold – Laundry Services Web App

## 1. Project Name and Purpose
**TuteDude Task 20 – Laundry Services Web App (FreshFold)**

This project extends the responsive **FreshFold** website from Task 9 into a complete laundry booking web application. Users can browse available laundry services, add or remove items in a live cart, view the dynamically calculated total amount, book an appointment with form validation, and send booking confirmation emails using EmailJS.

## 2. Overview of Implemented Features
- **Responsive Navigation Bar:** Preserves the FreshFold logo on the left, navigation links (`Home`, `Services`, `About Us`, `Contact Us`), `Samendra Bankar` on the right, and a mobile hamburger menu.
- **Hero Section:** Preserves the two-column Task 9 hero layout with the `Book a Service Today` button that smoothly scrolls to the booking section.
- **Service Overview / Achievements:** Full-width section displaying `15+ Laundry Services`, `240+ Happy Customers`, and `2+ Years of Experience`.
- **Booking Services Section:**
  - **Left Area:** Displays all 6 services (`Dry Cleaning – ₹200`, `Wash & Fold – ₹100`, `Ironing – ₹30`, `Stain Removal – ₹50`, `Leather & Suede Cleaning – ₹999`, `Wedding Dress Cleaning – ₹2800`) with icons, `Add Item`, and `Remove Now` buttons.
  - **Right Area (Cart & Booking Form):** Shows an empty-cart message initially (`₹0` total), updates dynamically when services are added or removed, and validates Full Name, Email Address, and Phone Number before booking.
- **EmailJS Confirmation:** Integrates EmailJS to send booking details (customer info, selected services, individual prices, and total amount) and displays `"Thank you For Booking the Service We will get back to you soon!"` on success, or a clear error message if unconfigured or failed.
- **Quality Description Section:** Highlights `Premium Services`, `Quick Support`, `Timely Delivery`, and `Affordable Prices`.
- **Newsletter Subscription Section:** Validates Full Name and Email input and provides clear frontend demo feedback.
- **Footer Section:** Includes FreshFold branding, About Us summary, Important Links (with modal dialogs for FAQs, Terms of Service, and Privacy Policy), Contact Us details, and social media links.

## 3. Project Folder Structure
```text
Task 20/
├── index.html
├── style.css
├── README.md
├── js/
│   ├── email-config.js
│   └── script.js
└── assets/
    └── images/
        └── laundry-service.jpg
```

## 4. Technologies Used
- **HTML5** (Semantic structure, forms, and accessible dialog modal)
- **CSS3** (Flexbox, CSS Grid, transitions, transforms, and responsive media queries)
- **JavaScript (ES6)** (DOM manipulation, pure helper functions, `map`/`filter`/`reduce`, form validation, and EmailJS integration)
- **EmailJS Browser SDK** (Client-side email confirmation)

## 5. Instructions to Open and Run the Project
1. Open the `Task 20` folder.
2. Double-click `index.html` to open it in any modern browser, or run a local server (for example, VS Code Live Server or `python -m http.server 8080`).
3. Configure your EmailJS credentials in `js/email-config.js` if you want to test live email delivery.

## 6. EmailJS Configuration Instructions
Open `js/email-config.js` and replace the three placeholder strings with your actual EmailJS values:
```js
const EMAILJS_CONFIG = {
  SERVICE_ID: "YOUR_EMAILJS_SERVICE_ID",
  TEMPLATE_ID: "YOUR_EMAILJS_TEMPLATE_ID",
  PUBLIC_KEY: "YOUR_EMAILJS_PUBLIC_KEY"
};
```
In your EmailJS template, you can use these template variables:
- `{{customer_name}}`
- `{{customer_email}}`
- `{{customer_phone}}`
- `{{services_list}}`
- `{{total_amount}}`

## 7. How to Obtain EmailJS Service ID
1. Log in to [EmailJS Dashboard](https://dashboard.emailjs.com/).
2. Go to **Email Services** in the left sidebar and click **Add New Service**.
3. Connect your email provider (such as Gmail) and create the service.
4. Copy the **Service ID** (for example, `service_xxxxxxx`) and paste it into `SERVICE_ID` in `js/email-config.js`.

## 8. How to Obtain EmailJS Template ID
1. In the EmailJS dashboard, go to **Email Templates** and click **Create New Template**.
2. Add the variables `{{customer_name}}`, `{{customer_email}}`, `{{customer_phone}}`, `{{services_list}}`, and `{{total_amount}}` to the email body.
3. Save the template and copy the **Template ID** (for example, `template_xxxxxxx`) into `TEMPLATE_ID` in `js/email-config.js`.

## 9. How to Obtain EmailJS Public Key
1. In the EmailJS dashboard, click **Account** (or your profile icon) in the sidebar.
2. Open the **API Keys** section.
3. Copy your **Public Key** and paste it into `PUBLIC_KEY` in `js/email-config.js`.

## 10. How to Test Booking Functionality
1. Scroll to **Our Services** (or click **Book a Service Today** in the hero section).
2. Click **Add Item** on one or more services (e.g., `Dry Cleaning` and `Wash & Fold`) and verify the **Added Items** table and **Total Amount** update immediately.
3. Click **Remove Now** or **Remove** in the cart and verify the item is removed and the total recalculates.
4. Try clicking **Book Now** with an empty cart or invalid inputs to verify validation messages appear.
5. With valid EmailJS credentials in `js/email-config.js`, fill in Full Name, Email Address, and Phone Number, add a service, and click **Book Now** to verify the email sends and `"Thank you For Booking the Service We will get back to you soon!"` appears.

## 11. How to Test the Newsletter Form
1. Scroll to the **Subscribe to our newsletter.** section.
2. Try submitting with an empty name or invalid email to verify validation errors appear.
3. Enter a valid Full Name and Email and click **Subscribe** to see the confirmation feedback.

## 12. Important Configuration Details
- Never commit or share personal email passwords—EmailJS only uses your Public Key, Service ID, and Template ID.
- If `js/email-config.js` still contains placeholder values (`YOUR_EMAILJS_...`), the app will display a clear configuration error instead of faking a successful email confirmation.
- The newsletter form is a frontend-only demonstration and does not save emails to a backend database.

## Author
**Samendra Bankar**
