const credentials = window.certificationData;
const categoryFilter = document.querySelector("#category-filter");
const issuerFilter = document.querySelector("#issuer-filter");
const searchInput = document.querySelector("#credential-search");
const sortFilter = document.querySelector("#sort-filter");
const allCredentials = document.querySelector("#all-credentials");
const featuredCredentials = document.querySelector("#featured-credentials");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const filters = document.querySelector("#credential-filters");
const modal = document.querySelector("#certificate-modal");
const modalTitle = document.querySelector("#certificate-modal-title");
const modalImage = document.querySelector("#certificate-modal-image");
const iconsUrl = new URL("../assets/images/icons.svg", document.currentScript.src).href;

const learningTypes = new Set([
  "Course Completion",
  "Course / Certificate",
  "Bootcamp",
  "Student Expert Credential",
  "Professional Certificate"
]);
const featuredOrder = [
  "microsoft-security-essentials",
  "fortinet-nse-3",
  "fortinet-nse-2",
  "palo-alto-cybersecurity-practitioner",
  "fortinet-nse-1",
  "kaspersky-secure-mail-gateway",
  "kaspersky-sd-wan",
  "aviatrix-multicloud-network-associate",
  "harvard-cs50-cybersecurity"
];

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}-01T12:00:00Z`));
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

function addActionLink(container, href, label, external) {
  const link = createElement("a", "credential-action", label);
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  icon.setAttribute("class", "icon-svg");
  icon.setAttribute("aria-hidden", "true");
  use.setAttribute("href", `${iconsUrl}#icon-external-link`);
  icon.append(use);
  link.append(icon);
  link.href = href;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  container.append(link);
}

function openImagePreview(path, title) {
  modalTitle.textContent = title;
  modalImage.src = path;
  modalImage.alt = `Certificate image for ${title}`;
  modal.showModal();
}

function createCredentialCard(credential, index) {
  const card = createElement("article", `content-card credential-card${credential.featured ? " is-featured" : ""}`);
  card.dataset.credentialId = credential.id;

  const top = createElement("div", "credential-card-top");
  top.append(
    createElement("span", "issuer-badge", credential.issuer),
    createElement("span", "credential-number", String(index + 1).padStart(2, "0"))
  );
  card.append(top);

  const title = createElement("h3", "", credential.title);
  card.append(title);
  card.append(createElement("p", "credential-issuer", credential.issuer));

  const dates = createElement("dl", "credential-dates");
  const issueDate = createElement("div", "credential-date");
  issueDate.append(
    createElement("dt", "", "Issued"),
    createElement("dd", "", formatDate(credential.issueDate))
  );
  dates.append(issueDate);
  if (credential.expiryDate) {
    const expiryDate = createElement("div", "credential-date");
    expiryDate.append(
      createElement("dt", "", "Expires"),
      createElement("dd", "", formatDate(credential.expiryDate))
    );
    dates.append(expiryDate);
  }
  card.append(dates);

  if (credential.description) {
    card.append(createElement("p", "credential-description", credential.description));
  }

  const badges = createElement("div", "credential-badges");
  badges.append(
    createElement("span", "credential-type", credential.credentialType),
    createElement("span", "credential-category", credential.category)
  );
  card.append(badges);

  if (credential.credentialId) {
    const details = createElement("details", "credential-id");
    details.append(createElement("summary", "", "Credential ID"));
    details.append(createElement("code", "", credential.credentialId));
    card.append(details);
  }

  const actions = createElement("div", "credential-actions");
  if (credential.certificateFile) {
    const file = credential.certificateFile;
    if (/\.pdf$/i.test(file)) {
      addActionLink(actions, file, "View Certificate", true);
    } else if (/\.(png|jpe?g|gif|webp|svg)$/i.test(file)) {
      const preview = createElement("button", "credential-action", "View Certificate");
      preview.type = "button";
      preview.addEventListener("click", () => openImagePreview(file, credential.title));
      actions.append(preview);
    }
  }
  if (credential.credentialUrl) {
    addActionLink(actions, credential.credentialUrl, "Verify Credential", true);
  }
  if (actions.childElementCount) card.append(actions);
  return card;
}

function renderStats() {
  const stats = [
    ["Total Credentials", credentials.length],
    ["Cybersecurity & Network Security", credentials.filter(item => item.category === "Cybersecurity & Network Security").length],
    ["Networking & Infrastructure", credentials.filter(item => item.category === "Networking & Infrastructure").length],
    ["Professional Learning", credentials.filter(item => learningTypes.has(item.credentialType)).length]
  ];
  const container = document.querySelector("#credential-stats");
  stats.forEach(([label, value]) => {
    const stat = createElement("div", "stat-card");
    stat.append(
      createElement("strong", "stat-value", String(value)),
      createElement("span", "stat-label", label)
    );
    container.append(stat);
  });
}

function populateIssuerFilter() {
  const issuers = [...new Set(credentials.map(item => item.issuer))]
    .sort((first, second) => first.localeCompare(second));
  issuers.forEach(issuer => {
    issuerFilter.append(createElement("option", "", issuer));
  });
}

function renderFeatured() {
  credentials
    .filter(item => item.featured)
    .sort((first, second) => featuredOrder.indexOf(first.id) - featuredOrder.indexOf(second.id))
    .forEach((credential, index) => {
      featuredCredentials.append(createCredentialCard(credential, index));
    });
}

function renderCredentials() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();
  const category = categoryFilter.value;
  const issuer = issuerFilter.value;
  const direction = sortFilter.value;

  const filtered = credentials
    .map((credential, index) => ({ credential, index }))
    .filter(({ credential }) => {
      const matchesSearch = !searchTerm ||
        credential.title.toLocaleLowerCase().includes(searchTerm) ||
        credential.issuer.toLocaleLowerCase().includes(searchTerm);
      return matchesSearch &&
        (!category || credential.category === category) &&
        (!issuer || credential.issuer === issuer);
    })
    .sort((first, second) => {
      const dateOrder = first.credential.issueDate.localeCompare(second.credential.issueDate);
      return direction === "oldest"
        ? dateOrder || first.index - second.index
        : -dateOrder || first.index - second.index;
    });

  allCredentials.replaceChildren();
  filtered.forEach(({ credential, index }) => {
    allCredentials.append(createCredentialCard(credential, index));
  });
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "credential" : "credentials"} found`;
  emptyState.hidden = filtered.length > 0;
}

if (!Array.isArray(credentials)) {
  throw new Error("Certification data failed to load.");
}

renderStats();
populateIssuerFilter();
renderFeatured();
renderCredentials();

searchInput.addEventListener("input", renderCredentials);
categoryFilter.addEventListener("change", renderCredentials);
issuerFilter.addEventListener("change", renderCredentials);
sortFilter.addEventListener("change", renderCredentials);
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", () => requestAnimationFrame(renderCredentials));
document.querySelector("#empty-clear").addEventListener("click", () => filters.reset());
document.querySelector("#certificate-modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
