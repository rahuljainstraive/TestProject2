# Fraud Investigation Portal - Enhancement Prompts & Requirements

This file documents the progressive enhancements, feature requests, and theme iterations requested for the **Fraud Investigation Portal (IA Portal)**.

---

## Prompt 1: Core Portal Enhancements
### User Request:
Please make the below changes:
1. **Highlight Previous Alerts**: Add a Flag or hyperlink to highlight any existing or previous alerts for the same CAID/Merchant Name. This can help identify actions taken on previous tickets.
2. **Attack Taxonomy Section**: A dedicated section for attack taxonomy highlighting the latest and historical activity to flag out any shift in POS EM/CC or concentration amount (if any).
3. **Historical Review segment additions**:
   - Add a graphical representation of historical declines and approvals along with a breakdown of historical response codes (helps identify sudden unusual activity).
   - Add PAN history for at least 100 PANs to identify if any of them have a history with the merchant (helps identify retry transactions or false positives).
4. **SOP/Process Guidance segmentation**:
   - Segment the SOP section into dedicated parts (Analysis, Containment, Communication, Containment Verification, Post Incident).
5. **Contextual SOP Nudges**:
   - Place specific steps from Process Guidance onto the 3 tabs (`Alert Diagnosis`, `Communication Centre`, and `Artifacts and Data`) as quick tips/suggestions (nudges) to ensure analysts don't miss steps mentioned in the SOP for that particular tab. (e.g., in Communication Centre, nudge about verifying critical details like CAID, Issuer ID, Merchant Name; on Alert Diagnosis, nudge around verifying attack taxonomy, etc.).
6. **Color Theme Upgrades**:
   - Make it bright but professional (initially using Visa-inspired brand colors).

---

## Prompt 2: Transition to Straive Brand Identity
### User Request:
> change the color scheme to Orange (Typical Straive theme)

---

## Prompt 3: Variable Refinements & Message Customization
### User Request:
We need to change the variable names and labels:
- Instead of naming alerts as `ALT-001`, we should assign a 6-digit number starting with `1` (e.g., `100001`).
- Instead of labeling alerts as "BIN Attack" or "Velocity Surge", label them precisely as:
  - `"BIN Attack"`
  - `"ATM Cashout"`
  - `"CNP Alert"`
  - `"POS Alert"`
  - `"PRA Alert"`
- In the communication message body, include the **effective date and time of the block** and the **validity of the block** (72 hours from the start date/time).

---

## Prompt 4: Sophisticated High-Contrast Theme
### User Request:
> Change the color theme and make it Black, Dark Blue and White

---

## Prompt 5: Interactive PAN History Component
### User Request:
> in the PAN history analysis segment, add expand, collapse functionality. Show first 5 records and then an option to expand it and provide a scroller.

---

## Prompt 6: Prompts Archival
### User Request:
> please add all my prompts in a file and name it as InvAssitPrompts.md
