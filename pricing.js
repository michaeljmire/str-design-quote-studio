const PRICING_DATABASE = {
  schemaVersion: "sheet-2026-05-14",
  sourceSpreadsheetId: "1acHv4uVMamO-t7C2JqmFtDBCFff5AU5aDGDVW6hJsYE",
  tiers: ["standard", "theme", "themePlus", "immersive"],
  assumptions: {
    design: {
      designerRateStandard: 1.3,
      designerRateLeadTheme: 1.3,
      designerRateSupportImmersive: 1.2,
      backyardPayIncludedInMinimum: 250,
      garagePayStandard: 250,
      garagePayTheme: 400,
      themeSurchargeRate: 0.25,
      themeSurchargeMinimum: 500,
      immersivePremiumPerBedroom: 200,
      immersivePremiumPerLivingSpace: 650,
      immersivePremiumGarageUpgrade: 650,
      immersivePremiumBackyard: 200,
      themePlusPremiumPerBedroom: 150,
      themePlusPremiumPerLivingSpace: 500,
      themePlusPremiumGarageUpgrade: 500,
      themePlusPremiumBackyard: 200,
      designerMinimumStandard: 3000,
      designerMinimumThemed: 3500,
      targetMargins: {
        standard: 0.55,
        theme: 0.6,
        themePlus: 0.65,
        immersive: 0.55
      },
      sqftFloors: [
        { max: 1999.999, fee: 14000 },
        { max: 2399.999, fee: 15000 },
        { max: 2999.999, fee: 16000 },
        { max: 3999.999, fee: 17000 },
        { max: Infinity, fee: 18000 }
      ],
      tierAddOns: [
        { max: 2999.999, theme: 4000, themePlus: 6000, immersive: 9000 },
        { max: 3999.999, theme: 5000, themePlus: 7500, immersive: 11000 },
        { max: Infinity, theme: 6000, themePlus: 9000, immersive: 13000 }
      ]
    },
    travel: {
      daysOnSite: { standard: 10, theme: 12, themePlus: 14, immersive: 20 },
      localPerDiemPerDay: 25,
      localRentalCarPerDay: 50,
      flightRoundTrip: 800,
      hotelFlat: 200,
      travelPerDiemPerDay: 50,
      travelRentalCarPerDay: 50,
      twoDesignerFlightsEach: 800,
      twoDesignerHotelShared: 200,
      twoDesignerPerDiemEach: 50,
      twoDesignerRentalCarPerDay: 50
    },
    furniture: {
      baseRatePerSqft: 10,
      baseMinimum: 19000,
      themeAddOnRatePerSqft: 2.7,
      bedroomAdderAboveFour: 1000,
      sleepSpaceAdderAboveDoubleBedCount: 500,
      simpleBackyard: 2500,
      poolAddOn: 1000,
      largeBackyardAddOn: 1500,
      garageStandard: 2500,
      garageTheme: 4000,
      garageImmersive: 8000,
      dumpsterStandard: 500,
      dumpsterLarge: 800,
      physicalFurnitureShare: 0.65,
      immersiveRooms: {
        themePlusBedroom: 900,
        immersiveBedroom: 1250,
        themePlusLivingSpacePerSqft: 6.5,
        immersiveLivingSpacePerSqft: 11,
        themePlusBackyard: 1000,
        immersiveBackyard: 1000
      }
    },
    remote: {
      fees: {
        standard: [5000, 6000, 7500],
        theme: [7000, 8000, 10000],
        themePlus: [8000, 9000, 11000]
      },
      designerPay: {
        standard: [1500, 1800, 2250],
        theme: [2000, 2500, 3000],
        themePlus: [2400, 2700, 3300]
      },
      sizeLabels: ["Small", "Medium", "Large"],
      timelines: {
        standard: "7-10 days",
        theme: "10-12 days",
        themePlus: "12-14 days"
      }
    },
    timelines: {
      standard: "17-21 days",
      theme: "20-24 days",
      themePlus: "27-30 days",
      immersive: "33-36 days"
    },
    onsiteRanges: {
      standard: "7-10 days",
      theme: "10-12 days",
      themePlus: "12-14 days",
      immersive: "14+ days"
    }
  }
};

const TIER_META = {
  standard: { label: "Standard", shortLabel: "Standard" },
  theme: { label: "Theme", shortLabel: "Theme" },
  themePlus: { label: "Theme Plus", shortLabel: "Theme+" },
  immersive: { label: "Immersive", shortLabel: "Immersive" }
};

const GOAL_META = {
  launch: "Launch a new STR",
  raiseAdr: "Raise nightly rate",
  differentiate: "Create a standout themed listing",
  refresh: "Refresh an existing furnished property"
};

const LAUNCH_META = {
  standard: "Flexible timing",
  soon: "4-6 weeks",
  rush: "ASAP / rush path"
};

const FULFILLMENT_META = {
  delivery: {
    diy: "Client receives packages",
    receiving: "Receiving support",
    consolidated: "Consolidated delivery"
  },
  install: {
    diy: "Client-led install",
    guided: "Guided install support",
    whiteGlove: "White glove install"
  },
  photo: {
    diy: "Client handles photos",
    pro: "Professional photography",
    launch: "Photography + launch staging"
  }
};

const STORAGE_KEY = "strPricingQuoteRecordsV1";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function mround(value, multiple) {
  if (!multiple) return value;
  return Math.round(value / multiple) * multiple;
}

function money(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function number(value, digits = 0) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits
  }).format(value);
}

function percent(value) {
  return `${Math.round(value * 100)}%`;
}

function months(value) {
  if (!Number.isFinite(value) || value <= 0) return "N/A";
  if (value < 1) return "< 1 mo";
  return `${number(value, 1)} mo`;
}

function getBaseFloor(sqft) {
  return PRICING_DATABASE.assumptions.design.sqftFloors.find((range) => sqft <= range.max).fee;
}

function getTierAddOn(sqft, tier) {
  if (tier === "standard") return 0;
  const range = PRICING_DATABASE.assumptions.design.tierAddOns.find((item) => sqft <= item.max);
  return range[tier] || 0;
}

function remoteSizeIndex(inputs) {
  const bedroomSize = inputs.bedrooms <= 3 ? 0 : inputs.bedrooms <= 5 ? 1 : 2;
  const sqftSize = inputs.sqft < 2000 ? 0 : inputs.sqft <= 3500 ? 1 : 2;
  return Math.max(bedroomSize, sqftSize);
}

function travelTotals() {
  const a = PRICING_DATABASE.assumptions;
  const result = {};
  PRICING_DATABASE.tiers.forEach((tier) => {
    const days = a.travel.daysOnSite[tier];
    result[tier] = {
      local: days * (a.travel.localPerDiemPerDay + a.travel.localRentalCarPerDay),
      single:
        a.travel.flightRoundTrip +
        a.travel.hotelFlat +
        days * (a.travel.travelPerDiemPerDay + a.travel.travelRentalCarPerDay),
      twoDesigner:
        2 * a.travel.twoDesignerFlightsEach +
        a.travel.twoDesignerHotelShared +
        a.travel.daysOnSite.immersive *
          (2 * a.travel.twoDesignerPerDiemEach + a.travel.twoDesignerRentalCarPerDay)
    };
  });
  return result;
}

function designBreakdown(inputs, tier) {
  const a = PRICING_DATABASE.assumptions;
  const remote = inputs.serviceMode === "remote";

  if (remote && tier === "immersive") {
    return null;
  }

  if (remote) {
    const sizeIndex = remoteSizeIndex(inputs);
    const designerCost = a.remote.designerPay[tier][sizeIndex];
    const fee = a.remote.fees[tier][sizeIndex];
    return {
      recommendedFee: fee,
      designerCost,
      travelCost: 0,
      totalDesignerAndTravel: designerCost,
      costBasedFee: 0,
      tierFloor: fee,
      impliedMargin: fee > 0 ? 1 - designerCost / fee : 0,
      feeDriver: `${a.remote.sizeLabels[sizeIndex]} remote flat fee`,
      daysOnSite: "No on-site install",
      timeline: a.remote.timelines[tier],
      lines: [
        ["Remote size bracket", a.remote.sizeLabels[sizeIndex]],
        ["Remote designer pay", designerCost],
        ["Travel cost", 0],
        ["Remote flat fee", fee],
        ["Recommended design fee", fee]
      ]
    };
  }

  const d = a.design;
  const travels = travelTotals();
  const leadRate = tier === "standard" ? d.designerRateStandard : d.designerRateLeadTheme;
  const leadSqftPay = inputs.sqft * leadRate + d.backyardPayIncludedInMinimum;
  const supportSqftPay =
    tier === "immersive" ? inputs.sqft * d.designerRateSupportImmersive + d.backyardPayIncludedInMinimum : 0;
  const themeSurcharge = tier === "standard" ? 0 : Math.max(inputs.sqft * d.themeSurchargeRate, d.themeSurchargeMinimum);
  const supportThemeSurcharge = tier === "immersive" ? themeSurcharge : 0;
  const selectedLivingSpaces =
    Number(inputs.immersiveLoft) + Number(inputs.immersiveLiving) + Number(inputs.immersiveDining);

  const garageBasePay = (() => {
    if (!inputs.garage) return 0;
    if (tier === "standard") return d.garagePayStandard;
    if (tier === "theme") return d.garagePayTheme;
    return inputs.immersiveGarage ? 0 : d.garagePayTheme;
  })();

  const themePlusPremiums =
    tier === "themePlus"
      ? {
          bedrooms: inputs.immersiveBedrooms * d.themePlusPremiumPerBedroom,
          livingSpaces: selectedLivingSpaces * d.themePlusPremiumPerLivingSpace,
          garage: inputs.immersiveGarage ? d.themePlusPremiumGarageUpgrade : 0,
          backyard: inputs.immersiveBackyard ? d.themePlusPremiumBackyard : 0
        }
      : { bedrooms: 0, livingSpaces: 0, garage: 0, backyard: 0 };

  const immersivePremiums =
    tier === "immersive"
      ? {
          bedrooms: inputs.immersiveBedrooms * d.immersivePremiumPerBedroom,
          livingSpaces: selectedLivingSpaces * d.immersivePremiumPerLivingSpace,
          garage: inputs.immersiveGarage ? d.immersivePremiumGarageUpgrade : 0,
          backyard: inputs.immersiveBackyard ? d.immersivePremiumBackyard : 0
        }
      : { bedrooms: 0, livingSpaces: 0, garage: 0, backyard: 0 };

  let designerCost = 0;
  if (tier === "standard") {
    designerCost = Math.max(d.designerMinimumStandard, leadSqftPay) + garageBasePay;
  } else if (tier === "theme") {
    designerCost = Math.max(d.designerMinimumThemed, leadSqftPay + themeSurcharge) + garageBasePay;
  } else if (tier === "themePlus") {
    designerCost =
      Math.max(d.designerMinimumThemed, leadSqftPay + themeSurcharge) +
      garageBasePay +
      themePlusPremiums.bedrooms +
      themePlusPremiums.livingSpaces +
      themePlusPremiums.garage +
      themePlusPremiums.backyard;
  } else {
    designerCost =
      Math.max(d.designerMinimumThemed, leadSqftPay + themeSurcharge) +
      garageBasePay +
      Math.max(d.designerMinimumThemed, supportSqftPay + supportThemeSurcharge) +
      immersivePremiums.bedrooms +
      immersivePremiums.livingSpaces +
      immersivePremiums.garage +
      immersivePremiums.backyard;
  }

  const travelCost = inputs.localDesigner
    ? travels[tier].local
    : tier === "immersive"
      ? travels[tier].twoDesigner
      : travels[tier].single;
  const totalDesignerAndTravel = designerCost + travelCost;
  const costBasedFee = mround(totalDesignerAndTravel / (1 - d.targetMargins[tier]), 500);
  const tierFloor = getBaseFloor(inputs.sqft) + getTierAddOn(inputs.sqft, tier);
  const recommendedFee = Math.max(costBasedFee, tierFloor);

  return {
    recommendedFee,
    designerCost,
    travelCost,
    totalDesignerAndTravel,
    costBasedFee,
    tierFloor,
    impliedMargin: recommendedFee > 0 ? 1 - totalDesignerAndTravel / recommendedFee : 0,
    feeDriver: costBasedFee >= tierFloor ? "Cost-based" : "Floor",
    daysOnSite: a.travel.daysOnSite[tier],
    timeline: a.timelines[tier],
    lines: [
      ["Designer sqft pay - lead", leadSqftPay],
      ["Designer sqft pay - support", supportSqftPay],
      ["Theme surcharge - lead", themeSurcharge],
      ["Theme surcharge - support", supportThemeSurcharge],
      ["Garage pay", garageBasePay],
      ["Theme Plus bedroom premium", themePlusPremiums.bedrooms],
      ["Theme Plus living-space premium", themePlusPremiums.livingSpaces],
      ["Theme Plus garage premium", themePlusPremiums.garage],
      ["Theme Plus backyard premium", themePlusPremiums.backyard],
      ["Immersive bedroom premium", immersivePremiums.bedrooms],
      ["Immersive living-space premium", immersivePremiums.livingSpaces],
      ["Immersive garage premium", immersivePremiums.garage],
      ["Immersive backyard premium", immersivePremiums.backyard],
      ["Total designer cost", designerCost],
      ["Travel cost", travelCost],
      ["Total designer + travel", totalDesignerAndTravel],
      ["Cost-based fee", costBasedFee],
      ["Tier floor", tierFloor],
      ["Recommended design fee", recommendedFee]
    ]
  };
}

function furnitureBreakdown(inputs, tier) {
  const f = PRICING_DATABASE.assumptions.furniture;
  const isThemed = tier !== "standard";
  const isImmersiveTier = tier === "themePlus" || tier === "immersive";
  const selectedLivingSqft =
    (inputs.immersiveLoft ? inputs.loftSqft : 0) +
    (inputs.immersiveLiving ? inputs.livingSqft : 0) +
    (inputs.immersiveDining ? inputs.diningSqft : 0);

  const baseBudget = Math.max(f.baseMinimum, inputs.sqft * f.baseRatePerSqft);
  const themeAddOn = isThemed ? inputs.sqft * f.themeAddOnRatePerSqft : 0;
  const bedroomAdder = Math.max(0, inputs.bedrooms - 4) * f.bedroomAdderAboveFour;
  const sleepSpaceAdder = Math.max(0, inputs.sleepSpaces - inputs.bedrooms * 2) * f.sleepSpaceAdderAboveDoubleBedCount;
  const simpleBackyard = f.simpleBackyard;
  const poolAddOn = inputs.pool ? f.poolAddOn : 0;
  const largeBackyardAddOn = inputs.largeBackyard ? f.largeBackyardAddOn : 0;
  const garage = (() => {
    if (!inputs.garage) return 0;
    if (tier === "standard") return f.garageStandard;
    if (tier === "theme") return f.garageTheme;
    return inputs.immersiveGarage ? f.garageImmersive : f.garageTheme;
  })();
  const dumpster = inputs.dumpster ? (tier === "immersive" || inputs.sqft >= 4000 ? f.dumpsterLarge : f.dumpsterStandard) : 0;
  const immersiveBedroomAddOn =
    tier === "themePlus"
      ? inputs.immersiveBedrooms * f.immersiveRooms.themePlusBedroom
      : tier === "immersive"
        ? inputs.immersiveBedrooms * f.immersiveRooms.immersiveBedroom
        : 0;
  const livingSpacesAddOn =
    tier === "themePlus"
      ? selectedLivingSqft * f.immersiveRooms.themePlusLivingSpacePerSqft
      : tier === "immersive"
        ? selectedLivingSqft * f.immersiveRooms.immersiveLivingSpacePerSqft
        : 0;
  const immersiveBackyardAddOn =
    isImmersiveTier && inputs.immersiveBackyard
      ? tier === "themePlus"
        ? f.immersiveRooms.themePlusBackyard
        : f.immersiveRooms.immersiveBackyard
      : 0;

  const preDiscount =
    baseBudget +
    themeAddOn +
    bedroomAdder +
    sleepSpaceAdder +
    simpleBackyard +
    poolAddOn +
    largeBackyardAddOn +
    garage +
    dumpster +
    immersiveBedroomAddOn +
    livingSpacesAddOn +
    immersiveBackyardAddOn;
  const furnishedDiscount = inputs.furnished ? -(preDiscount * f.physicalFurnitureShare * inputs.percentKept) : 0;
  const total = preDiscount + furnishedDiscount;

  return {
    total,
    preDiscount,
    furnishedDiscount,
    lines: [
      ["Base budget", baseBudget],
      ["Theme add-on", themeAddOn],
      ["Bedroom adder", bedroomAdder],
      ["Sleep-space adder", sleepSpaceAdder],
      ["Simple backyard", simpleBackyard],
      ["Pool add-on", poolAddOn],
      ["Large backyard / amenities", largeBackyardAddOn],
      ["Garage / game room", garage],
      ["Dumpster", dumpster],
      ["Immersive bedroom add-on", immersiveBedroomAddOn],
      ["Living spaces add-on", livingSpacesAddOn],
      ["Immersive backyard add-on", immersiveBackyardAddOn],
      ["Furnished property discount", furnishedDiscount],
      ["Total furniture budget", total]
    ]
  };
}

function calculateTier(inputs, tier) {
  const design = designBreakdown(inputs, tier);
  if (!design) return null;
  const furniture = furnitureBreakdown(inputs, tier);
  const totalInvestment = design.recommendedFee + furniture.total;
  return {
    tier,
    label: TIER_META[tier].label,
    design,
    furniture,
    totalInvestment,
    pricePerSqft: inputs.sqft > 0 ? totalInvestment / inputs.sqft : 0
  };
}

function calculateAll(inputs) {
  return PRICING_DATABASE.tiers.reduce((acc, tier) => {
    const tierResult = calculateTier(inputs, tier);
    if (tierResult) acc[tier] = tierResult;
    return acc;
  }, {});
}

function getInputs(form) {
  const rawTier = form.elements.tier.value;
  const serviceMode = form.elements.serviceMode.value;
  const tier = serviceMode === "remote" && rawTier === "immersive" ? "themePlus" : rawTier;
  return {
    projectName: form.elements.projectName.value.trim(),
    propertyAddress: form.elements.propertyAddress.value.trim(),
    projectGoal: form.elements.projectGoal.value,
    launchWindow: form.elements.launchWindow.value,
    serviceMode,
    tier,
    sqft: Math.max(1, toNumber(form.elements.sqft.value, 1)),
    bedrooms: Math.max(0, Math.round(toNumber(form.elements.bedrooms.value, 0))),
    sleepSpaces: Math.max(0, Math.round(toNumber(form.elements.sleepSpaces.value, 0))),
    localDesigner: form.elements.localDesigner.checked,
    pool: form.elements.pool.checked,
    garage: form.elements.garage.checked,
    largeBackyard: form.elements.largeBackyard.checked,
    dumpster: form.elements.dumpster.checked,
    furnished: form.elements.furnished.checked,
    percentKept: clamp(toNumber(form.elements.percentKept.value, 0) / 100, 0, 1),
    immersiveBedrooms: Math.max(0, Math.round(toNumber(form.elements.immersiveBedrooms.value, 0))),
    immersiveGarage: form.elements.immersiveGarage.checked,
    immersiveLoft: form.elements.immersiveLoft.checked,
    immersiveLiving: form.elements.immersiveLiving.checked,
    immersiveDining: form.elements.immersiveDining.checked,
    immersiveBackyard: form.elements.immersiveBackyard.checked,
    loftSqft: Math.max(0, toNumber(form.elements.loftSqft.value, 0)),
    livingSqft: Math.max(0, toNumber(form.elements.livingSqft.value, 0)),
    diningSqft: Math.max(0, toNumber(form.elements.diningSqft.value, 0)),
    currentAdr: Math.max(0, toNumber(form.elements.currentAdr.value, 0)),
    currentOccupancy: clamp(toNumber(form.elements.currentOccupancy.value, 0), 0, 100) / 100,
    rateLift: clamp(toNumber(form.elements.rateLift.value, 0), 0, 100) / 100,
    occupancyLift: clamp(toNumber(form.elements.occupancyLift.value, 0), 0, 45) / 100,
    deliveryMode: form.elements.deliveryMode.value,
    installMode: form.elements.installMode.value,
    photoMode: form.elements.photoMode.value
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderLineRows(lines) {
  return lines
    .map(([label, value]) => {
      const formatted = typeof value === "number" ? money(value) : escapeHtml(value);
      return `
        <div class="breakdown-row">
          <span>${escapeHtml(label)}</span>
          <strong>${formatted}</strong>
        </div>
      `;
    })
    .join("");
}

function fulfillmentBreakdown(inputs, result) {
  const deliveryCosts = {
    diy: 0,
    receiving: Math.max(900, result.furniture.total * 0.03),
    consolidated: Math.max(1800, result.furniture.total * 0.06)
  };
  const installCosts = {
    diy: 0,
    guided: Math.max(1500, inputs.sqft * 1.25),
    whiteGlove: Math.max(3500, inputs.sqft * 2.25)
  };
  const photoCosts = {
    diy: 0,
    pro: 650,
    launch: 1200
  };
  const delivery = mround(deliveryCosts[inputs.deliveryMode] || 0, 50);
  const install = mround(installCosts[inputs.installMode] || 0, 50);
  const photo = mround(photoCosts[inputs.photoMode] || 0, 50);
  const total = delivery + install + photo;
  return {
    delivery,
    install,
    photo,
    total,
    lines: [
      [FULFILLMENT_META.delivery[inputs.deliveryMode], delivery],
      [FULFILLMENT_META.install[inputs.installMode], install],
      [FULFILLMENT_META.photo[inputs.photoMode], photo]
    ]
  };
}

function revenueScenario(inputs, clientTotal) {
  const currentAnnual = inputs.currentAdr * inputs.currentOccupancy * 365;
  const projectedAdr = inputs.currentAdr * (1 + inputs.rateLift);
  const projectedOccupancy = clamp(inputs.currentOccupancy + inputs.occupancyLift, 0, 0.95);
  const projectedAnnual = projectedAdr * projectedOccupancy * 365;
  const annualLift = projectedAnnual - currentAnnual;
  const paybackMonths = annualLift > 0 ? (clientTotal / annualLift) * 12 : null;
  return {
    currentAnnual,
    projectedAdr,
    projectedOccupancy,
    projectedAnnual,
    annualLift,
    paybackMonths
  };
}

function recommendedTier(inputs) {
  if (inputs.serviceMode === "remote") {
    if (inputs.projectGoal === "differentiate" || inputs.immersiveBedrooms > 0 || inputs.sleepSpaces >= 10) return "themePlus";
    if (inputs.projectGoal === "raiseAdr" || inputs.garage || inputs.largeBackyard) return "theme";
    return "standard";
  }

  if (inputs.projectGoal === "refresh" && inputs.furnished && inputs.percentKept >= 0.5) return "theme";
  if (inputs.projectGoal === "differentiate" || inputs.immersiveBedrooms >= 2 || inputs.sleepSpaces >= 12) return "immersive";
  if (inputs.immersiveBedrooms > 0 || inputs.immersiveGarage || inputs.sqft >= 2600 || inputs.sleepSpaces >= 9) return "themePlus";
  if (inputs.projectGoal === "raiseAdr" || inputs.garage || inputs.largeBackyard) return "theme";
  return "standard";
}

function recommendationCopy(inputs, selected) {
  const recommended = recommendedTier(inputs);
  const recommendedLabel = TIER_META[recommended].label;
  const selectedLabel = selected.label;
  const isMatch = selected.tier === recommended;
  const reason =
    recommended === "immersive"
      ? "the property has enough guest capacity or immersive scope to justify a flagship experience."
      : recommended === "themePlus"
        ? "the project needs memorable moments without every room becoming full set design."
        : recommended === "theme"
          ? "the strongest value is a cohesive themed concept with controlled execution complexity."
          : "the brief appears to need a clean STR-ready foundation before heavier theming.";
  return {
    recommended,
    isMatch,
    title: isMatch ? `${selectedLabel} is the best fit` : `Consider ${recommendedLabel}`,
    body: isMatch
      ? `The selected tier matches the current scope because ${reason}`
      : `The current selection is ${selectedLabel}, but ${recommendedLabel} may fit better because ${reason}`
  };
}

function scopeItems(inputs) {
  return [
    `${number(inputs.sqft)} sq ft`,
    `${number(inputs.bedrooms)} bedrooms`,
    `${number(inputs.sleepSpaces)} sleep spaces`,
    inputs.garage ? "Garage / game room included" : "No game room selected",
    inputs.largeBackyard ? "Outdoor amenities included" : "Standard outdoor scope",
    inputs.furnished ? `${Math.round(inputs.percentKept * 100)}% existing furniture kept` : "New furnishing plan"
  ];
}

function roomScopeRows(inputs, selected) {
  const total = selected.furniture.total;
  const bedroomShare = inputs.bedrooms > 0 ? 0.38 : 0;
  const gameShare = inputs.garage ? 0.13 : 0;
  const outdoorShare = inputs.largeBackyard || inputs.pool ? 0.1 : 0.06;
  const livingShare = 0.24;
  const essentialsShare = Math.max(0.12, 1 - bedroomShare - gameShare - outdoorShare - livingShare);
  return [
    [`${number(inputs.bedrooms)} bedrooms`, mround(total * bedroomShare, 50)],
    ["Living and dining spaces", mround(total * livingShare, 50)],
    [inputs.garage ? "Garage / game room" : "Entertainment basics", mround(total * gameShare, 50)],
    [inputs.largeBackyard || inputs.pool ? "Outdoor amenities" : "Outdoor basics", mround(total * outdoorShare, 50)],
    ["Essentials, decor, and styling", mround(total * essentialsShare, 50)]
  ].filter(([, value]) => value > 0);
}

function renderMiniRows(rows) {
  return rows
    .map(
      ([label, value]) => `
        <div class="mini-row">
          <span>${escapeHtml(label)}</span>
          <strong>${typeof value === "number" ? money(value) : escapeHtml(value)}</strong>
        </div>
      `
    )
    .join("");
}

function buildQuoteRecord(inputs, selectedResult) {
  const fulfillment = fulfillmentBreakdown(inputs, selectedResult);
  const clientTotal = selectedResult.totalInvestment + fulfillment.total;
  const scenario = revenueScenario(inputs, clientTotal);
  return {
    schemaVersion: PRICING_DATABASE.schemaVersion,
    sourceSpreadsheetId: PRICING_DATABASE.sourceSpreadsheetId,
    createdAt: new Date().toISOString(),
    project: {
      client: inputs.projectName,
      propertyAddress: inputs.propertyAddress,
      goal: inputs.projectGoal,
      launchWindow: inputs.launchWindow
    },
    inputs: {
      serviceMode: inputs.serviceMode,
      selectedTier: inputs.tier,
      squareFootage: inputs.sqft,
      bedrooms: inputs.bedrooms,
      sleepSpaces: inputs.sleepSpaces,
      localDesigner: inputs.localDesigner,
      pool: inputs.pool,
      garageGameRoom: inputs.garage,
      largeBackyardAmenities: inputs.largeBackyard,
      dumpster: inputs.dumpster,
      furnishedProperty: inputs.furnished,
      percentFurnitureKept: inputs.percentKept,
      immersiveBedrooms: inputs.immersiveBedrooms,
      immersiveGarage: inputs.immersiveGarage,
      immersiveLoft: inputs.immersiveLoft,
      immersiveLivingRoom: inputs.immersiveLiving,
      immersiveDiningRoom: inputs.immersiveDining,
      immersiveBackyard: inputs.immersiveBackyard,
      loftSqft: inputs.loftSqft,
      livingRoomSqft: inputs.livingSqft,
      diningRoomSqft: inputs.diningSqft,
      deliveryMode: inputs.deliveryMode,
      installMode: inputs.installMode,
      photoMode: inputs.photoMode
    },
    pricing: {
      designFee: Math.round(selectedResult.design.recommendedFee),
      furnitureBudget: Math.round(selectedResult.furniture.total),
      fulfillmentAllowance: Math.round(fulfillment.total),
      coreInvestment: Math.round(selectedResult.totalInvestment),
      totalInvestment: Math.round(clientTotal),
      pricePerSqft: Number(selectedResult.pricePerSqft.toFixed(2)),
      feeDriver: selectedResult.design.feeDriver,
      impliedMargin: Number(selectedResult.design.impliedMargin.toFixed(4)),
      timeline: selectedResult.design.timeline,
      daysOnSite: selectedResult.design.daysOnSite
    },
    revenueScenario: {
      currentAdr: Math.round(inputs.currentAdr),
      currentOccupancy: Number(inputs.currentOccupancy.toFixed(4)),
      rateLift: Number(inputs.rateLift.toFixed(4)),
      occupancyLift: Number(inputs.occupancyLift.toFixed(4)),
      currentAnnualRevenue: Math.round(scenario.currentAnnual),
      projectedAnnualRevenue: Math.round(scenario.projectedAnnual),
      projectedAnnualLift: Math.round(scenario.annualLift),
      projectedPaybackMonths: scenario.paybackMonths ? Number(scenario.paybackMonths.toFixed(1)) : null
    }
  };
}

function readSavedQuotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeSavedQuotes(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, 20)));
}

function renderSavedQuotes() {
  const mount = document.querySelector("[data-saved-quotes]");
  const records = readSavedQuotes();
  if (!records.length) {
    mount.innerHTML = `<p class="empty-state">No saved estimates yet.</p>`;
    return;
  }
  mount.innerHTML = records
    .map(
      (record) => `
        <div class="saved-quote-row">
          <div>
            <strong>${escapeHtml(record.project.client || "Untitled quote")}</strong>
            <span>${escapeHtml(TIER_META[record.inputs.selectedTier]?.label || record.inputs.selectedTier)} - ${escapeHtml(record.inputs.serviceMode)}</span>
          </div>
          <strong>${money(record.pricing.totalInvestment)}</strong>
        </div>
      `
    )
    .join("");
}

function renderClientProposal(inputs, selected, fulfillment, scenario) {
  const recommendation = recommendationCopy(inputs, selected);
  const clientTotal = selected.totalInvestment + fulfillment.total;
  return `
    <span class="table-label">Client View</span>
    <h3>${escapeHtml(recommendation.title)}</h3>
    <p>${escapeHtml(recommendation.body)}</p>
    <div class="scope-pills">
      ${scopeItems(inputs).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
    </div>
    ${renderMiniRows([
      ["Core design + furniture", selected.totalInvestment],
      ["Fulfillment allowance", fulfillment.total],
      ["Client-facing total", clientTotal],
      ["Projected annual lift", scenario.annualLift],
      ["Scenario payback", months(scenario.paybackMonths)]
    ])}
  `;
}

function renderProposalModules(inputs, selected, fulfillment, scenario) {
  const serviceLabel = inputs.serviceMode === "remote" ? "Remote design" : "Full-service execution";
  const procurementCopy =
    inputs.serviceMode === "remote"
      ? "Client receives itemized shopping lists, links, pricing, and execution notes."
      : "Team manages sourcing, vendor coordination, procurement tracking, substitutions, and install-ready handoff.";
  const logisticsCopy =
    inputs.installMode === "whiteGlove"
      ? "Built around a hands-off launch path with professional install and final staging."
      : inputs.installMode === "guided"
        ? "Built around a hybrid install plan with support where the project needs it most."
        : "Built around a lean client-led install plan that keeps outside costs lower.";

  return `
    <article class="proposal-card">
      <span class="table-label">Property & ROI</span>
      <h3>${escapeHtml(GOAL_META[inputs.projectGoal])}</h3>
      ${renderMiniRows([
        ["Current annual revenue", scenario.currentAnnual],
        ["Scenario annual revenue", scenario.projectedAnnual],
        ["Annual lift", scenario.annualLift],
        ["Payback window", months(scenario.paybackMonths)]
      ])}
      <p>Uses ${money(inputs.currentAdr)} ADR, ${percent(inputs.currentOccupancy)} occupancy, ${percent(inputs.rateLift)} rate lift, and ${percent(inputs.occupancyLift)} occupancy lift.</p>
    </article>

    <article class="proposal-card">
      <span class="table-label">Design Journey</span>
      <h3>${escapeHtml(selected.label)} package</h3>
      ${renderMiniRows([
        ["Service path", serviceLabel],
        ["Timeline", selected.design.timeline],
        ["Launch window", LAUNCH_META[inputs.launchWindow]],
        ["Immersive rooms", `${number(inputs.immersiveBedrooms)} bedrooms`]
      ])}
      <p>Includes concept direction, palette, room planning, furniture and decor scope, and guest-facing design moments matched to the selected tier.</p>
    </article>

    <article class="proposal-card">
      <span class="table-label">Ordering & Procurement</span>
      <h3>${money(selected.furniture.total)} furnishing budget</h3>
      ${renderMiniRows([
        ["Design fee", selected.design.recommendedFee],
        ["Furniture budget", selected.furniture.total],
        ["Core investment", selected.totalInvestment],
        ["Fee driver", selected.design.feeDriver]
      ])}
      <p>${escapeHtml(procurementCopy)}</p>
    </article>

    <article class="proposal-card">
      <span class="table-label">Logistics & Launch</span>
      <h3>${money(fulfillment.total)} fulfillment allowance</h3>
      ${renderMiniRows(fulfillment.lines)}
      <p>${escapeHtml(logisticsCopy)}</p>
    </article>

    <article class="proposal-card proposal-card-wide">
      <span class="table-label">Room Scope</span>
      <h3>Room-by-room furnishing allocation.</h3>
      <p>
        This converts the furnishing budget into a client-friendly room plan.
        The allocation updates from bedroom count, game room, outdoor scope,
        and the selected package tier.
      </p>
      ${renderMiniRows(roomScopeRows(inputs, selected))}
    </article>
  `;
}

function renderPricingPage() {
  const form = document.querySelector("[data-pricing-form]");
  const inputs = getInputs(form);
  const immersiveSection = document.querySelector("[data-immersive-section]");
  const percentOutput = document.querySelector("[data-percent-kept]");
  const tierSelect = form.elements.tier;
  const immersiveOption = tierSelect.querySelector('option[value="immersive"]');
  const isRemote = inputs.serviceMode === "remote";

  immersiveOption.disabled = isRemote;
  if (isRemote && tierSelect.value === "immersive") {
    tierSelect.value = "themePlus";
  }
  immersiveSection.classList.toggle("is-muted", isRemote || !["themePlus", "immersive"].includes(inputs.tier));
  percentOutput.textContent = `${Math.round(inputs.percentKept * 100)}%`;

  const allResults = calculateAll(inputs);
  const selected = allResults[inputs.tier] || Object.values(allResults)[0];
  const fulfillment = fulfillmentBreakdown(inputs, selected);
  const clientTotal = selected.totalInvestment + fulfillment.total;
  const scenario = revenueScenario(inputs, clientTotal);
  const quoteRecord = buildQuoteRecord(inputs, selected);

  document.querySelector("[data-selected-quote]").innerHTML = `
    <span class="table-label">${escapeHtml(inputs.serviceMode === "remote" ? "Remote Design Quote" : "On-Site Project Quote")}</span>
    <h2>${escapeHtml(selected.label)}</h2>
    <div class="total-number">${money(clientTotal)}</div>
    <p>Total planning estimate before final vendor quotes and tax.</p>
    <div class="quote-metrics">
      <div><span>Design Fee</span><strong>${money(selected.design.recommendedFee)}</strong></div>
      <div><span>Furniture Budget</span><strong>${money(selected.furniture.total)}</strong></div>
      <div><span>Fulfillment</span><strong>${money(fulfillment.total)}</strong></div>
      <div><span>Projected Lift</span><strong>${money(scenario.annualLift)}</strong></div>
      <div><span>Timeline</span><strong>${escapeHtml(selected.design.timeline)}</strong></div>
      <div><span>Payback Scenario</span><strong>${months(scenario.paybackMonths)}</strong></div>
    </div>
  `;

  document.querySelector("[data-client-proposal]").innerHTML = renderClientProposal(inputs, selected, fulfillment, scenario);

  document.querySelector("[data-tier-results]").innerHTML = Object.values(allResults)
    .map(
      (result) => {
        const resultFulfillment = fulfillmentBreakdown(inputs, result);
        const resultTotal = result.totalInvestment + resultFulfillment.total;
        return `
          <article class="estimate-card ${result.tier === inputs.tier ? "is-active" : ""}">
            <span>${escapeHtml(TIER_META[result.tier].shortLabel)}</span>
            <strong>${money(resultTotal)}</strong>
            <small>${money(result.design.recommendedFee)} design + ${money(result.furniture.total)} furniture + ${money(resultFulfillment.total)} fulfillment</small>
          </article>
        `;
      }
    )
    .join("");

  document.querySelector("[data-proposal-modules]").innerHTML = renderProposalModules(inputs, selected, fulfillment, scenario);

  document.querySelector("[data-design-breakdown]").innerHTML = `
    <div class="breakdown-heading">
      <span class="table-label">Design Fee</span>
      <strong>${money(selected.design.recommendedFee)}</strong>
    </div>
    ${renderLineRows(selected.design.lines)}
    <div class="breakdown-foot">
      <span>Implied margin</span>
      <strong>${percent(selected.design.impliedMargin)}</strong>
    </div>
  `;

  document.querySelector("[data-furniture-breakdown]").innerHTML = `
    <div class="breakdown-heading">
      <span class="table-label">Furniture Budget</span>
      <strong>${money(selected.furniture.total)}</strong>
    </div>
    ${renderLineRows(selected.furniture.lines)}
  `;

  document.querySelector("[data-quote-json]").textContent = JSON.stringify(quoteRecord, null, 2);
  window.currentPricingQuote = quoteRecord;
}

function initPricingPage() {
  const form = document.querySelector("[data-pricing-form]");
  if (!form) return;

  form.addEventListener("input", renderPricingPage);
  form.addEventListener("change", renderPricingPage);

  document.querySelector("[data-save-quote]").addEventListener("click", () => {
    const records = readSavedQuotes();
    records.unshift({ id: crypto.randomUUID(), ...window.currentPricingQuote });
    writeSavedQuotes(records);
    renderSavedQuotes();
  });

  document.querySelector("[data-copy-json]").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(JSON.stringify(window.currentPricingQuote, null, 2));
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = "Copy JSON";
      }, 1400);
    } catch {
      button.textContent = "Copy failed";
      window.setTimeout(() => {
        button.textContent = "Copy JSON";
      }, 1400);
    }
  });

  document.querySelector("[data-clear-quotes]").addEventListener("click", () => {
    writeSavedQuotes([]);
    renderSavedQuotes();
  });

  renderPricingPage();
  renderSavedQuotes();
}

globalThis.PRICING_CALCULATOR = {
  database: PRICING_DATABASE,
  calculateAll,
  calculateTier
};

if (typeof document !== "undefined") {
  initPricingPage();
}
