/**
 * Site-wide facts. Anything in [SQUARE BRACKETS] is a placeholder waiting for
 * the real detail from Melika — never replace one with an invented value.
 */
export const site = {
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
  social: ["Instagram", "Facebook", "LinkedIn"] as const,
  legal: {
    license: "[License number]",
    brokerageDisclosure: "[Brokerage disclosure text goes here]",
    mlsNotice: "[MLS / IDX notice goes here]",
    privacy: "[Privacy policy goes here]",
    terms: "[Terms of use go here]",
    equalHousing: "[Equal Housing Opportunity statement goes here]",
  },
} as const;
