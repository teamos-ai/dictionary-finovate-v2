/* ============================================================================
 * contactRecord.ts — a faithful mock of the Finovate GoHighLevel CONTACT panel.
 * The folder names + order match the live GHL contact-details screen (2026-11-05
 * screenshots); the field names are the client's real fields; the VALUES are
 * illustrative demo data for one sample contact (not a real person), so the
 * preview reads as a completed record. Current (before) plane only.
 *
 * Also exports the GHL folder order + a name→folder mapper, so the Contacts
 * dictionary can group the real field definitions under the same GHL folders.
 * ========================================================================== */

export interface GhlField {
  name: string;
  value?: string; // undefined / "" renders as the GHL "--" empty state
}
export interface GhlFolder {
  name: string;
  fields: GhlField[];
}
export interface GhlContact {
  name: string;
  avatar: string; // file in public/img/avatars/
  tags: string[];
  source: string;
  type: string;
  createdBy: string;
  createdOn: string;
  folders: GhlFolder[];
}

export const CONTACT_RECORD: GhlContact = {
  name: "Jordan Ellison",
  avatar: "avatar-3.jpg",
  tags: ["refinance", "ambition cloud"],
  source: "Ambition Cloud",
  type: "Lead",
  createdBy: "INTEGRATION",
  createdOn: "5 Nov 2026, 3:53 PM (AEST)",
  folders: [
    {
      name: "Contact",
      fields: [
        { name: "First name", value: "Jordan" },
        { name: "Last name", value: "Ellison" },
        { name: "Email", value: "jordan.ellison@gmail.com" },
        { name: "Phone", value: "+61 478 220 915" },
        { name: "Date of birth", value: "14 Mar 1989" },
        { name: "Contact source", value: "Ambition Cloud" },
        { name: "Contact type", value: "Lead" },
        { name: "Agree to receive messages from FinovateFS", value: "Yes" },
        { name: "Aggregator", value: "Finsure" },
      ],
    },
    {
      name: "General Info",
      fields: [
        { name: "Business name", value: "Ellison Earthworks Pty Ltd" },
        { name: "Street address", value: "48 Riverbank Dr" },
        { name: "City", value: "Helensvale" },
        { name: "Country", value: "Australia" },
        { name: "State", value: "QLD" },
        { name: "Postal code", value: "4212" },
        { name: "Website", value: "ellisonearthworks.com.au" },
        { name: "Time zone", value: "Australia/Brisbane" },
        { name: "How Long Have You Been Running Your Current Business?", value: "3–5 years" },
      ],
    },
    {
      name: "Additional Info",
      fields: [
        { name: "placement", value: "Facebook Feed" },
        { name: "device", value: "Mobile — iOS" },
        { name: "Review", value: "★★★★★" },
        { name: "Review Comments", value: "Quick and clear — sorted my ute finance in a week." },
        { name: "What types of debt are you currently managing?", value: "Vehicle loan · Credit card" },
        { name: "Your Full Name", value: "Jordan Ellison" },
        { name: "Are you gainfully employed or self employed?", value: "Self-employed" },
        { name: "Do you have any assets that could be used as collateral for a secured loan?", value: "Yes — vehicle" },
        { name: "Your Email", value: "jordan.ellison@gmail.com" },
      ],
    },
    {
      name: "Application",
      fields: [
        { name: "Application Received Date", value: "18 Oct 2026" },
        { name: "Deal Stage", value: "Application Received" },
      ],
    },
    {
      name: "Settlement",
      fields: [
        { name: "Settlement Remittance Date", value: "" },
        { name: "Settlement Remittance Date (Old)", value: "" },
      ],
    },
    {
      name: "Finance",
      fields: [
        { name: "Loan Product Type Name", value: "Consumer Asset Finance" },
        { name: "Loan Finance Amount", value: "$48,500" },
        { name: "Loan Finance Term", value: "60 months" },
        { name: "Loan Finance Monthly Repayment", value: "$946.20" },
        { name: "Loan Finance Fees Establishment", value: "$495" },
        { name: "Loan Finance Term End Date", value: "01 Nov 2031" },
      ],
    },
    {
      name: "Applicant 1",
      fields: [
        { name: "Applicant Title", value: "Mr" },
        { name: "Applicant Gender", value: "Male" },
        { name: "Applicant Address Property Status", value: "Mortgaged" },
        { name: "Applicant Marital Status", value: "Married" },
        { name: "Applicant Number of Dependants", value: "2" },
        { name: "Applicant Applicant Type", value: "Primary" },
        { name: "Applicant Has Investment Property", value: "No" },
        { name: "Applicant Marketing Opt Out", value: "No" },
        { name: "Applicant Cash At Bank", value: "$22,000" },
        { name: "Applicant Morgaged Properties", value: "1" },
      ],
    },
    {
      name: "Applicant 2",
      fields: [
        { name: "Applicant 2 Marital Status", value: "" },
        { name: "Applicant 2 Income Gross Yearly", value: "" },
        { name: "Applicant 2 Number of Dependants", value: "" },
        { name: "Applicant 2 Cash At Bank", value: "" },
        { name: "Applicant 2 Marketing Opt Out", value: "" },
      ],
    },
    {
      name: "Applicant 3",
      fields: [
        { name: "Applicant 3 Marital Status", value: "" },
        { name: "Applicant 3 Monthly Net Income", value: "" },
        { name: "Applicant 3 Cash At Bank", value: "" },
        { name: "Applicant 3 Date of Birth", value: "" },
      ],
    },
    {
      name: "Asset",
      fields: [
        { name: "Asset Model", value: "Ford Ranger XLT 2023" },
        { name: "Asset Year", value: "2023" },
        { name: "Asset Valuation", value: "$52,000" },
        { name: "Asset Deposit", value: "$3,500" },
        { name: "Asset Seller Dealership Name", value: "Gold Coast Auto Group" },
        { name: "Asset Rego", value: "QLD · 148 XZ9" },
      ],
    },
    {
      name: "Broker",
      fields: [
        { name: "Broker Name", value: "Priya Nair" },
        { name: "Broker Email", value: "priya@finovatefs.com.au" },
        { name: "Broker Journey Type", value: "Asset Finance" },
      ],
    },
    {
      name: "Seller",
      fields: [
        { name: "Dealership Name", value: "Gold Coast Auto Group" },
        { name: "Dealership Contact", value: "Sam Whitfield" },
        { name: "Dealership Phone", value: "+61 7 5500 2210" },
      ],
    },
    {
      name: "Referrer",
      fields: [
        { name: "Referrer Name", value: "Hales Accounting" },
        { name: "Referrer Contact Name", value: "Dan Hale" },
        { name: "Referrer Fee", value: "$300" },
      ],
    },
    {
      name: "Lender",
      fields: [
        { name: "Lender Name", value: "Pepper Money" },
        { name: "Lender Reference", value: "PM-2026-44781" },
      ],
    },
    {
      name: "Insurance",
      fields: [
        { name: "Insurances Warranty Provider", value: "" },
        { name: "Insurances Warranty Premium", value: "" },
        { name: "Insurances Comprehensive Provider", value: "" },
        { name: "Insurances Comprehensive Policy Number", value: "" },
      ],
    },
    {
      name: "UTM Tracking",
      fields: [
        { name: "utm_source", value: "facebook" },
        { name: "utm_medium", value: "paid_social" },
        { name: "utm_campaign", value: "asset-finance-oct" },
        { name: "utm_content", value: "ute-carousel-a" },
        { name: "Source URL", value: "finovatefs.com.au/apply" },
      ],
    },
    {
      name: "Reviews",
      fields: [
        { name: "Review", value: "★★★★★" },
        { name: "Review Comments", value: "Quick and clear — sorted my ute finance in a week." },
      ],
    },
    {
      name: "Referrals",
      fields: [
        { name: "Referred By", value: "Hales Accounting" },
        { name: "Referral Reward Sent", value: "No" },
      ],
    },
    {
      name: "Survey | PLUG & PLAY PACKAGE",
      fields: [
        { name: "Package Interest", value: "" },
        { name: "Survey Completed", value: "" },
      ],
    },
    {
      name: "Mortgage Broker Contacts",
      fields: [{ name: "Mortgage Broker Contacts", value: "" }],
    },
  ],
};

/* The GHL folder order (for grouping the dictionary the same way). */
export const GHL_FOLDER_ORDER: string[] = CONTACT_RECORD.folders.map((f) => f.name);

/* Map a real contact field NAME to its GHL folder, so the dictionary groups the
 * field definitions under the same folders the preview shows. */
export function ghlFolderOf(name: string): string {
  const n = name.toLowerCase().trim();
  const starts = (p: string) => n.startsWith(p.toLowerCase());
  if (starts("applicant 2")) return "Applicant 2";
  if (starts("applicant 3")) return "Applicant 3";
  if (starts("applicant")) return "Applicant 1";
  if (starts("asset")) return "Asset";
  if (starts("broker")) return "Broker";
  if (starts("seller") || n.includes("dealership")) return "Seller";
  if (starts("referrer")) return "Referrer";
  if (starts("lender")) return "Lender";
  if (starts("loan") || starts("finance") || starts("commission")) return "Finance";
  if (starts("insurance")) return "Insurance";
  if (starts("settlement")) return "Settlement";
  if (starts("application") || starts("deal")) return "Application";
  if (starts("review")) return "Reviews";
  if (starts("referral")) return "Referrals";
  if (starts("survey") || n.includes("plug & play")) return "Survey | PLUG & PLAY PACKAGE";
  if (starts("mortgage")) return "Mortgage Broker Contacts";
  if (/utm|campaign|source url|medium|placement|device|registration source/.test(n)) return "UTM Tracking";
  // standard GHL identity fields
  if (
    /(^|\b)(first name|last name|email|phone|date of birth|contact source|contact type|aggregator|full name|gender|title)\b/.test(
      n
    )
  )
    return "Contact";
  if (
    /(business name|street address|city|country|state|postal|website|time zone|address|suburb|how long)/.test(n)
  )
    return "General Info";
  return "Additional Info";
}

const ORDER_INDEX = new Map(GHL_FOLDER_ORDER.map((f, i) => [f, i]));
export const folderRank = (f: string) => ORDER_INDEX.get(f) ?? 998;
