(function () {
  var CONFIG = {
    apiUrl: "PASTE_APPS_SCRIPT_WEB_APP_URL_HERE",
    clinicName: "Prism Physiotherapy"
  };
  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function api(payload) {
    if (!CONFIG.apiUrl || CONFIG.apiUrl.indexOf("PASTE_") === 0) {
      return Promise.reject(new Error("Appointment booking is not configured yet. Please call the clinic."));
    }
    return fetch(CONFIG.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (data) {
      if (!data || data.status === "error" || data.success === false) {
        throw new Error((data && (data.message || data.error)) || "Something went wrong. Please try again.");
      }
      return data.data || data;
    });
  }
  function styles() {
    if (document.getElementById("prism-website-appointment-style")) return;
    var s = document.createElement("style");
    s.id = "prism-website-appointment-style";
    s.textContent = [
      ".prism-appt{font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:22px;box-shadow:0 12px 32px rgba(15,23,42,.10);color:#0f172a;box-sizing:border-box}",
      ".prism-appt *{box-sizing:border-box;font-family:Arial,Helvetica,sans-serif}",
      ".prism-appt h2{margin:0 0 4px;font-size:22px;font-weight:900}",
      ".prism-appt p{margin:0 0 16px;color:#64748b;font-size:13px;font-weight:700;line-height:1.5}",
      ".prism-appt label{display:block;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.06em;color:#475569;margin:12px 0 5px}",
      ".prism-appt input,.prism-appt select,.prism-appt textarea{width:100%;padding:12px 13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:15px;font-weight:700;color:#0f172a;background:#f8fafc;outline:none}",
      ".prism-appt input:focus,.prism-appt select:focus,.prism-appt textarea:focus{border-color:#2563eb;background:#fff;box-shadow:0 0 0 3px rgba(37,99,235,.15)}",
      ".prism-appt .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
      "@media(max-width:520px){.prism-appt .row{grid-template-columns:1fr}}",
      ".prism-appt button{width:100%;margin-top:18px;padding:14px;border:0;border-radius:14px;background:#2563eb;color:#fff;font-size:14px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;cursor:pointer}",
      ".prism-appt button:disabled{opacity:.55;cursor:not-allowed}",
      ".prism-appt .msg{margin-top:14px;padding:12px 14px;border-radius:12px;font-size:13px;font-weight:800;line-height:1.55;display:none}",
      ".prism-appt .msg.ok{display:block;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0}",
      ".prism-appt .msg.err{display:block;background:#fff1f2;color:#9f1239;border:1px solid #fecdd3}",
      ".prism-appt .upcoming-item{border:1px solid #e2e8f0;border-radius:14px;padding:12px 14px;margin-top:10px;background:#f8fafc}",
      ".prism-appt .badge{display:inline-block;background:#dbeafe;color:#1d4ed8;border-radius:999px;padding:2px 9px;font-size:10px;font-weight:900;text-transform:uppercase;margin-left:6px}",
      ".prism-appt .badge.pending{background:#fef3c7;color:#92400e}"
    ].join("\n");
    document.head.appendChild(s);
  }
  function todayYmd() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmtTime(t) {
    var m = String(t || "").match(/(\d{1,2}):(\d{2})/);
    if (!m) return t || "";
    var h = +m[1];
    return (h % 12 || 12) + ":" + m[2] + " " + (h >= 12 ? "PM" : "AM");
  }
  function mountBooking(el) {
    styles();
    el.innerHTML = '<div class="prism-appt"><h2>Book Appointment</h2>'
      + '<p>' + esc(CONFIG.clinicName) + ' &middot; New patients are welcome. No Patient ID is needed to book. Choose doctor and an available time slot. The clinic will confirm your appointment.</p>'
      + '<label>Full Name</label><input data-f="name" autocomplete="name" placeholder="Your full name">'
      + '<label>Mobile Number</label><input data-f="phone" inputmode="numeric" maxlength="13" autocomplete="tel" placeholder="10-digit mobile number">'
      + '<div class="row">'
      + '<div><label>Doctor</label><select data-f="doctor"><option value="">Any doctor</option></select></div></div>'
      + '<div class="row"><div><label>Date</label><input data-f="date" type="date" min="' + todayYmd() + '" value="' + todayYmd() + '"></div>'
      + '<div><label>Time Slot</label><select data-f="time"><option value="">Select date first</option></select></div></div>'
      + '<label>Problem</label><textarea data-f="problem" rows="3" placeholder="Example: Knee pain since 2 weeks"></textarea>'
      + '<button type="button" data-act="book">Book Appointment</button>'
      + '<div class="msg" data-msg></div></div>';
    var f = {};
    el.querySelectorAll("[data-f]").forEach(function (x) { f[x.getAttribute("data-f")] = x; });
    var msg = el.querySelector("[data-msg]");
    var btn = el.querySelector("[data-act=book]");
    function show(text, ok) {
      msg.className = "msg " + (ok ? "ok" : "err");
      msg.innerHTML = text;
    }
    function loadOptions() {
      f.time.innerHTML = '<option value="">Loading slots...</option>';
      api({ action: "getWebsiteBookingOptions", date: f.date.value, doctor: f.doctor.value })
        .then(function (data) {
          var currentDoctor = f.doctor.value;
          f.doctor.innerHTML = '<option value="">Any doctor</option>' + (data.doctors || []).map(function (d) {
            return '<option value="' + esc(d.name) + '">' + esc(d.name) + '</option>';
          }).join("");
          f.doctor.value = currentDoctor;
          var slots = (data.slots || []).filter(function (s) { return s.available > 0; });
          f.time.innerHTML = slots.length
            ? slots.map(function (s) { return '<option value="' + esc(s.time) + '">' + esc(fmtTime(s.time)) + '</option>'; }).join("")
            : '<option value="">No slots available</option>';
        }).catch(function (e) {
          f.time.innerHTML = '<option value="">Slots unavailable</option>';
          show(esc(e.message || e), false);
        });
    }
    f.date.addEventListener("change", loadOptions);
    f.doctor.addEventListener("change", loadOptions);
    btn.addEventListener("click", function () {
      var payload = {
        action: "bookWebsiteAppointment",
        name: f.name.value.trim(),
        phone: f.phone.value.trim(),
        doctor: f.doctor.value,
        date: f.date.value,
        time: f.time.value,
        problem: f.problem.value.trim()
      };
      if (!payload.name || !payload.phone || !payload.date || !payload.time) {
        show("Please fill name, mobile number, date and time slot.", false);
        return;
      }
      btn.disabled = true;
      btn.textContent = "Booking...";
      api(payload).then(function (data) {
        var b = data.booking || {};
        show((data.isNewPatient ? "Appointment request received. You do not need a Patient ID for this visit. Patient ID will be allotted after enrollment at the clinic.<br>" : "Appointment request received.<br>") + "Booking ID: <b>" + esc(data.bookingId || b.bookingId || "") + "</b><br>"
          + esc(b.date || payload.date) + " at " + esc(fmtTime(b.time || payload.time))
         
          + (b.doctor ? " &middot; " + esc(b.doctor) : "")
          + "<br>Status: " + esc(b.status || "Pending") + ". Please save your Booking ID to view this appointment.", true);
        btn.textContent = "Book Appointment";
        btn.disabled = false;
        loadOptions();
      }).catch(function (e) {
        show(esc(e.message || e), false);
        btn.textContent = "Book Appointment";
        btn.disabled = false;
      });
    });
  }
  function mountUpcoming(el) {
    styles();
    el.innerHTML = '<div class="prism-appt"><h2>My Upcoming Appointments</h2>'
      + '<p>New patients: enter mobile number and Booking ID. Enrolled patients: enter mobile number and patient PIN.</p>'
      + '<label>Mobile Number</label><input data-f="phone" inputmode="numeric" maxlength="13" autocomplete="tel" placeholder="10-digit mobile number">'
      + '<label>Patient PIN or Booking ID</label><input data-f="secret" autocomplete="off" placeholder="Booking ID (new patient) or PIN (enrolled patient)">'
      + '<button type="button" data-act="view">View Appointments</button>'
      + '<div class="msg" data-msg></div><div data-list></div></div>';
    var phone = el.querySelector("[data-f=phone]");
    var secret = el.querySelector("[data-f=secret]");
    var msg = el.querySelector("[data-msg]");
    var list = el.querySelector("[data-list]");
    var btn = el.querySelector("[data-act=view]");
    btn.addEventListener("click", function () {
      var value = secret.value.trim();
      var payload = { action: "getPatientUpcomingAppointments", phone: phone.value.trim() };
      if (/^\d{4,6}$/.test(value)) payload.pin = value;
      else payload.bookingId = value;
      if (!payload.phone || !value) {
        msg.className = "msg err";
        msg.textContent = "Please enter mobile number and PIN or Booking ID.";
        return;
      }
      btn.disabled = true;
      btn.textContent = "Loading...";
      api(payload).then(function (data) {
        var items = data.appointments || [];
        msg.className = "msg ok";
        msg.textContent = items.length ? "Your upcoming appointments are shown below." : "No upcoming appointments found.";
        list.innerHTML = items.map(function (a) {
          return '<div class="upcoming-item"><b>' + esc(a.date) + ' at ' + esc(fmtTime(a.time)) + '</b>'
            + '<span class="badge' + (/pending/i.test(a.status || "") ? " pending" : "") + '">' + esc(a.status || "Booked") + '</span>'
            + '<div style="margin-top:5px;color:#475569;font-size:13px;font-weight:700">'
            + esc(a.doctor || "Doctor to be assigned")
            + '<br>Booking ID: ' + esc(a.bookingId || "") + '</div></div>';
        }).join("");
        btn.disabled = false;
        btn.textContent = "View Appointments";
      }).catch(function (e) {
        msg.className = "msg err";
        msg.textContent = e.message || String(e);
        list.innerHTML = "";
        btn.disabled = false;
        btn.textContent = "View Appointments";
      });
    });
  }
  function init(options) {
    options = options || {};
    if (options.apiUrl) CONFIG.apiUrl = options.apiUrl;
    if (options.clinicName) CONFIG.clinicName = options.clinicName;
    document.querySelectorAll("[data-prism-booking]").forEach(mountBooking);
    document.querySelectorAll("[data-prism-upcoming]").forEach(mountUpcoming);
    if (options.bookingMount) mountBooking(document.querySelector(options.bookingMount));
    if (options.upcomingMount) mountUpcoming(document.querySelector(options.upcomingMount));
  }
  window.PrismWebsiteAppointment = { init: init, mountBooking: mountBooking, mountUpcoming: mountUpcoming, config: CONFIG };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { init(); });
  } else {
    init();
  }
})();
