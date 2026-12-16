/* MBS_HIC_REG is the NJ HIC registration number.
   Leave it "" and the footer line stays hidden.
   Set it to the number Jason provides, nothing else.
*/
window.MBS_HIC_REG = "";

(function () {
  "use strict";

  var API = "https://mbs-cms-api.jasonmarcial95.workers.dev";

  var toggle = document.querySelector("[data-nav-toggle]");
  var mobileNav = document.getElementById("site-nav");

  function setNav(open) {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setNav(!mobileNav.classList.contains("is-open"));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (mobileNav && mobileNav.classList.contains("is-open")) {
      setNav(false);
      if (toggle) toggle.focus();
    }
  });

  var hic = String(window.MBS_HIC_REG || "").trim();
  document.querySelectorAll("[data-hic]").forEach(function (el) {
    if (!hic) {
      el.remove();
      return;
    }
    el.hidden = false;
    el.textContent = "NJ HIC #" + hic;
  });

  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = document.getElementById("lightboxImg");
    var lbCap = document.getElementById("lightboxCap");
    var shots = Array.prototype.slice.call(document.querySelectorAll("[data-full]"));
    var index = 0;

    function show(i) {
      if (!shots.length) return;
      index = (i + shots.length) % shots.length;
      var btn = shots[index];
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = btn.getAttribute("data-caption") || "";
      lbCap.textContent = lbImg.alt;
      if (!lightbox.open) lightbox.showModal();
    }

    shots.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        show(i);
      });
    });

    document.getElementById("lightboxClose").addEventListener("click", function () {
      lightbox.close();
    });
    document.getElementById("lightboxPrev").addEventListener("click", function () {
      show(index - 1);
    });
    document.getElementById("lightboxNext").addEventListener("click", function () {
      show(index + 1);
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", function () {
      lbImg.removeAttribute("src");
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.open) return;
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  var form = document.getElementById("estimateForm");
  if (!form) return;

  var phone = document.getElementById("phone");
  var status = document.getElementById("formStatus");
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var town = document.getElementById("town");
  var message = document.getElementById("message");

  function digitCount(value) {
    return (String(value).match(/\d/g) || []).length;
  }

  function clearCustom(el) {
    el.addEventListener("input", function () {
      el.setCustomValidity("");
    });
  }

  [name, phone, email, town, message].forEach(clearCustom);

  function showError(html) {
    status.hidden = false;
    status.className = "form-status is-error";
    status.setAttribute("role", "alert");
    status.innerHTML = html;
  }

  function showSuccess() {
    var panel = document.getElementById("estimatePanel");
    panel.innerHTML =
      '<div class="thanks" role="status">' +
        '<p class="thanks-kicker">Request received</p>' +
        "<h3>We have your estimate request.</h3>" +
        '<p>We will call you to set a time. You can also call <a href="tel:+16099084407">(609) 908-4407</a>.</p>' +
      "</div>";
    var heading = panel.querySelector("h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;
    status.textContent = "";
    status.className = "form-status";

    var honey = document.getElementById("company_website");
    if (honey && honey.value.trim()) {
      showSuccess();
      return;
    }

    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    email.setCustomValidity(email.value.trim() ? "" : "Enter your email.");
    town.setCustomValidity(town.value.trim() ? "" : "Enter your town.");
    message.setCustomValidity(message.value.trim() ? "" : "Tell us what needs fixing.");
    phone.setCustomValidity("");
    if (digitCount(phone.value) < 10) {
      phone.setCustomValidity("Enter a phone number with at least 10 digits.");
    }
    if (!form.reportValidity()) return;

    var townLine = town.value.trim();
    var description = [
      "Source: mbsdrywallrepairandpaint.com",
      "Town: " + townLine,
      "What needs fixing: " + message.value.trim()
    ].join("\n");

    var btn = document.getElementById("estimateSubmit");
    btn.disabled = true;
    btn.textContent = "Sending…";

    fetch(API + "/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subcontractor_id: null,
        subcontractor_name: "Drywall Estimate — mbsdrywallrepairandpaint.com",
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        address: townLine,
        project_description: description
      })
    }).then(function (res) {
      if (!res.ok) throw new Error("server");
      showSuccess();
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = "Get a free estimate";
      showError('We could not send the form. Call <a href="tel:+16099084407">(609) 908-4407</a> and we will set up the estimate.');
    });
  });
})();
