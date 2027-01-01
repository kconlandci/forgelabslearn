// Links to the full kits. This is the only place to change them.
// Empty "" = the page shows "Coming soon".
// When a kit is live, paste its full link, for example:
//   "sy0-801": "https://itcareers.gumroad.com/l/...",
const KITS = {
  "help-desk": "",       // Help Desk Job Kit
  "soc": "",             // SOC Analyst Job Kit
  "network": "",         // Network Troubleshooting Job Kit
  "sysadmin": "",        // Junior Sysadmin Job Kit
  "cloud-support": "",   // Cloud Support Job Kit
  "grc": "",             // GRC Analyst Job Kit
  "log-search": "",      // Security Log Search Practice
  "interview": "",       // Cybersecurity Interview Kit
  "sy0-801": "",         // SY0-801 Study Kit
  "cs0-004": "",         // CS0-004 Study Kit
  "cy0-001": "",         // CY0-001 Study Kit
  "xk0-006": "",         // XK0-006 Study Kit
  "clf-c02": "",         // CLF-C02 Study Kit
};

document.querySelectorAll("[data-kit]").forEach(el => {
  const url = KITS[el.dataset.kit];
  if (!url) return;
  const a = document.createElement("a");
  a.href = url;
  a.textContent = "See the kit →";
  a.setAttribute("aria-label", "See the kit: " + el.dataset.name);
  el.replaceChildren(a);
});
