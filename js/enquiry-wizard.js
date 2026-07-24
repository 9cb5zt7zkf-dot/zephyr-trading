/* Zephyr Trading — multi-step trade enquiry wizard (vanilla JS, no build step).
 * Reads its field definitions from window.ENQUIRY_SCHEMA (generated at build
 * time from enquiry-schema.js — see generate.js's buildEnquirySchemaAsset()),
 * so the client and server always validate against the same rules.
 *
 * Submits to POST /api/enquiry. This file does not fabricate success: the
 * confirmation screen only reports what the API response actually says.
 */
(function () {
  "use strict";

  var root = document.getElementById("enquiry-wizard");
  if (!root || !window.ENQUIRY_SCHEMA) return;

  var SCHEMA = window.ENQUIRY_SCHEMA;
  var state = { enquiryType: null, values: {}, attachments: [] };
  var currentStep = 1;
  var TOTAL_STEPS = 4;
  var submitting = false;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function text(t) { return document.createTextNode(t); }
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------------------- shell layout ---------------------------- */
  root.innerHTML = "";
  var progress = el("div", { class: "wizard-progress" });
  var labels = ["Enquiry Type", "Buyer Details", "Requirement Details", "Confirmation"];
  labels.forEach(function (label, i) {
    progress.appendChild(el("div", { class: "wp-step", "data-step": i + 1 }, [
      el("div", { class: "wp-bar" }),
      el("div", { class: "wp-label" }, [text((i + 1) + ". " + label)]),
    ]));
  });
  var errorBanner = el("div", { class: "wizard-error-banner", style: "display:none;" });
  var stepsWrap = el("div", { class: "wizard-steps" });
  var step1 = el("div", { class: "wizard-step", "data-step": "1" });
  var step2 = el("div", { class: "wizard-step", "data-step": "2" });
  var step3 = el("div", { class: "wizard-step", "data-step": "3" });
  var step4 = el("div", { class: "wizard-step", "data-step": "4" });
  stepsWrap.appendChild(step1);
  stepsWrap.appendChild(step2);
  stepsWrap.appendChild(step3);
  stepsWrap.appendChild(step4);
  root.appendChild(progress);
  root.appendChild(errorBanner);
  root.appendChild(stepsWrap);

  function showBanner(messages) {
    if (!messages || !messages.length) { errorBanner.style.display = "none"; errorBanner.innerHTML = ""; return; }
    errorBanner.innerHTML = "<strong>Please check the following:</strong><ul style=\"margin-top:8px;padding-left:18px;\">" +
      messages.map(function (m) { return "<li>" + escapeHtml(m) + "</li>"; }).join("") + "</ul>";
    errorBanner.style.display = "block";
    errorBanner.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function updateProgress() {
    Array.prototype.forEach.call(progress.querySelectorAll(".wp-step"), function (node) {
      var n = Number(node.getAttribute("data-step"));
      node.classList.remove("active", "done");
      if (n < currentStep) node.classList.add("done");
      else if (n === currentStep) node.classList.add("active");
    });
  }

  function showStep(n) {
    currentStep = n;
    [step1, step2, step3, step4].forEach(function (s, i) {
      s.classList.toggle("active", i + 1 === n);
    });
    updateProgress();
    showBanner(null);
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ------------------------------ Step 1 ------------------------------ */
  var step1Grid = null;
  function selectType(slug, opts) {
    opts = opts || {};
    var card = step1Grid && step1Grid.querySelector('.enquiry-type-card[data-slug="' + slug + '"]');
    if (!card) return false;
    state.enquiryType = slug;
    Array.prototype.forEach.call(step1Grid.querySelectorAll(".enquiry-type-card"), function (c) { c.classList.remove("selected"); });
    card.classList.add("selected");
    renderStep3(); // conditional fields depend on the chosen type
    if (opts.advance) window.setTimeout(function () { goNext(); }, 150);
    return true;
  }

  function renderStep1() {
    step1.innerHTML = "";
    step1.appendChild(el("h2", {}, [text("What can we help you with?")]));
    step1.appendChild(el("p", { class: "step-intro" }, [text("Choose the option closest to your requirement. You can adjust details on the next steps.")]));
    var grid = el("div", { class: "enquiry-type-grid" });
    step1Grid = grid;
    SCHEMA.ENQUIRY_TYPES.forEach(function (t) {
      var card = el("button", { type: "button", class: "enquiry-type-card", "data-slug": t.slug }, [
        el("div", { class: "icon", html: iconSvg(t.icon) }),
        el("h4", {}, [text(t.label)]),
        el("p", {}, [text(t.detail)]),
      ]);
      card.addEventListener("click", function () { selectType(t.slug, { advance: true }); });
      grid.appendChild(card);
    });
    step1.appendChild(grid);
  }

  // Minimal inline icon fallback so the wizard doesn't depend on icons.js
  // (a Node module) at runtime in the browser. Mirrors the same visual
  // language (thin stroke, 24x24) used elsewhere on the site.
  function iconSvg(name) {
    var paths = {
      factory: '<path d="M3 20V10l4.5 3V10l4.5 3V7l4.5 4V20H3z"/><path d="M3 20h18"/>',
      route: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M5 8v4a3 3 0 0 0 3 3h2a3 3 0 0 1 3 3"/>',
      shield: '<path d="M12 2l8 3v6c0 5.5-3.5 9-8 11-4.5-2-8-5.5-8-11V5z"/>',
      building: '<rect x="6" y="3" width="10" height="18"/><rect x="17" y="9" width="4" height="12"/>',
      gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19 5l-2 2M7 17l-2 2M19 19l-2-2M7 7 5 5"/>',
      truck: '<rect x="2" y="8" width="12" height="8"/><path d="M14 11h4l3 3v2h-7z"/><circle cx="6.5" cy="18" r="1.7"/><circle cx="17.5" cy="18" r="1.7"/>',
      ship: '<path d="M4 14h16l-2 5H6z"/><path d="M7 14V6h3v3M12 9v5M12 4v5"/>',
      leaf: '<path d="M5 19C4 11 10 4 20 4c1 10-6 16-15 15z"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.5 4.5 5.5 4.5 9s-1.5 6.5-4.5 9M12 3c-3 2.5-4.5 5.5-4.5 9s1.5 6.5 4.5 9"/>',
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (paths[name] || paths.globe) + '</svg>';
  }

  /* ------------------------------ Step 2 ------------------------------ */
  function renderStep2() {
    step2.innerHTML = "";
    step2.appendChild(el("h2", {}, [text("Buyer details")]));
    step2.appendChild(el("p", { class: "step-intro" }, [text("So we know who to prepare the quotation for, and how to reach you.")]));
    var grid = el("div", { class: "wizard-form-grid" });
    SCHEMA.BUYER_FIELDS.forEach(function (f) { grid.appendChild(renderField(f)); });
    step2.appendChild(grid);
    step2.appendChild(navRow(2));
  }

  /* ------------------------------ Step 3 ------------------------------ */
  function renderStep3() {
    step3.innerHTML = "";
    step3.appendChild(el("h2", {}, [text("Requirement details")]));
    step3.appendChild(el("p", { class: "step-intro" }, [text("Tell us the specifics so our team can prepare an accurate quotation.")]));
    var grid = el("div", { class: "wizard-form-grid" });

    var conditional = (SCHEMA.CONDITIONAL_FIELDS[state.enquiryType] || []);
    conditional.forEach(function (f) {
      var wrapper = renderField(f);
      if (f.showIf) {
        wrapper.setAttribute("data-show-if-field", f.showIf.field);
        wrapper.setAttribute("data-show-if-equals", f.showIf.equals);
        wrapper.style.display = (state.values[f.showIf.field] === f.showIf.equals) ? "" : "none";
      }
      grid.appendChild(wrapper);
    });
    SCHEMA.COMMON_REQUIREMENT_FIELDS.forEach(function (f) { grid.appendChild(renderField(f)); });
    step3.appendChild(grid);

    // Re-evaluate conditional visibility whenever a trigger field changes.
    grid.addEventListener("change", function () {
      Array.prototype.forEach.call(grid.querySelectorAll("[data-show-if-field]"), function (wrap) {
        var triggerField = wrap.getAttribute("data-show-if-field");
        var expected = wrap.getAttribute("data-show-if-equals");
        wrap.style.display = (state.values[triggerField] === expected) ? "" : "none";
      });
    });

    step3.appendChild(renderUploadZone());
    step3.appendChild(navRow(3));
  }

  function renderUploadZone() {
    var limits = SCHEMA.ATTACHMENT_LIMITS;
    var wrap = el("div", { class: "field full", style: "margin-top:8px;" });
    wrap.appendChild(el("label", {}, [text("Attachments (optional — specifications, drawings, tender documents)")]));
    var zone = el("div", { class: "upload-zone" }, [
      el("p", {}, [text("Click to choose files. Up to " + limits.maxFiles + " files, " + Math.round(limits.maxFileBytes / (1024 * 1024)) + "MB each, " + Math.round(limits.maxTotalBytes / (1024 * 1024)) + "MB total. Accepted: " + limits.acceptedTypes.join(", "))]),
    ]);
    var input = el("input", { type: "file", multiple: "multiple", accept: limits.acceptedTypes.join(","), style: "display:none;" });
    var list = el("div", { class: "upload-list" });
    zone.addEventListener("click", function () { input.click(); });
    input.addEventListener("change", function () {
      Array.prototype.forEach.call(input.files, function (file) { addAttachment(file, list); });
      input.value = "";
    });
    wrap.appendChild(zone);
    wrap.appendChild(input);
    wrap.appendChild(list);
    renderAttachmentList(list);
    return wrap;
  }

  function addAttachment(file, listNode) {
    var limits = SCHEMA.ATTACHMENT_LIMITS;
    var ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    if (limits.acceptedTypes.indexOf(ext) === -1) { showBanner(["\"" + file.name + "\" is not an accepted file type."]); return; }
    if (file.size > limits.maxFileBytes) { showBanner(["\"" + file.name + "\" exceeds the per-file size limit."]); return; }
    if (state.attachments.length >= limits.maxFiles) { showBanner(["No more than " + limits.maxFiles + " files may be attached."]); return; }
    var totalBytes = state.attachments.reduce(function (sum, a) { return sum + a.size; }, 0) + file.size;
    if (totalBytes > limits.maxTotalBytes) { showBanner(["Total attachment size would exceed the limit."]); return; }

    var reader = new FileReader();
    reader.onload = function () {
      var base64 = String(reader.result).split(",")[1] || "";
      state.attachments.push({ name: file.name, size: file.size, dataBase64: base64 });
      renderAttachmentList(listNode);
    };
    reader.readAsDataURL(file);
  }

  function renderAttachmentList(listNode) {
    listNode.innerHTML = "";
    state.attachments.forEach(function (a, idx) {
      var removeBtn = el("button", { type: "button" }, [text("Remove")]);
      removeBtn.addEventListener("click", function () {
        state.attachments.splice(idx, 1);
        renderAttachmentList(listNode);
      });
      listNode.appendChild(el("div", { class: "upload-item" }, [
        el("span", {}, [text(a.name + " (" + Math.round(a.size / 1024) + " KB)")]),
        removeBtn,
      ]));
    });
  }

  /* ------------------------------ Step 4 ------------------------------ */
  function renderStep4() {
    step4.innerHTML = "";
    step4.appendChild(el("h2", {}, [text("Review and confirm")]));
    step4.appendChild(el("p", { class: "step-intro" }, [text("Please review your submission before it is sent to our team.")]));

    var summary = el("div", { class: "wizard-summary" });
    summary.appendChild(el("h4", {}, [text("Summary")]));
    var dl = el("dl");
    var typeEntry = SCHEMA.ENQUIRY_TYPES.filter(function (t) { return t.slug === state.enquiryType; })[0];
    addSummaryRow(dl, "Enquiry type", typeEntry ? typeEntry.label : state.enquiryType);
    SCHEMA.BUYER_FIELDS.concat(SCHEMA.CONDITIONAL_FIELDS[state.enquiryType] || [], SCHEMA.COMMON_REQUIREMENT_FIELDS).forEach(function (f) {
      if (f.showIf && state.values[f.showIf.field] !== f.showIf.equals) return;
      var v = state.values[f.name];
      if (v === undefined || v === "" || v === null) return;
      addSummaryRow(dl, f.label, Array.isArray(v) ? v.join(", ") : v);
    });
    if (state.attachments.length) addSummaryRow(dl, "Attachments", state.attachments.map(function (a) { return a.name; }).join(", "));
    summary.appendChild(dl);
    step4.appendChild(summary);

    var grid = el("div", { class: "wizard-form-grid" });
    SCHEMA.CONFIRMATION_FIELDS.forEach(function (f) { grid.appendChild(renderField(f)); });
    step4.appendChild(grid);

    // Honeypot — hidden from real visitors via CSS, left blank by anyone
    // not scripting the page. See enquiry-schema.js HONEYPOT_FIELD.
    var honeypot = el("input", { type: "text", tabindex: "-1", autocomplete: "off", class: "honeypot-field", name: SCHEMA.HONEYPOT_FIELD, id: "hp-field" });
    step4.appendChild(honeypot);
    honeypot.addEventListener("input", function () { state.values[SCHEMA.HONEYPOT_FIELD] = honeypot.value; });

    var nav = navRow(4);
    var submitBtn = el("button", { type: "button", class: "btn-primary" }, [el("span", {}, [text("Submit Trade Enquiry")])]);
    submitBtn.addEventListener("click", handleSubmit);
    nav.insertBefore(submitBtn, nav.querySelector(".spacer").nextSibling);
    step4.appendChild(nav);
  }

  function addSummaryRow(dl, label, value) {
    dl.appendChild(el("dt", {}, [text(label)]));
    dl.appendChild(el("dd", {}, [text(String(value))]));
  }

  /* --------------------------- field rendering --------------------------- */
  function renderField(f) {
    if (f.type === "checkbox") {
      var wrap = el("div", { class: "field full field-checkbox" });
      var input = el("input", { type: "checkbox", id: "f_" + f.name });
      input.checked = !!state.values[f.name];
      input.addEventListener("change", function () { state.values[f.name] = input.checked; });
      var label = el("label", { for: "f_" + f.name }, [text(f.label + (f.required ? " *" : ""))]);
      wrap.appendChild(input); wrap.appendChild(label);
      return wrap;
    }

    if (f.type === "multiselect") {
      var mwrap = el("div", { class: "field full" });
      mwrap.appendChild(el("label", {}, [text(f.label + (f.required ? " *" : ""))]));
      var optWrap = el("div", { class: "multiselect-options" });
      var current = Array.isArray(state.values[f.name]) ? state.values[f.name] : [];
      f.options.forEach(function (opt) {
        var cb = el("input", { type: "checkbox", value: opt });
        cb.checked = current.indexOf(opt) !== -1;
        cb.addEventListener("change", function () {
          var arr = Array.isArray(state.values[f.name]) ? state.values[f.name].slice() : [];
          if (cb.checked) { if (arr.indexOf(opt) === -1) arr.push(opt); }
          else { arr = arr.filter(function (x) { return x !== opt; }); }
          state.values[f.name] = arr;
        });
        var lbl = el("label", {}, [cb, text(opt)]);
        optWrap.appendChild(lbl);
      });
      mwrap.appendChild(optWrap);
      return mwrap;
    }

    var isWide = f.type === "textarea";
    var container = el("div", { class: "field" + (isWide ? " full" : "") });
    container.appendChild(el("label", { for: "f_" + f.name }, [text(f.label + (f.required ? " *" : ""))]));

    var control;
    if (f.type === "select") {
      control = el("select", { id: "f_" + f.name });
      control.appendChild(el("option", { value: "" }, [text("Select…")]));
      (f.options || []).forEach(function (opt) {
        var o = el("option", { value: opt }, [text(opt)]);
        if (state.values[f.name] === opt) o.setAttribute("selected", "selected");
        control.appendChild(o);
      });
      control.addEventListener("change", function () { state.values[f.name] = control.value; });
    } else if (f.type === "textarea") {
      control = el("textarea", { id: "f_" + f.name, placeholder: f.placeholder || "" });
      control.value = state.values[f.name] || "";
      control.addEventListener("input", function () { state.values[f.name] = control.value; });
    } else {
      control = el("input", { type: f.type, id: "f_" + f.name, placeholder: f.placeholder || "", autocomplete: f.autocomplete || "off" });
      control.value = state.values[f.name] || "";
      control.addEventListener("input", function () { state.values[f.name] = control.value; });
    }
    container.appendChild(control);
    return container;
  }

  /* ------------------------------- nav row ------------------------------- */
  function navRow(step) {
    var nav = el("div", { class: "wizard-nav" });
    if (step > 1) {
      var back = el("button", { type: "button", class: "btn-ghost back" }, [el("span", {}, [text("Back")])]);
      back.addEventListener("click", function () { showStep(step - 1); });
      nav.appendChild(back);
    }
    nav.appendChild(el("div", { class: "spacer" }));
    if (step < TOTAL_STEPS) {
      var next = el("button", { type: "button", class: "btn-primary" }, [el("span", {}, [text("Continue"), text(" →")])]);
      next.addEventListener("click", function () { if (validateStep(step)) goNext(); });
      nav.appendChild(next);
    }
    return nav;
  }

  function goNext() {
    if (currentStep === 1 && !state.enquiryType) { showBanner(["Please select an enquiry type."]); return; }
    if (currentStep === 2) renderStep3();
    if (currentStep === 3) renderStep4();
    showStep(Math.min(currentStep + 1, TOTAL_STEPS));
  }

  function fieldsForStep(step) {
    if (step === 2) return SCHEMA.BUYER_FIELDS;
    if (step === 3) {
      var conditional = (SCHEMA.CONDITIONAL_FIELDS[state.enquiryType] || []).filter(function (f) {
        return !f.showIf || state.values[f.showIf.field] === f.showIf.equals;
      });
      return conditional.concat(SCHEMA.COMMON_REQUIREMENT_FIELDS);
    }
    if (step === 4) return SCHEMA.CONFIRMATION_FIELDS;
    return [];
  }

  function validateStep(step) {
    var fields = fieldsForStep(step);
    var missing = [];
    fields.forEach(function (f) {
      if (!f.required) return;
      var v = state.values[f.name];
      if (f.type === "checkbox") { if (v !== true) missing.push(f.label); return; }
      if (f.type === "multiselect") { if (!Array.isArray(v) || !v.length) missing.push(f.label); return; }
      if (v === undefined || v === null || String(v).trim() === "") missing.push(f.label);
    });
    if (missing.length) { showBanner(missing.map(function (m) { return m + " is required."; })); return false; }
    return true;
  }

  /* -------------------------------- submit -------------------------------- */
  function handleSubmit() {
    if (submitting) return;
    if (!validateStep(4)) return;
    submitting = true;

    var payload = Object.assign({}, state.values, { enquiryType: state.enquiryType, attachments: state.attachments });

    var submitBtn = step4.querySelector(".btn-primary");
    if (submitBtn) { submitBtn.setAttribute("disabled", "disabled"); submitBtn.querySelector("span").textContent = "Submitting…"; }

    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(function (res) {
      return res.json().then(function (body) { return { status: res.status, body: body }; });
    }).then(function (result) {
      submitting = false;
      if (result.status !== 200 || !result.body.ok) {
        if (submitBtn) { submitBtn.removeAttribute("disabled"); submitBtn.querySelector("span").textContent = "Submit Trade Enquiry"; }
        showBanner((result.body && result.body.errors) || ["Something went wrong submitting your enquiry. Please try again or contact us directly."]);
        return;
      }
      renderConfirmation(result.body);
    }).catch(function () {
      submitting = false;
      if (submitBtn) { submitBtn.removeAttribute("disabled"); submitBtn.querySelector("span").textContent = "Submit Trade Enquiry"; }
      showBanner(["We could not reach the server. Please check your connection and try again."]);
    });
  }

  function renderConfirmation(body) {
    progress.style.display = "none";
    showBanner(null);
    stepsWrap.innerHTML = "";
    var wrap = el("div", { class: "wizard-confirmation" });
    wrap.appendChild(el("p", {}, [text("Your trade enquiry has been received.")]));
    wrap.appendChild(el("div", { class: "ref-number" }, [text(body.referenceNumber || "—")]));

    var customerEmailOk = body.delivered && body.delivered.customerEmail && body.delivered.customerEmail.ok;
    wrap.appendChild(el("p", { class: "delivery-note" }, [
      text(customerEmailOk
        ? "A confirmation has been sent to your email. Please quote your reference number in any follow-up correspondence."
        : "Please save this reference number for your records — quote it in any follow-up correspondence with our team."),
    ]));

    if (body.delivered) {
      var details = el("details", { class: "wizard-delivery-detail" });
      details.appendChild(el("summary", {}, [text("Delivery status (technical)")]));
      var ul = el("ul");
      Object.keys(body.delivered).forEach(function (key) {
        var d = body.delivered[key];
        var statusClass = d.ok ? "status-ok" : (d.skipped ? "status-skipped" : "status-failed");
        var statusText = d.ok ? "Sent" : (d.skipped ? "Not configured" : "Failed: " + (d.reason || "unknown error"));
        ul.appendChild(el("li", {}, [text(key), el("span", { class: statusClass }, [text(statusText)])]));
      });
      details.appendChild(ul);
      wrap.appendChild(details);
    }
    stepsWrap.appendChild(wrap);
  }

  /* --------------------------------- init --------------------------------- */
  renderStep1();
  renderStep2();
  renderStep3();
  renderStep4();
  showStep(1);

  // Exposed so a page-specific inline script (e.g. contact.html's ?service=
  // query-param handler) can pre-highlight a type without auto-advancing
  // the visitor past step 1.
  window.ZephyrEnquiryWizard = { preselectType: function (slug) { selectType(slug, { advance: false }); } };
})();
