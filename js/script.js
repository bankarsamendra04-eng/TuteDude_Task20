/**
 * FreshFold – Laundry Services Web App
 * Handles service rendering, cart state, booking form validation,
 * EmailJS confirmation, newsletter demo submission, and footer info modals.
 */

// Available laundry services with exact assignment names and prices
const LAUNDRY_SERVICES = [
  {
    id: "dry-cleaning",
    name: "Dry Cleaning",
    price: 200,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a2 2 0 0 1 2 2c0 .7-.4 1.3-1 1.7L12 7.5l9 5.5a1 1 0 0 1-.5 1.85H3.5A1 1 0 0 1 3 13l9-5.5"/></svg>`
  },
  {
    id: "wash-and-fold",
    name: "Wash & Fold",
    price: 100,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><line x1="7" y1="6" x2="7.01" y2="6"/><line x1="11" y1="6" x2="11.01" y2="6"/></svg>`
  },
  {
    id: "ironing",
    name: "Ironing",
    price: 30,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17h18l-2-7H9a6 6 0 0 0-6 6v1z"/><path d="M10 10V7a2 2 0 0 1 2-2h5"/></svg>`
  },
  {
    id: "stain-removal",
    name: "Stain Removal",
    price: 50,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    id: "leather-suede-cleaning",
    name: "Leather & Suede Cleaning",
    price: 999,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`
  },
  {
    id: "wedding-dress-cleaning",
    name: "Wedding Dress Cleaning",
    price: 2800,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3l3 3 3-3"/><path d="M8 6l-1 4-3 11h16l-3-11-1-4H8z"/></svg>`
  }
];

// Footer modal content for informational links
const FOOTER_INFO_CONTENT = {
  faqs: {
    title: "Frequently Asked Questions",
    body: `
      <p><strong>How does pickup and delivery work?</strong><br>Once you book a service, our team contacts you to confirm a convenient pickup slot and returns your fresh garments on time.</p>
      <p><strong>How long does standard laundry take?</strong><br>Most Wash &amp; Fold and Ironing orders are delivered within 24 to 48 hours. Specialty items like Wedding Dresses may take 3 to 5 days.</p>
    `
  },
  terms: {
    title: "Terms of Service",
    body: `
      <p>All garments are inspected before cleaning. Please inform our pickup team about delicate fabrics or pre-existing stains.</p>
      <p>Prices shown are per standard item/order unit and are confirmed before processing.</p>
    `
  },
  privacy: {
    title: "Privacy Policy",
    body: `
      <p>Your name, email address, and phone number are used solely to coordinate your laundry booking and send your booking confirmation.</p>
      <p>We do not sell or share your personal contact information with third parties.</p>
    `
  }
};

// Cart state: array of { id, name, price, quantity }
let cart = [];

// DOM Element References
const servicesListEl = document.getElementById("services-list");
const cartItemsBodyEl = document.getElementById("cart-items-body");
const emptyCartMessageEl = document.getElementById("empty-cart-message");
const cartTotalEl = document.getElementById("cart-total");

const bookingFormEl = document.getElementById("booking-form");
const customerNameInput = document.getElementById("customer-name");
const customerEmailInput = document.getElementById("customer-email");
const customerPhoneInput = document.getElementById("customer-phone");
const bookNowBtn = document.getElementById("book-now-btn");
const bookingFeedbackEl = document.getElementById("booking-feedback");

const newsletterFormEl = document.getElementById("newsletter-form");
const newsletterNameInput = document.getElementById("newsletter-name");
const newsletterEmailInput = document.getElementById("newsletter-email");
const newsletterFeedbackEl = document.getElementById("newsletter-feedback");

const infoModalEl = document.getElementById("info-modal");
const infoModalTitleEl = document.getElementById("info-modal-title");
const infoModalBodyEl = document.getElementById("info-modal-body");
const infoModalCloseBtn = document.getElementById("info-modal-close");

/**
 * Pure helper: calculate total amount of all items in the cart.
 * @param {Array} cartItems
 * @returns {number}
 */
function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

/**
 * Pure helper: validate email format.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

/**
 * Pure helper: validate phone number (allows 10 to 15 digits, optional spaces/dashes/+).
 * @param {string} phone
 * @returns {boolean}
 */
function isValidPhone(phone) {
  const digitsOnly = phone.replace(/[\s\-+()]/g, "");
  return /^\d{10,15}$/.test(digitsOnly);
}

/**
 * Render all available laundry services in the left panel.
 */
function renderServices() {
  servicesListEl.innerHTML = LAUNDRY_SERVICES.map((service) => {
    const itemInCart = cart.find((item) => item.id === service.id);
    const quantityBadge = itemInCart ? ` (${itemInCart.quantity} in cart)` : "";

    return `
      <li class="service-item" data-service-id="${service.id}">
        <div class="service-info">
          <div class="service-icon">${service.icon}</div>
          <div class="service-details">
            <span class="service-name">${service.name}${quantityBadge}</span>
            <span class="service-price">₹${service.price}</span>
          </div>
        </div>
        <div class="service-actions">
          <button
            type="button"
            class="btn-add-item"
            data-action="add"
            data-id="${service.id}"
          >
            Add Item
          </button>
          <button
            type="button"
            class="btn-remove-item"
            data-action="remove"
            data-id="${service.id}"
            ${itemInCart ? "" : "disabled"}
          >
            Remove Now
          </button>
        </div>
      </li>
    `;
  }).join("");
}

/**
 * Add a service to the cart (or increment quantity if already added).
 * @param {string} serviceId
 */
function addItem(serviceId) {
  const service = LAUNDRY_SERVICES.find((item) => item.id === serviceId);
  if (!service) return;

  const existingItem = cart.find((item) => item.id === serviceId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: service.id,
      name: service.name,
      price: service.price,
      quantity: 1
    });
  }

  clearBookingFeedback();
  updateCart();
}

/**
 * Remove a service from the cart completely.
 * @param {string} serviceId
 */
function removeItem(serviceId) {
  cart = cart.filter((item) => item.id !== serviceId);
  clearBookingFeedback();
  updateCart();
}

/**
 * Synchronize the cart table, empty-cart message, total amount, and service buttons.
 */
function updateCart() {
  if (cart.length === 0) {
    cartItemsBodyEl.innerHTML = "";
    emptyCartMessageEl.style.display = "block";
  } else {
    emptyCartMessageEl.style.display = "none";
    cartItemsBodyEl.innerHTML = cart
      .map((item, index) => {
        const lineTotal = item.price * item.quantity;
        const label = item.quantity > 1 ? `${item.name} × ${item.quantity}` : item.name;

        return `
          <tr>
            <td>${index + 1}</td>
            <td>${label}</td>
            <td>₹${lineTotal}</td>
            <td>
              <button
                type="button"
                class="cart-remove-link"
                data-action="remove"
                data-id="${item.id}"
                aria-label="Remove ${item.name} from cart"
              >
                Remove
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  const totalAmount = calculateTotal(cart);
  cartTotalEl.textContent = `₹${totalAmount}`;

  // Re-render services so "Remove Now" button state and cart count stay synchronized
  renderServices();
}

/**
 * Clear inline field validation errors for the booking form.
 */
function clearBookingErrors() {
  const fields = [
    { input: customerNameInput, errorId: "customer-name-error" },
    { input: customerEmailInput, errorId: "customer-email-error" },
    { input: customerPhoneInput, errorId: "customer-phone-error" }
  ];

  fields.forEach(({ input, errorId }) => {
    input.classList.remove("input-invalid");
    document.getElementById(errorId).textContent = "";
  });
}

/**
 * Clear booking status feedback banner.
 */
function clearBookingFeedback() {
  bookingFeedbackEl.textContent = "";
  bookingFeedbackEl.className = "booking-feedback";
}

/**
 * Display booking status message (success or error).
 * @param {string} message
 * @param {"success" | "error"} type
 */
function setBookingFeedback(message, type) {
  bookingFeedbackEl.textContent = message;
  bookingFeedbackEl.className = `booking-feedback is-${type}`;
}

/**
 * Validate booking form fields and ensure the cart is not empty.
 * @returns {boolean}
 */
function validateBookingForm() {
  clearBookingErrors();
  clearBookingFeedback();

  let isValid = true;

  const fullName = customerNameInput.value.trim();
  const email = customerEmailInput.value.trim();
  const phone = customerPhoneInput.value.trim();

  if (fullName.length < 2) {
    customerNameInput.classList.add("input-invalid");
    document.getElementById("customer-name-error").textContent = "Please enter your full name.";
    isValid = false;
  }

  if (!isValidEmail(email)) {
    customerEmailInput.classList.add("input-invalid");
    document.getElementById("customer-email-error").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (!isValidPhone(phone)) {
    customerPhoneInput.classList.add("input-invalid");
    document.getElementById("customer-phone-error").textContent = "Please enter a valid 10-digit phone number.";
    isValid = false;
  }

  if (cart.length === 0) {
    setBookingFeedback("Please add at least one laundry service to your cart before booking.", "error");
    isValid = false;
  }

  return isValid;
}

/**
 * Check whether EmailJS credentials have been replaced with real values.
 * @returns {boolean}
 */
function isEmailJSConfigured() {
  if (typeof EMAILJS_CONFIG === "undefined") return false;

  const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = EMAILJS_CONFIG;
  const hasPlaceholders =
    !SERVICE_ID ||
    !TEMPLATE_ID ||
    !PUBLIC_KEY ||
    SERVICE_ID.startsWith("YOUR_") ||
    TEMPLATE_ID.startsWith("YOUR_") ||
    PUBLIC_KEY.startsWith("YOUR_");

  return !hasPlaceholders;
}

/**
 * Send booking confirmation email using EmailJS.
 * @param {{ customerName: string, customerEmail: string, customerPhone: string, items: Array, totalAmount: number }} bookingData
 * @returns {Promise}
 */
function sendConfirmationEmail(bookingData) {
  if (typeof emailjs === "undefined") {
    return Promise.reject(new Error("EmailJS library failed to load. Please check your internet connection."));
  }

  if (!isEmailJSConfigured()) {
    return Promise.reject(
      new Error(
        "EmailJS is not configured yet. Please add your Service ID, Template ID, and Public Key in js/email-config.js."
      )
    );
  }

  emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });

  const formattedServices = bookingData.items
    .map((item) => {
      const subtotal = item.price * item.quantity;
      return `${item.name} (Qty: ${item.quantity}) - ₹${subtotal}`;
    })
    .join("\n");

  const templateParams = {
    customer_name: bookingData.customerName,
    customer_email: bookingData.customerEmail,
    customer_phone: bookingData.customerPhone,
    services_list: formattedServices,
    total_amount: `₹${bookingData.totalAmount}`
  };

  return emailjs.send(
    EMAILJS_CONFIG.SERVICE_ID,
    EMAILJS_CONFIG.TEMPLATE_ID,
    templateParams
  );
}

/**
 * Handle booking form submission.
 * @param {SubmitEvent} event
 */
async function handleBookingSubmit(event) {
  event.preventDefault();

  if (!validateBookingForm()) {
    return;
  }

  const bookingData = {
    customerName: customerNameInput.value.trim(),
    customerEmail: customerEmailInput.value.trim(),
    customerPhone: customerPhoneInput.value.trim(),
    items: [...cart],
    totalAmount: calculateTotal(cart)
  };

  bookNowBtn.disabled = true;
  bookNowBtn.textContent = "Sending Booking...";

  try {
    await sendConfirmationEmail(bookingData);

    // Exact required confirmation message after successful email request
    setBookingFeedback(
      "Thank you For Booking the Service We will get back to you soon!",
      "success"
    );

    bookingFormEl.reset();
    cart = [];
    updateCart();
  } catch (error) {
    const errorMessage =
      error && error.message
        ? error.message
        : "Unable to send booking confirmation right now. Please try again later.";
    setBookingFeedback(errorMessage, "error");
  } finally {
    bookNowBtn.disabled = false;
    bookNowBtn.textContent = "Book Now";
  }
}

/**
 * Handle newsletter subscription form submission (honest frontend demo).
 * @param {SubmitEvent} event
 */
function handleNewsletterSubmission(event) {
  event.preventDefault();

  const fullName = newsletterNameInput.value.trim();
  const email = newsletterEmailInput.value.trim();

  if (fullName.length < 2) {
    newsletterFeedbackEl.textContent = "Please enter your full name to subscribe.";
    newsletterFeedbackEl.className = "newsletter-feedback is-error";
    return;
  }

  if (!isValidEmail(email)) {
    newsletterFeedbackEl.textContent = "Please enter a valid email address.";
    newsletterFeedbackEl.className = "newsletter-feedback is-error";
    return;
  }

  newsletterFeedbackEl.textContent = `Thanks, ${fullName}! Your newsletter request for ${email} was validated in this demo (no backend server is connected to save subscriptions).`;
  newsletterFeedbackEl.className = "newsletter-feedback is-success";
  newsletterFormEl.reset();
}

/**
 * Open footer info modal for FAQs, Terms of Service, or Privacy Policy.
 * @param {string} infoKey
 */
function openInfoModal(infoKey) {
  const content = FOOTER_INFO_CONTENT[infoKey];
  if (!content || typeof infoModalEl.showModal !== "function") return;

  infoModalTitleEl.textContent = content.title;
  infoModalBodyEl.innerHTML = content.body;
  infoModalEl.showModal();
}

// Event Listeners (Event Delegation for Service List & Cart Table)
servicesListEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  if (action === "add") {
    addItem(id);
  } else if (action === "remove") {
    removeItem(id);
  }
});

cartItemsBodyEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='remove']");
  if (!button) return;

  removeItem(button.dataset.id);
});

bookingFormEl.addEventListener("submit", handleBookingSubmit);
newsletterFormEl.addEventListener("submit", handleNewsletterSubmission);

document.querySelectorAll(".footer-info-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openInfoModal(trigger.dataset.info);
  });
});

infoModalCloseBtn.addEventListener("click", () => {
  infoModalEl.close();
});

infoModalEl.addEventListener("click", (event) => {
  if (event.target === infoModalEl) {
    infoModalEl.close();
  }
});

// Initialize cart & services UI on page load
updateCart();
