/**
 * Site-wide facts. Anything in [SQUARE BRACKETS] is a placeholder waiting for
 * the real detail from Melika — never replace one with an invented value.
 */
export const site = {
  /**
   * Keep false while listings, figures and contact details are samples: it asks
   * search engines not to index the site. Set true on launch day.
   */
  launched: false as boolean,
  agentName: "Melika Chatman",
  agentFirstName: "Melika",
  tagline: "The Fit and Savvy Realtor",
  brokerage: "eXp Realty",
  team: "The Alma Group",
  city: "Oklahoma City",
  state: "OK",
  cityState: "Oklahoma City, OK",
  metro: "the Oklahoma City area",
  contact: {
    phone: "[Phone number]",
    email: "[Email address]",
    office: "[Office address]",
  },
  social: [
    { name: "Instagram", url: "" },
    { name: "Facebook", url: "" },
    { name: "LinkedIn", url: "" },
  ],
  legal: {
    license: "[License number]",
    brokerageDisclosure: "[Brokerage disclosure text goes here]",
    mlsNotice: "[MLS / IDX notice goes here]",
    equalHousing: "[Equal Housing Opportunity statement goes here]",
  },
} as const;

/** True once a bracketed placeholder has been replaced with a real value. */
export const isSet = (value: string) => value.trim() !== "" && !value.trim().startsWith("[");
