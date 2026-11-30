// Public invitations supplied by the project team. Never collect Firebase credentials here.
export const appInvitations = [
  {
    key: "company",
    technology: "Kotlin",
    icon: "directions_bus",
    url: "https://appdistribution.firebase.dev/i/c0109df770305a94",
  },
  {
    key: "passenger",
    technology: "Flutter",
    icon: "person",
    url: "https://appdistribution.firebase.dev/i/3f79c2e7ac747a64",
  },
];

export function renderAppAccess(t) {
  return `<div class="contact-intro"><h2 id="contact-title">${t.title}</h2><p>${t.intro}</p></div>
    <div class="grid two app-options">${appInvitations
      .map((app) => {
        const copy = t[app.key];
        return `<article class="card app-access-card" aria-labelledby="app-${app.key}-title">
        <div class="app-card-top"><span class="icon-box"><span class="icon" aria-hidden="true">${app.icon}</span></span><span class="app-technology">${app.technology}</span></div>
        <p class="app-audience">${copy.audience}</p><h3 id="app-${app.key}-title">${copy.title}</h3><p>${copy.description}</p>
        <ul>${copy.features.map((feature) => `<li><span class="icon" aria-hidden="true">check_circle</span><span>${feature}</span></li>`).join("")}</ul>
        <a class="button primary app-invitation" data-app="${app.key}" href="${app.url}" target="_blank" rel="noopener noreferrer" aria-describedby="distribution-note">${copy.action}<span class="icon" aria-hidden="true">open_in_new</span></a>
      </article>`;
      })
      .join(
        "",
      )}</div><p class="distribution-note" id="distribution-note">${t.note}</p>`;
}
