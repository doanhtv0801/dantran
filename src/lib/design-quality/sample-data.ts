/**
 * Synthetic sample data for the AI Design Quality Platform MVP — all
 * "Meridian Bank" / "Meridian Loan Origination" references are fictional,
 * matching the convention used throughout the Academy's Design Quality
 * Engineering course and the Architecture Library. No real organization,
 * client, or employer data appears anywhere in this file.
 */

export const SAMPLE_REQUIREMENTS = `REQ-014: The system must calculate a debt-to-income ratio (DTI) and flag any application with DTI above 43% for manual underwriter review, per Meridian's internal lending policy §4.2.
REQ-015: The system should handle a reasonable number of concurrent users.
REQ-016: The system must respond to a rate quote request within 2 seconds for 95% of requests under normal load.
REQ-017: Applicants should have a good experience applying for a loan.
REQ-017: The system shall provide an appropriate level of security for stored applicant data.`;

export const SAMPLE_DESIGN_DOCUMENT = `# Meridian Loan Origination — Design Document (excerpt)

## Components

- \`DTI Calculator\` — computes debt-to-income ratio from applicant income and declared debts
- \`Review Queue\` — holds applications flagged for manual underwriter review
- \`Rate Engine\` — looks up the applicable interest rate table

## Data Flow

An application is submitted and passed to the \`DTI Calculator\`. If the
calculated ratio exceeds the policy threshold, the application is routed
to the \`Review Queue\` for manual underwriter review. The \`Notification Service\`
then informs the applicant that their application is under review.

Separately, the \`Rate Engine\` selects the correct rate table based on
whether the application is a new loan or a refinance.`;

export const SAMPLE_RTM = `REQ-014 | DES-Loan-07,DES-Loan-09 | TC-114,TC-115
REQ-015 | DES-Loan-07 |
REQ-018 | DES-Loan-11 | TC-140`;

export const SAMPLE_KNOWN_DESIGN_ELEMENTS = `DES-Loan-07
DES-Loan-09
DES-Loan-11
DES-Loan-12`;

export const SAMPLE_DEFECTS = `The loan approval screen shows the wrong interest rate for refinance applications because the design document did not account for application type in the rate lookup.
Duplicate rows appear in the review queue after an underwriter refreshes the page twice quickly — looks like a race condition, developer error in the queue refresh logic.
The DTI threshold used in production (43%) did not match the ambiguous requirement, which never specified a number before this fix.
Rate table was not loaded into the staging environment, causing quotes to fail in QA only.
A typo in the fee calculation hardcoded 1.5% instead of reading the configured fee percentage.
The review queue requirement was unclear about who could see flagged applications, so the design added no access control at all.`;
