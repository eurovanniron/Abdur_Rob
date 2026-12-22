/* ==========================================================================
   FORMS — quote request form, validation, WhatsApp/Email/Copy builders,
   and service/project prefill integration.
   No backend, no database: prepares the message for the visitor to review
   and send directly from WhatsApp or their email app.
   ========================================================================== */
(function () {
  "use strict";

  const cfg = window.ARM_CONFIG || {};
  const WHATSAPP_NUMBER = cfg.whatsappNumber || "966538880914";
  const EMAIL_ADDRESS = cfg.email || "abdurrob360o@gmail.com";
  const t = (key) => (window.ARM_i18n && window.ARM_i18n.t(key)) || key;

  const form = document.getElementById("quoteForm");
  if (!form) return;

  const fields = {
    name: form.querySelector("#f_name"),
    phone: form.querySelector("#f_phone"),
    whatsapp: form.querySelector("#f_whatsapp"),
    email: form.querySelector("#f_email"),
    projectType: form.querySelector("#f_projectType"),
    location: form.querySelector("#f_location"),
    service: form.querySelector("#f_service"),
    description: form.querySelector("#f_description"),
    area: form.querySelector("#f_area"),
    budget: form.querySelector("#f_budget"),
    startDate: form.querySelector("#f_startDate"),
  };

  const REQUIRED = ["name", "phone", "projectType", "location", "service", "description"];

  /* ---- Smooth date input UX ---- */
  if (fields.startDate) {
    fields.startDate.addEventListener("focus", () => {
      fields.startDate.type = "date";
    });
    fields.startDate.addEventListener("blur", () => {
      if (!fields.startDate.value) {
        fields.startDate.type = "text";
      }
    });
  }

  /* ---- Validation ---- */
  function setFieldError(el, message) {
    if (!el) return;
    el.classList.add("invalid");
    el.setAttribute("aria-invalid", "true");
    const err = document.getElementById(el.id + "_error");
    if (err) err.textContent = message;
  }

  function clearFieldError(el) {
    if (!el) return;
    el.classList.remove("invalid");
    el.removeAttribute("aria-invalid");
    const err = document.getElementById(el.id + "_error");
    if (err) err.textContent = "";
  }

  function clearErrors() {
    Object.values(fields).forEach(clearFieldError);
  }

  function isValidPhone(str) {
    const digits = str.replace(/\D/g, "");
    return digits.length >= 7 && /^[+\d\s().-]+$/.test(str);
  }

  function isValidEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str);
  }

  function validate() {
    clearErrors();
    let firstInvalid = null;

    REQUIRED.forEach((key) => {
      const el = fields[key];
      if (el && !el.value.trim()) {
        setFieldError(el, t("quoteForm.errRequired"));
        if (!firstInvalid) firstInvalid = el;
      }
    });

    if (fields.phone && fields.phone.value.trim() && !isValidPhone(fields.phone.value.trim())) {
      setFieldError(fields.phone, t("quoteForm.errPhone"));
      if (!firstInvalid) firstInvalid = fields.phone;
    }

    if (fields.whatsapp && fields.whatsapp.value.trim() && !isValidPhone(fields.whatsapp.value.trim())) {
      setFieldError(fields.whatsapp, t("quoteForm.errPhone"));
      if (!firstInvalid) firstInvalid = fields.whatsapp;
    }

    if (fields.email && fields.email.value.trim() && !isValidEmail(fields.email.value.trim())) {
      setFieldError(fields.email, t("quoteForm.errEmail"));
      if (!firstInvalid) firstInvalid = fields.email;
    }

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      return false;
    }
    return true;
  }

  function displayValue(key) {
    const el = fields[key];
    if (!el) return t("quoteForm.notSpecified");
    if (el.tagName === "SELECT") {
      if (!el.value) return t("quoteForm.notSpecified");
      const opt = el.options[el.selectedIndex];
      return opt ? opt.textContent.trim() : el.value;
    }
    return el.value.trim() || t("quoteForm.notSpecified");
  }

  function buildMessageLines() {
    const whatsappVal =
      fields.whatsapp && fields.whatsapp.value.trim()
        ? fields.whatsapp.value.trim()
        : displayValue("phone");

    return [
      "Hello Abdur Rob,",
      "",
      "I would like to request a quotation.",
      "",
      `Name: ${displayValue("name")}`,
      `Phone: ${displayValue("phone")}`,
      `WhatsApp: ${whatsappVal}`,
      `Email: ${displayValue("email")}`,
      `Project Type: ${displayValue("projectType")}`,
      `Location: ${displayValue("location")}`,
      `Service: ${displayValue("service")}`,
      `Project Area: ${displayValue("area")}`,
      `Estimated Budget: ${displayValue("budget")}`,
      `Expected Start Date: ${displayValue("startDate")}`,
      "",
      "Project Details:",
      displayValue("description"),
      "",
      "Please let me know the next steps.",
    ];
  }

  function showFormMessage(text, isError) {
    let msgEl = document.getElementById("formStatusMsg");
    if (!msgEl) {
      msgEl = document.createElement("p");
      msgEl.id = "formStatusMsg";
      msgEl.setAttribute("role", "status");
      msgEl.setAttribute("aria-live", "polite");
      form.querySelector(".form-actions").after(msgEl);
    }
    msgEl.className = "form-status" + (isError ? " is-error" : "");
    msgEl.textContent = text;
  }

  /* ---- WhatsApp ---- */
  document.getElementById("sendWhatsapp")?.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validate()) {
      showFormMessage(t("quoteForm.errForm"), true);
      return;
    }
    const message = buildMessageLines().join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showFormMessage(t("quoteForm.statusWhatsapp"), false);
  });

  /* ---- Email ---- */
  document.getElementById("sendEmail")?.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validate()) {
      showFormMessage(t("quoteForm.errForm"), true);
      return;
    }
    const subject = encodeURIComponent("Project Inquiry — Abdur Rob");
    const body = encodeURIComponent(buildMessageLines().join("\n"));
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    showFormMessage(t("quoteForm.statusEmail"), false);
  });

  /* ---- Copy Details ---- */
  document.getElementById("copyQuote")?.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validate()) {
      showFormMessage(t("quoteForm.errForm"), true);
      return;
    }
    const message = buildMessageLines().join("\n");
    const copyFn = window.ARM_copyText || ((txt) => navigator.clipboard.writeText(txt));
    copyFn(message)
      .then(() => {
        showFormMessage(t("quoteForm.statusCopied"), false);
        window.ARM_toast?.(t("toast.copied"));
      })
      .catch(() => {
        showFormMessage(t("quoteForm.statusCopyFail"), true);
      });
  });

  /* Prevent native submit (no backend to receive it) */
  form.addEventListener("submit", (e) => e.preventDefault());

  /* Clear field error on input / change */
  Object.values(fields).forEach((el) => {
    if (!el) return;
    const evt = el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, () => clearFieldError(el));
  });

  /* ---- Prefill from Service Cards or Project Modal ---- */
  function pulseHighlight(el) {
    if (!el) return;
    el.classList.remove("field-highlight");
    void el.offsetWidth;
    el.classList.add("field-highlight");
  }

  window.addEventListener("arm:prefill-quote", (e) => {
    const detail = e.detail || {};
    if (detail.service && fields.service) {
      fields.service.value = detail.service;
      clearFieldError(fields.service);
      pulseHighlight(fields.service);
    }
    if (detail.projectType && fields.projectType) {
      fields.projectType.value = detail.projectType;
      clearFieldError(fields.projectType);
      pulseHighlight(fields.projectType);
    }
    if (detail.note && fields.description && !fields.description.value.trim()) {
      fields.description.value = detail.note;
      clearFieldError(fields.description);
    }
  });
})();
