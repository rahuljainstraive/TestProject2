# Investigation Assist (IA) - Project Requirements

## User Prompts History

### Prompt 1: Process Description & Problem Statement
I work for a transaction fraud monitoring team and here's the process that we follow. 
1) AI/ML models identify an anomaly in the transactions being processed by a global payment network. Primarily for ecosystem level large scale attacks (like BIN attack).
2) When any anomaly crosses a threshold, an alert gets generated. This alert is then passed to a monitoring UI (let's call it Alert monitor). This is where my team's work begin.
3) Once there's an alert in queue, team picks it up in real time to investigate. There are 3-4 systems/databases that we need to check.
4) Firstly we check what happened in past 4 hours. To assess where/when the surge happened. Let's call it FVR.
5) Then we pull the transaction report for past 6 months for the impacted CAID, Merchant, Issuer BIN, geography.
6) We apply pivots and formula to the report to assess where the anomaly came, what is the transaction amount and try to assess if there is a pattern, if there is prior history with merchant etc, if trnsactions are secured, verified etc
7) If it's a true positive, we figure a block. Block parameters are usually CAID, merchant name, issuer bin, amount etc. It is important to ensure the impact of this block on genuine transactions is minimum so block parameters have to be identified for minimum impact on genuine transactions and catch max fraudulent txns
8) once block is placed, we have to send email notifications to issuers to notify of the blocks
9) we have to document entire investigation in a ticketing system (call it Ticket Manager)
10) we have to continuously monitor the ticket for 3 days to ensure the fraud attack seizes and it is not reoccurring
11) we have SOPs specific to each issuer which we need to follow
12) Every issuer can have it's own notification template
13) Can have their own thresholds that decide whether the block can be places by us or if it needs their approval

Now our analysts can make several errors during this entire process - missing any steps mentioned in SOPs, wrong email template, incorrect impact calculation, incorrect impact taxonomy, block parameters, missing to send email notification, missing to monitor the ticket etc etc.

We want 2 things - 
1) Suggest process automation so that there is limited chance of errors
2) create an AI based tool (like an investigation assist) that can help automate these steps for an analyst from one single UI. Human in the loop approach

### Prompt 2: Project Overview & Functional Requirements
1.Project Overview
We want to create The Investigation Assist (IA) tool which is a unified workbench designed to automate data orchestration and provide decision support for fraud analysts. It aims to reduce manual errors, ensure SOP compliance, and minimize "Time to Block" by consolidating fragmented workflows into a single interface.
2. Proposed Process Automation & AI Integration
Phase A: Automated Data Orchestration (Steps 3-6)
- One-Click Synthesis: Upon picking up an alert, the tool should automatically query the 3-4 backend databases, pull the 4-hour FVR and 6-month historical data, and present a pre-computed "Investigation Dashboard."
- Auto-Pivot & Pattern Recognition: Instead of manual Excel pivots, the AI should highlight anomalies (e.g., "Merchant X usually sees 2% international traffic; currently seeing 85%").
- Risk Scoring: An AI layer should suggest whether the alert is likely a True Positive (TP) based on historical outcomes of similar patterns.

Phase B: Intelligent Blocking & Impact Analysis (Step 7)
The "Impact Simulator": Before a block is placed, the analyst enters parameters (CAID, BIN, etc.). The tool runs a simulation against the last 24 hours of traffic to show: "This block would stop 500 fraudulent txns and 2 genuine txns." * Parameter Optimizer: AI suggests the "tightest" possible block (e.g., adding an amount threshold) to minimize false positives.

Phase C: Compliance & Communication (Steps 8-13)
- SOP Guardrails: The UI should display a dynamic checklist based on the specific Issuer’s SOP. Steps cannot be skipped without a bypass reason.
- Smart Templating: The tool automatically pulls the correct email template for the Issuer and pre-fills it with investigation data.
- Auto-Ticketing: One-click "Sync to Ticket Manager" to export all logs, graphs, and findings, ensuring the documentation is 100% complete every time.

3. Functional Requirements (Summary Table)

| Feature | Description | Error Reduced |
| :--- | :--- | :--- |
| Data Aggregator | Pulls 6-month history and FVR automatically. | Data entry/omission errors. |
| Impact Calculator | Real-time simulation of "False Positives" vs "True Positives." | Incorrect impact calculation. |
| SOP Engine | Issuer-specific rules (Approval vs. Notification) triggered by BIN. | SOP non-compliance. |
| Comms Hub | Auto-populates Issuer-specific email templates. | Wrong email template/content. |
| Auto-Monitor | Tracking of ticket/attack for 3 days with automated pings. | Missing to monitor/follow up. |

### Prompt 3: Documentation Request
Create a investigativeassistrequirements.md file and keep saving all the prompts I have given so far and going forward.

### Prompt 4: Portal Redesign & Tabbed Interface
Let's make below changes - 
The main page should look like portal where left side should have user details (User Name/ID), active alert queue, right side should have the details of the selected alert. 
On top there should be a banner with variables names depicting attack taxonomy and other details like issuer name, CAID, merchant name, Acquirer bank, issuer country, merchant country
Below that, we should have 3 persistent tabs. Tab 1 for "Alert Diagnosis", Tab 2 for "Process Guidance" and Tab 3 for "Communication Centre", Tab 4 for Artifacts

When clicked on Tab 1, it should show completed alert diagnosis like a graph showing 4 hour velocity (FVR), then a summary from past 6 months data like - 
If impacted PANs have history with the merchant, similar transactions done in past, indicators for whether the transaction was MFA passed or not, if there is any identified pattern like similar trnsactions happening every month around same dates, if the suspicious trnsactions are happening on any festival in that geography or if there is any sale/offer event on merchant on transaction dates or if any product launch.
Also, check if trnsactions are getting declined with a response codes related to suspected fraud or for lost/stolen card or insufficient balance. IF there are multiple retries in very short duration (velocity).
And a final recommendation whether based on these parameters, the case appears to be false positive or true positive.
At the bottom provide a crisp summary of analysis in 2-4 lines only.

When clicked on Tab 2, it should display snippets from a SOP doc to guide the analyst on next step.

When clicked on tab 3, system should identify the email template to be sent based on the impacted issuer. User should be able to verify the template (by clicking on a check box named "Verified") and then click on send button.

On clicking on 4th tab, user should be able to download the various reports used for analysis in excel format.

### Prompt 5: Analytical Enhancements & Fraud Theme
Let's make below changes - 
1) add more alerts to the queue
2) FVR chart side can be reduced to half in width. Can add another chart on the side to show the trend in last 6 month.
3) If the final analysis is "True Positive" we should also recommend a block rule that should be applied to stop any suspicious transactions/card testing transactions along with the variable names
4) make the UI more representative of a financial fraud monitoring theme

### Prompt 6: Theme & Typography Refinement
theme is too dark. make it lighter with use of black, blue and yellow. Blue and Yellow should be the exact shade as used in Visa logo.
Also change the fonts so that they are crisper and visually clearer

### Prompt 7: Layout Adjustment
recommended block rule section should be below final recommendation

### Prompt 8: False Positive Scenario
include an alert which is false positive

### Prompt 9: Deep Analytical Insights & Workflow Restructuring
Please make below changes - 
1. Add a Flag or hyperlink to highlight any existing or previous alerts for the same CAID/Merchant Name. This can help identify actions taken on previous tickets.
2. A dedicated section for attack taxonomy highlighting the latest and historical activity to flag out any shift in POS EM/CC or concentration amount (if any).
3. In the Historical Review segment - 
- we can add a graphical representation of historical declines and approvals along with a breakdown of historical response codes. This can help identify sudden unusual activity.
- PAN history for at least 100 PANs to identify if any of them have a history with the merchant (this can help identify retry transactions or false positives).
4.SOP/Process Guidance section can be segmented into 4 parts.
a. Analysis (Validate transaction activity, attack taxonomy)
b. Containment (Auto Block/Manual Block and the block parameters used)
c. Communication (whether adequate/accurate communication/email was shared with issuers/acquirers
d. Containment Verification ( To ensure that our rule is working).
e. Post incident (just to check if all the relevant data is attached).

The tabs can be realigned. First tab is Alert Diagnosis, Second tab can be Communication Centre, Third tab can be artifacts and data.

### Prompt 10: SOP Nudges
specific steps from Process Guidance can be placed on the 3 tabes (Alert Diagnosis, Communication centre & Artifacts and Data) in way that it keep nudging the analyst (as a quick tip/suggestion) to not miss any step mentioned on the SOP for that particular tab. e.g. in communication centre tab there can be a nudge/tip about verifying the critical details like CAID, issuer ID, merchant name etc. On Alert Diagnosis there could be nudges around verifying the attack taxonomy etc.

This way, analyst wont miss any of the step mentioned in the SOP and will not have to go to the Process Guidance tab again and again
