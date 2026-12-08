const form = document.querySelector("[data-contact-form]");

if (form) {
  const status = form.querySelector("[data-form-status]");
  const success = document.querySelector("[data-contact-success]");
  const successRef = document.querySelector("[data-contact-reference]");
  const intro = document.querySelector("[data-contact-intro]");
  const submit = form.querySelector('button[type="submit"]');
  const submitLabel = submit ? submit.querySelector("span") : null;
  const originalLabel = submitLabel ? submitLabel.textContent : "";
  const fields = ["name", "email", "organisationType", "message", "consent"];

  const setError = (name, message) => {
    const field = form.elements.namedItem(name);
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (!field || !error) return;
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
      field.setAttribute("aria-invalid", "true");
      if (error.id) field.setAttribute("aria-describedby", error.id);
    }
    error.textContent = message;
    error.hidden = false;
  };

  const clearError = (name) => {
    const field = form.elements.namedItem(name);
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  };

  const clearStatus = () => {
    if (!status) return;
    status.hidden = true;
    status.textContent = "";
    status.classList.remove("form-status--error", "form-status--success");
  };

  const showStatus = (message, type = "error") => {
    if (!status) return;
    status.textContent = message;
    status.hidden = false;
    status.classList.toggle("form-status--error", type === "error");
    status.classList.toggle("form-status--success", type === "success");
  };

  const validate = () => {
    let firstInvalid = null;
    fields.forEach(clearError);

    const values = Object.fromEntries(new FormData(form).entries());
    const name = String(values.name || "").trim();
    const email = String(values.email || "").trim();
    const type = String(values.organisationType || "").trim();
    const message = String(values.message || "").trim();
    const consent = form.elements.namedItem("consent");

    if (name.length < 2) {
      setError("name", "Please enter your name.");
      firstInvalid = firstInvalid || form.elements.namedItem("name");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", "Please enter a valid email address.");
      firstInvalid = firstInvalid || form.elements.namedItem("email");
    }
    if (!type) {
      setError("organisationType", "Please select an organisation type.");
      firstInvalid = firstInvalid || form.elements.namedItem("organisationType");
    }
    if (message.length < 20) {
      setError("message", "Please provide a little more detail (at least 20 characters).");
      firstInvalid = firstInvalid || form.elements.namedItem("message");
    }
    if (!(consent instanceof HTMLInputElement) || !consent.checked) {
      setError("consent", "Please confirm you agree to Merit using your details to respond.");
      firstInvalid = firstInvalid || consent;
    }

    if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
    return !firstInvalid;
  };

  const showSuccess = (reference) => {
    if (!success) return;
    if (intro) intro.hidden = true;
    form.hidden = true;
    success.hidden = false;
    if (successRef) successRef.textContent = reference || "";
    requestAnimationFrame(() => {
      success.focus({ preventScroll: true });
      success.scrollIntoView({ block: "start" });
    });
  };

  const send = async (event) => {
    event.preventDefault();
    clearStatus();
    if (!validate()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    if (submit) submit.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending…";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        if (result.fields) {
          Object.entries(result.fields).forEach(([key, message]) => setError(key, message));
        }
        throw new Error(result.error || "We could not send your enquiry. Please try again or email us directly.");
      }

      showSuccess(result.reference);
    } catch (error) {
      showStatus(error instanceof Error ? error.message : "We could not send your enquiry. Please try again or email us directly.");
    } finally {
      if (submit) submit.disabled = false;
      if (submitLabel) submitLabel.textContent = originalLabel;
    }
  };

  form.addEventListener("submit", send);

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    const name = field.getAttribute("name");
    if (!name) return;
    const eventName = field instanceof HTMLSelectElement || field instanceof HTMLInputElement && field.type === "checkbox" ? "change" : "input";
    field.addEventListener(eventName, () => {
      clearError(name);
      clearStatus();
    });
  });

  const again = document.querySelector("[data-contact-again]");
  if (again) {
    again.addEventListener("click", () => {
      form.reset();
      fields.forEach(clearError);
      clearStatus();
      success.hidden = true;
      if (intro) intro.hidden = false;
      form.hidden = false;
      const first = form.elements.namedItem("name");
      if (first instanceof HTMLElement) first.focus();
    });
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("sent") === "1") {
    showSuccess(params.get("ref") || "");
  } else if (params.get("error") === "rate") {
    showStatus("Too many enquiries have been sent from this connection. Please wait a few minutes or email us directly.");
  } else if (params.get("error") === "validation") {
    showStatus("Please check the form and try again.");
  }
}
