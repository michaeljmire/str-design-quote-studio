const SERVICES = {
  full: {
    label: "Full Service",
    headline: "Done-for-you design, sourcing, installation, and guest readiness.",
    intro:
      "Best for owners who want the design team to carry the project from concept through on-site execution and final staging.",
    note:
      "Includes vendor and contractor coordination, procurement management, on-site installation management, professional staging, and a property handoff guide.",
    stats: [
      ["Starting fees", "$14k-$28k+"],
      ["Execution", "On-site"],
      ["Tiers", "4"]
    ],
    tiers: [
      {
        name: "Standard",
        label: "STR-ready foundation",
        price: "Starting at $14,000",
        timeline: "17-21 days",
        onsite: "7-10 days on-site",
        summary: "Full-service design for STR-ready transformations.",
        bestFor: "Owners who need a cohesive, booking-ready property without a theme-led concept.",
        highlights: [
          "Curated color palette and STR-ready furnishings",
          "Furniture, decor, and Airbnb essentials sourcing",
          "Vendor coordination, procurement tracking, installation, and staging"
        ]
      },
      {
        name: "Theme",
        label: "Cohesive branded concept",
        price: "Starting at $18,000",
        timeline: "20-24 days",
        onsite: "10-12 days on-site",
        summary: "Concept-driven design with a cohesive branded feel.",
        bestFor: "Properties that need a clear theme carried through art, furniture, decor, and accent walls.",
        highlights: [
          "Custom theme and full palette direction",
          "Themed accent walls, art, decor, and furniture styling",
          "Light fixtures assessed and swapped where needed"
        ]
      },
      {
        name: "Theme+",
        label: "Immersive upgrade",
        price: "Starting at $21,000",
        timeline: "27-30 days",
        onsite: "12-14 days on-site",
        summary: "Themed base throughout with two or more immersive spaces.",
        bestFor: "Listings that need photo-worthy moments without moving into full set-design intensity.",
        featured: true,
        highlights: [
          "One immersive bedroom plus an elevated game room",
          "Feature walls, murals, themed artwork, and branded moments",
          "Priority scheduling included"
        ]
      },
      {
        name: "Immersive",
        label: "Flagship experience",
        price: "Starting at $28,000",
        timeline: "33-36 days",
        onsite: "14+ days on-site",
        summary: "Themed base with four or more immersive spaces at full-intensity execution.",
        bestFor: "High-impact rentals built around memorable, deeply themed guest experiences.",
        highlights: [
          "Two immersive bedrooms, game room, and one living space",
          "Full 360-degree treatments and environmental storytelling",
          "Custom builds and up to five branded experience elements"
        ]
      }
    ],
    sections: [
      {
        title: "Design Concept & Direction",
        rows: [
          [
            "Overall aesthetic",
            "Curated color palette; cohesive but not themed",
            "Defined theme direction; all art and furniture call back to concept",
            "Cohesive theme direction throughout; one bedroom and garage game room elevated with murals, custom furnishings, and character elements",
            "Cohesive theme direction throughout; two bedrooms, garage game room, and one living space transformed with set-design-level builds, atmospheric lighting, and environmental storytelling"
          ],
          [
            "Color palette",
            "1-2 primary colors plus neutrals; paint-forward approach",
            "Full palette tied to theme direction",
            "Full theme palette; immersive spaces receive elevated sub-palettes",
            "Full theme palette; immersive spaces receive elevated sub-palettes"
          ]
        ]
      },
      {
        title: "Living Spaces",
        rows: [
          [
            "Main living area accent wall",
            "One paint-only accent wall in one main living area",
            "One accent wall in one main living area; wallpaper, mural, or bold paint treatment",
            "Up to two painted accent walls or wallpaper/mural feature walls; themed artwork as focal points",
            "Up to three painted accent walls or wallpaper/mural feature walls; themed artwork as focal points"
          ],
          [
            "Main living area furniture",
            "Sourced to palette",
            "Sourced to complement theme palette with cohesive styling throughout",
            "Sourced to complement theme palette with cohesive styling throughout",
            "Theme-palette furniture throughout; elevated or statement pieces if the living area is immersive"
          ],
          [
            "Main living area light fixtures",
            "Not included",
            "Assessed; swapped where needed due to existing style or condition",
            "Assessed; swapped where needed due to existing style or condition",
            "Assessed as part of overall design plan; swapped where needed due to existing style or condition"
          ]
        ]
      },
      {
        title: "Bedrooms",
        rows: [
          [
            "Accent walls",
            "Not included",
            "One painted or wallpaper accent wall per bedroom",
            "Immersive bedrooms receive one mural or wallpaper feature wall plus painted remaining walls; all other bedrooms at Theme level",
            "Immersive bedrooms receive full 360-degree wall and ceiling mural treatment; all other bedrooms at Theme level"
          ],
          [
            "Immersive bedrooms",
            "Not included",
            "Not included",
            "One included; additional bedrooms at extra cost",
            "Two included; additional bedrooms at extra cost"
          ],
          [
            "Furnishings",
            "STR-ready pieces selected to complement color palette",
            "Furniture sourced to complement theme palette throughout",
            "Theme-palette furniture throughout; immersive spaces receive elevated or statement pieces",
            "Theme-palette furniture throughout; immersive spaces receive custom or bespoke pieces that anchor the narrative"
          ],
          [
            "Light fixtures",
            "Not included",
            "Assessed; swapped where needed due to existing style or condition",
            "Assessed; swapped where needed due to existing style or condition",
            "Assessed as part of overall design plan; swapped where needed due to existing style or condition"
          ]
        ]
      },
      {
        title: "Game Room & Entertainment",
        rows: [
          [
            "Game room concept",
            "Games only; board games at minimum if no dedicated space",
            "Themed paint and accessories throughout",
            "One mural or feature wall; remaining walls and ceiling painted in theme palette",
            "Full 360-degree treatment with all walls and ceiling; mural, wallpaper, or custom paint per concept"
          ],
          [
            "Entertainment equipment",
            "Board games, card games, and basic setup",
            "Arcade machine, pool table, other games, or movie setup where space allows",
            "Full entertainment suite with arcade, projector or theater, seating, and multiple game options",
            "Full entertainment suite plus custom signage, gaming consoles, and scoped-per-property bespoke elements"
          ],
          [
            "Backyard and outdoor",
            "Functional outdoor furnishings; no dedicated design treatment",
            "Themed accessories and decor extend outdoors",
            "Styled outdoor space with branded touches cohesive with interior theme",
            "Styled outdoor space with branded touches cohesive with interior theme"
          ]
        ]
      },
      {
        title: "Finishing Details",
        rows: [
          [
            "Art and decor",
            "Curated art tied to palette",
            "Themed art and decor; all pieces connect to concept",
            "Themed art and decor; all pieces connect to concept",
            "Custom or commissioned art; branded and narrative-driven decor in every space"
          ],
          [
            "Custom or artisan pieces",
            "Not included",
            "Not included",
            "Curated sourced accent pieces to support theme in immersive spaces",
            "Custom builds in select immersive spaces plus curated themed furniture elsewhere"
          ],
          [
            "Branded experience elements",
            "Not included",
            "Not included",
            "Up to two per property in high-visibility areas",
            "Up to five per property, including custom signage, welcome kit, neon features, and photo-op moments"
          ]
        ]
      },
      {
        title: "Services Included",
        rows: [
          ["Initial consultation and discovery call", "Included", "Included", "Included", "Included"],
          ["Mood board and concept development", "Included", "Included", "Included", "Included"],
          ["Custom theme or concept design", "Not included", "Included", "Included", "Included"],
          ["Competitive listing analysis", "Included", "Included", "Included", "Included"],
          ["Furniture and decor sourcing", "Included", "Included", "Included", "Included"],
          ["Airbnb essentials sourcing", "Included", "Included", "Included", "Included"],
          ["Custom or artisan pieces", "Not included", "Not included", "Included", "Included"],
          ["Vendor and contractor coordination", "Included", "Included", "Included", "Included"],
          ["Procurement management and tracking", "Included", "Included", "Included", "Included"],
          ["On-site installation management", "Included", "Included", "Included", "Included"],
          ["Professional staging for photography", "Included", "Included", "Included", "Included"],
          ["Final prep and guest readiness", "Included", "Included", "Included", "Included"],
          ["Dedicated project manager", "Included", "Included", "Included", "Included"],
          ["Project progress tracker", "Included", "Included", "Included", "Included"],
          ["Budget tracking and reporting", "Included", "Included", "Included", "Included"],
          ["Priority scheduling", "For a fee", "For a fee", "Included", "Included"],
          ["Client expense report", "Included", "Included", "Included", "Included"],
          ["Property handoff guide", "Included", "Included", "Included", "Included"]
        ]
      }
    ]
  },
  remote: {
    label: "Remote Design",
    headline: "Design plans, floor plans, shopping lists, pricing, and links for self-execution.",
    intro:
      "Best for owners who want the design strategy and purchasing roadmap, while handling ordering, substitutions, contractors, and installation themselves.",
    note:
      "Remote Design includes a complete design plan, itemized shopping lists with pricing and purchase links, and floor plans. Once delivered, modifications and substitutions are the client's responsibility.",
    stats: [
      ["Starting fees", "$5k-$8k+"],
      ["Execution", "Client-led"],
      ["Tiers", "3"]
    ],
    tiers: [
      {
        name: "Standard",
        label: "Self-executed foundation",
        price: "Starting at $5,000",
        timeline: "7-10 days",
        onsite: "Remote delivery",
        summary: "Complete design plan with shopping lists, pricing, and floor plans.",
        bestFor: "Owners who want a polished, cohesive property plan they can execute themselves.",
        highlights: [
          "Palette-led design plan and shopping lists",
          "Floor plans and pricing provided",
          "Essentials checklist for client purchasing"
        ]
      },
      {
        name: "Theme",
        label: "Self-executed theme",
        price: "Starting at $7,000",
        timeline: "10-12 days",
        onsite: "Remote delivery",
        summary: "Themed design plan with curated shopping lists, pricing, and floor plans.",
        bestFor: "Owners who can execute locally but want a stronger themed concept.",
        highlights: [
          "Custom theme direction and full palette",
          "Themed game room and outdoor accessories specified",
          "Paint, decor, layout, and purchase links included"
        ]
      },
      {
        name: "Theme+",
        label: "Remote immersive plan",
        price: "Starting at $8,000",
        timeline: "12-14 days",
        onsite: "Remote delivery",
        summary: "Themed design plan with two or more immersive spaces for self-execution.",
        bestFor: "DIY-capable teams creating a more memorable property with immersive focal points.",
        featured: true,
        highlights: [
          "One immersive bedroom and game room design",
          "Feature wall and themed signage recommendations",
          "Priority scheduling included"
        ]
      }
    ],
    sections: [
      {
        title: "Design Concept & Direction",
        rows: [
          [
            "Overall aesthetic",
            "Curated color palette; cohesive but not themed",
            "Defined theme direction; all art and furniture call back to concept",
            "Cohesive theme direction throughout; one bedroom and garage game room elevated with murals, custom furnishings, and character elements"
          ],
          [
            "Color palette",
            "1-2 primary colors plus neutrals; paint-forward approach",
            "Full palette tied to theme direction",
            "Full theme palette; immersive spaces receive elevated sub-palettes"
          ]
        ]
      },
      {
        title: "Living Spaces",
        rows: [
          [
            "Main living area accent wall",
            "One paint-only accent wall in one main living area",
            "One accent wall in one main living area; wallpaper, mural, or bold paint treatment",
            "Up to two painted accent walls or wallpaper/mural feature walls; themed artwork as focal points"
          ],
          [
            "Main living area furniture",
            "Specified to palette; shopping list with links and pricing provided",
            "Specified to complement theme palette; shopping list with links and pricing provided",
            "Specified to complement theme palette; shopping list with links and pricing provided"
          ],
          [
            "Main living area light fixtures",
            "Not included",
            "Recommendations provided where existing conflicts with theme",
            "Recommendations provided where existing conflicts with theme"
          ]
        ]
      },
      {
        title: "Bedrooms",
        rows: [
          [
            "Accent walls",
            "Not included",
            "One painted or wallpaper accent wall per bedroom",
            "Immersive bedrooms receive one mural or wallpaper feature wall plus painted remaining walls; all other bedrooms at Theme level"
          ],
          [
            "Immersive bedrooms",
            "Not included",
            "Not included",
            "One included; additional bedrooms at extra cost"
          ],
          [
            "Furnishings",
            "Specified to complement color palette; shopping list with links and pricing",
            "Specified to complement theme palette; shopping list provided",
            "Theme-palette pieces specified; immersive spaces receive elevated selections; shopping list provided"
          ],
          [
            "Light fixtures",
            "Not included",
            "Recommendations provided where existing conflicts with theme",
            "Recommendations provided where existing conflicts with theme"
          ]
        ]
      },
      {
        title: "Game Room & Entertainment",
        rows: [
          [
            "Game room concept",
            "Games only; board games at minimum if no dedicated space",
            "Themed game room design plan with paint colors, accessories, and layout specified",
            "Immersive game room design with mural or feature wall, themed accessories, and layout specified"
          ],
          [
            "Entertainment equipment",
            "Recommendations for board games and card games; basic setup guide",
            "Recommendations for arcade, pool table, games, or movie setup; shopping list with links provided",
            "Full entertainment suite recommendations with shopping list and links; themed signage and accessories specified"
          ],
          [
            "Backyard and outdoor",
            "Functional outdoor layout recommendations; no dedicated design treatment",
            "Themed outdoor accessories and decor specified; shopping list provided",
            "Styled outdoor space design with themed elements; shopping list and layout provided"
          ]
        ]
      },
      {
        title: "Finishing Details",
        rows: [
          ["Art and decor", "Curated art tied to palette", "Themed art and decor; all pieces connect to concept", "Themed art and decor; all pieces connect to concept"],
          ["Custom or artisan pieces", "Not included", "Not included", "Curated sourced accent pieces specified with purchase links"],
          ["Branded experience elements", "Not included", "Not included", "Up to two per property in high-visibility areas"]
        ]
      },
      {
        title: "Services Included",
        rows: [
          ["Initial consultation and discovery call", "Included", "Included", "Included"],
          ["Mood board and concept development", "Included", "Included", "Included"],
          ["Custom theme or concept design", "Not included", "Included", "Included"],
          ["Competitive listing analysis", "Included", "Included", "Included"],
          ["Furniture and decor sourcing", "Shopping list with links and pricing; client handles purchasing", "Shopping list with links and pricing; client handles purchasing", "Shopping list with links and pricing; client handles purchasing"],
          ["Airbnb essentials sourcing", "Essentials checklist provided; client handles purchasing", "Essentials checklist provided; client handles purchasing", "Essentials checklist provided; client handles purchasing"],
          ["Custom or artisan pieces", "Not included", "Not included", "Specified in plan; client handles purchasing"],
          ["Vendor and contractor coordination", "Not included", "Not included", "Not included"],
          ["Procurement management and tracking", "Not included", "Not included", "Not included"],
          ["On-site installation management", "Not included", "Not included", "Not included"],
          ["Professional staging for photography", "Not included", "Not included", "Not included"],
          ["Final prep and guest readiness", "Not included", "Not included", "Not included"],
          ["Dedicated project manager", "Included", "Included", "Included"],
          ["Project progress tracker", "Included", "Included", "Included"],
          ["Budget tracking and reporting", "Included", "Included", "Included"],
          ["Priority scheduling", "For a fee", "For a fee", "Included"],
          ["Client expense report", "Included", "Included", "Included"],
          ["Design handoff guide", "Included", "Included", "Included"]
        ]
      }
    ]
  },
  refresh: {
    label: "Design Refresh",
    headline: "A targeted upgrade path for existing furnished short-term rentals.",
    intro:
      "Best for owners with an already furnished property that needs stronger cohesion, better styling, and selective replacements.",
    note:
      "Works with existing furniture wherever possible. Select replacements may be recommended to align with the theme concept and maximize booking potential. Furniture removal is not included.",
    stats: [
      ["Starting fees", "$14k-$18k+"],
      ["Execution", "On-site"],
      ["Tiers", "2"]
    ],
    tiers: [
      {
        name: "Standard",
        label: "Refresh and restyle",
        price: "Starting at $14,000",
        timeline: "17-21 days",
        onsite: "7-10 days on-site",
        summary: "Design refresh for existing furnished properties with updated palette and styling.",
        bestFor: "Owners who want a furnished property to feel more cohesive and guest-ready.",
        highlights: [
          "Existing furniture assessed and retained where possible",
          "Updated palette, accent pieces, art, and textiles",
          "On-site installation, staging, and handoff guide"
        ]
      },
      {
        name: "Theme",
        label: "Themed refresh",
        price: "Starting at $18,000",
        timeline: "20-24 days",
        onsite: "10-12 days on-site",
        summary: "Themed design refresh layered onto existing furnishings.",
        bestFor: "Furnished properties that need a more cohesive branded concept without immersive rooms.",
        featured: true,
        highlights: [
          "Theme direction layered over existing setup",
          "Accent walls, themed decor, and select furnishing swaps",
          "Vendor coordination, procurement tracking, installation, and staging"
        ]
      }
    ],
    sections: [
      {
        title: "Design Concept & Direction",
        rows: [
          [
            "Overall aesthetic",
            "Updated color palette and styling; cohesive but not themed",
            "Defined theme direction layered over existing setup; art, decor, and select furnishing swaps call back to concept"
          ],
          ["Color palette", "1-2 primary colors plus neutrals; paint-forward approach", "Full palette tied to theme direction"]
        ]
      },
      {
        title: "Living Spaces",
        rows: [
          [
            "Main living area accent wall",
            "One paint-only accent wall in one main living area",
            "One accent wall in one main living area; wallpaper, mural, or bold paint treatment"
          ],
          [
            "Main living area furniture",
            "Existing furniture assessed; replacements where condition or style warrants; accent pieces swapped or added to match updated palette",
            "Existing furniture assessed; select swaps and accent additions to complement theme; replacements where condition or style warrants"
          ],
          ["Main living area light fixtures", "Not included", "Assessed; swapped where needed due to existing style or condition"]
        ]
      },
      {
        title: "Bedrooms",
        rows: [
          ["Accent walls", "Not included", "One painted or wallpaper accent wall per bedroom"],
          ["Immersive bedrooms", "Not included", "Not included"],
          [
            "Furnishings",
            "Existing furniture retained where possible; replacements where condition or style warrants; accent pieces and textiles updated to match palette",
            "Existing furniture retained where possible; replacements where condition or style warrants; select swaps and themed textiles to complement concept"
          ],
          ["Light fixtures", "Not included", "Assessed; swapped where needed due to existing style or condition"]
        ]
      },
      {
        title: "Game Room & Entertainment",
        rows: [
          ["Game room concept", "Games only; board games at minimum if no dedicated space", "Themed paint and accessories throughout"],
          [
            "Entertainment equipment",
            "Existing games assessed; board games added if none present",
            "Existing equipment retained where possible; replacements where condition or style warrants; themed accessories added"
          ],
          [
            "Backyard and outdoor",
            "No dedicated design treatment; functional pieces assessed and retained where possible; replacements where condition or style warrants",
            "Existing furniture retained where possible; replacements where condition or style warrants; themed accessories and decor layered into existing outdoor setup"
          ]
        ]
      },
      {
        title: "Finishing Details",
        rows: [
          ["Art and decor", "Curated art tied to palette", "Themed art and decor; all pieces connect to concept"],
          ["Custom or artisan pieces", "Not included", "Not included"],
          ["Branded experience elements", "Not included", "Not included"]
        ]
      },
      {
        title: "Services Included",
        rows: [
          ["Initial consultation and discovery call", "Included", "Included"],
          ["Mood board and concept development", "Included", "Included"],
          ["Custom theme or concept design", "Not included", "Included"],
          ["Competitive listing analysis", "Included", "Included"],
          ["Furniture and decor sourcing", "Included", "Included"],
          ["Airbnb essentials sourcing", "Included", "Included"],
          ["Custom or artisan pieces", "Not included", "Not included"],
          ["Vendor and contractor coordination", "Included", "Included"],
          ["Procurement management and tracking", "Included", "Included"],
          ["On-site installation management", "Included", "Included"],
          ["Professional staging for photography", "Included", "Included"],
          ["Final prep and guest readiness", "Included", "Included"],
          ["Dedicated project manager", "Included", "Included"],
          ["Project progress tracker", "Included", "Included"],
          ["Budget tracking and reporting", "Included", "Included"],
          ["Priority scheduling", "For a fee", "For a fee"],
          ["Client expense report", "Included", "Included"],
          ["Property handoff guide", "Included", "Included"]
        ]
      }
    ]
  }
};

const SERVICE_MATRIX = [
  {
    feature: "Best fit",
    full: "Owners who want the team to manage design, purchasing, coordination, install, staging, and handoff.",
    remote: "Owners who want a polished plan and shopping roadmap while managing execution themselves.",
    refresh: "Owners with existing furnishings who need a tighter palette, stronger styling, and selective swaps."
  },
  {
    feature: "Execution model",
    full: "Full-service, on-site transformation.",
    remote: "Remote design delivery for client-led execution.",
    refresh: "On-site refresh layered over an existing furnished property."
  },
  {
    feature: "On-site installation",
    full: "Included",
    remote: "Not included",
    refresh: "Included"
  },
  {
    feature: "Procurement management",
    full: "Included",
    remote: "Not included",
    refresh: "Included"
  },
  {
    feature: "Starting design fees",
    full: "$14,000-$28,000+",
    remote: "$5,000-$8,000+",
    refresh: "$14,000-$18,000+"
  },
  {
    feature: "Tiers",
    full: "Standard, Theme, Theme+, Immersive",
    remote: "Standard, Theme, Theme+",
    refresh: "Standard, Theme"
  }
];

let activeServiceId = getHashService() || "full";

function getHashService() {
  const id = window.location.hash.replace("#", "");
  return SERVICES[id] ? id : null;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderValue(value) {
  const safe = escapeHtml(value);
  const normalized = String(value).toLowerCase();
  if (normalized === "included") {
    return `<span class="value-pill value-included">Included</span>`;
  }
  if (normalized === "not included") {
    return `<span class="value-pill value-muted">Not included</span>`;
  }
  if (normalized === "for a fee") {
    return `<span class="value-pill value-optional">For a fee</span>`;
  }
  return safe;
}

function renderServiceTabs() {
  const tabs = document.querySelector("[data-service-tabs]");
  tabs.innerHTML = Object.entries(SERVICES)
    .map(([id, service]) => {
      const tierText = `${service.tiers.length} tier${service.tiers.length === 1 ? "" : "s"}`;
      return `
        <button
          class="service-tab"
          type="button"
          role="tab"
          aria-selected="${id === activeServiceId}"
          data-service-id="${id}"
        >
          ${escapeHtml(service.label)} <span class="mini-label">${tierText}</span>
        </button>
      `;
    })
    .join("");

  tabs.querySelectorAll("[data-service-id]").forEach((button) => {
    button.addEventListener("click", () => setActiveService(button.dataset.serviceId));
  });
}

function setActiveService(id) {
  if (!SERVICES[id]) return;
  activeServiceId = id;
  history.replaceState(null, "", `#${id}`);
  renderServiceTabs();
  renderActivePath();
}

function renderActivePath() {
  const service = SERVICES[activeServiceId];
  const mount = document.querySelector("[data-active-path]");
  mount.innerHTML = `
    <article class="path-hero">
      <div class="path-copy">
        <p class="eyebrow">${escapeHtml(service.label)}</p>
        <h2>${escapeHtml(service.headline)}</h2>
        <p>${escapeHtml(service.intro)}</p>
        <div class="path-summary-list" aria-label="${escapeHtml(service.label)} summary">
          ${service.stats
            .map(([label, value]) => `
              <div>
                <span class="mini-label">${escapeHtml(label)}</span>
                <strong>${escapeHtml(value)}</strong>
              </div>
            `)
            .join("")}
        </div>
      </div>
      <aside class="path-note">
        <span class="table-label">Important Scope Note</span>
        <p>${escapeHtml(service.note)}</p>
      </aside>
    </article>

    <div class="tier-grid">
      ${service.tiers.map(renderTierCard).join("")}
    </div>

    <div class="comparison-wrap">
      ${service.sections.map((section, index) => renderComparisonSection(service, section, index)).join("")}
    </div>
  `;
}

function renderTierCard(tier) {
  return `
    <article class="tier-card${tier.featured ? " is-featured" : ""}">
      <span class="tier-label">${escapeHtml(tier.label)}</span>
      <h3>${escapeHtml(tier.name)}</h3>
      <div class="tier-price">${escapeHtml(tier.price)}</div>
      <p>${escapeHtml(tier.summary)}</p>
      <div class="tier-meta">
        <span>${escapeHtml(tier.timeline)}</span>
        <span>${escapeHtml(tier.onsite)}</span>
      </div>
      <p><strong>Best for:</strong> ${escapeHtml(tier.bestFor)}</p>
      <ul class="tier-highlights">
        ${tier.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}
      </ul>
    </article>
  `;
}

function renderComparisonSection(service, section, index) {
  const headers = service.tiers.map((tier) => `<div>${escapeHtml(tier.name)}</div>`).join("");
  return `
    <section class="comparison-section">
      <details ${index < 6 ? "open" : ""}>
        <summary>
          <span>${escapeHtml(section.title)}</span>
          <span class="summary-icon" aria-hidden="true">+</span>
        </summary>
        <div class="comparison-table" style="--tier-count: ${service.tiers.length}">
          <div class="comparison-header">
            <div>Feature</div>
            ${headers}
          </div>
          ${section.rows
            .map((row) => {
              const [feature, ...values] = row;
              return `
                <div class="comparison-row">
                  <div class="comparison-feature">${escapeHtml(feature)}</div>
                  ${values
                    .map((value, cellIndex) => `
                      <div class="comparison-cell">
                        <span class="cell-tier-label">${escapeHtml(service.tiers[cellIndex].name)}</span>
                        <span>${renderValue(value)}</span>
                      </div>
                    `)
                    .join("")}
                </div>
              `;
            })
            .join("")}
        </div>
      </details>
    </section>
  `;
}

function renderServiceMatrix() {
  const mount = document.querySelector("[data-service-matrix]");
  mount.innerHTML = `
    <div class="matrix-row matrix-head">
      <div>Service path</div>
      <div>Full Service</div>
      <div>Remote Design</div>
      <div>Design Refresh</div>
    </div>
    ${SERVICE_MATRIX.map((row) => `
      <div class="matrix-row">
        <div class="matrix-feature">${escapeHtml(row.feature)}</div>
        <div class="matrix-cell">${renderValue(row.full)}</div>
        <div class="matrix-cell">${renderValue(row.remote)}</div>
        <div class="matrix-cell">${renderValue(row.refresh)}</div>
      </div>
    `).join("")}
  `;
}

function bindJumpLinks() {
  document.querySelectorAll("[data-service-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setActiveService(link.dataset.serviceJump);
      document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
    });
  });
}

renderServiceTabs();
renderActivePath();
renderServiceMatrix();
bindJumpLinks();

window.addEventListener("hashchange", () => {
  const next = getHashService();
  if (next && next !== activeServiceId) {
    activeServiceId = next;
    renderServiceTabs();
    renderActivePath();
  }
});
