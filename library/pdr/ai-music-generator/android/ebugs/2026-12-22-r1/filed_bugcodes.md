# AI Music Generator — Android — round R1, 21 eBugs filed 2026-12-23

Creator ETHAN_HSU (read back) · method API (create + attachment upload) · source tag [AIAgent] · TR [TR261221-0046](https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261221-0046) · 17.1.0 build 2612211 · Stage · template Generic v17.1 (23475), the TR's own · due 2027-01-13 (the TR's due date) · decision: the user, 2026-12-23, "File all 21"

Filed as drafted. Read back: Short Description, build, TR, Creator, severity, belong, template and every attachment match; all are BugNeedReview; the TR lists 21. ISS-AMG-10: the ledger was read again 2026-12-23 09:33, still no refund of the 14:33 charge. No existing ticket was commented on.

**OS Language:** English on ten: P0257, P0258, P0264, P0268 to P0272 (by the agent, 2026-12-23) and P0259, P0262 (on the web form, not by the agent). 24 Languages on P0274 (by the agent, with its severity edit). Left empty on the other 10 (user, 2026-12-23: only filled when a ticket is edited, then 24 Languages): P0254 to P0256, P0260, P0261, P0263, P0265 to P0267, P0273.

**Changed after filing (2026-12-23):** to S2 by the agent on the user's 「都改」: P0257, P0258, P0264, P0268 to P0272 (what the spec defines explicitly is S2). To S2 on the web form, not by the agent: P0259, P0262. To S3 by the agent on the user's 「改成 S3」: P0274 (the spec does not say how the bubble closes). P0264's title gained `[UX]`, not by the agent. Descriptions and attachments read back unchanged.

| BugCode | Entry | Sev | Belong | Short Description |
|---|---|---|---|---|
| [DRA262612P0254](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0254) | ISS-AMG-01 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: demo page never opens, every entry goes straight to the generator page |
| [DRA262612P0255](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0255) | ISS-AMG-02 | 3 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: leaving the page opened from AI Magic lands in an empty video editor |
| [DRA262612P0256](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0256) | ISS-AMG-03 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: system Back closes the whole page instead of the open menu, sheet or dialog |
| [DRA262612P0257](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0257) | ISS-AMG-04 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: unselecting tag 「Drill」 also breaks 「Sexy Drill」 into 「Sexy」 |
| [DRA262612P0258](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0258) | ISS-AMG-05 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: picked reference photos are numbered 「1」 「2」 instead of 「01」 「02」 |
| [DRA262612P0259](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0259) | ISS-AMG-06 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Estimated song length」 cannot go below 00:30, spec says 10 seconds |
| [DRA262612P0260](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0260) | ISS-AMG-07 | 3 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: a song set to 00:30 comes out up to 02:24 long |
| [DRA262612P0261](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0261) | ISS-AMG-08 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: one task returns the same song twice and charges both |
| [DRA262612P0262](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0262) | ISS-AMG-09 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Generate Song」 does nothing and shows no message while offline |
| [DRA262612P0263](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0263) | ISS-AMG-10 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: song failed by a network loss is not refunded |
| [DRA262612P0264](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0264) | ISS-AMG-11 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UX] AI Music Generator: refused content shows 「Server error. Try again」, not 「Try Different Content」 |
| [DRA262612P0265](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0265) | ISS-AMG-12 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「My AI Music」 is empty after clearing app data and signing in again |
| [DRA262612P0266](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0266) | ISS-AMG-13 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Report」 is missing from the ⋮ menu of a song in My AI Music |
| [DRA262612P0267](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0267) | ISS-AMG-14 | 3 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: renamed song is shared and added to the timeline under its old name |
| [DRA262612P0268](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0268) | ISS-AMG-15 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Permanently Delete」 dialog text differs from the spec |
| [DRA262612P0269](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0269) | ISS-AMG-16 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: 「Manage」 is missing, not dimmed, when My AI Music is empty |
| [DRA262612P0270](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0270) | ISS-AMG-17 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: empty 「Favorite」 tab shows the headphones picture and a hint without quotes |
| [DRA262612P0271](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0271) | ISS-AMG-18 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: 「Copy & Generate」 stays active in 「Manage」 and leaves the selection |
| [DRA262612P0272](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0272) | ISS-AMG-19 | 2 | RD | PDR-A 17.1.0 - [AIAgent][UI] AI Music Generator: sort icon of 「Favorite」 disappears in 「Manage」 instead of being dimmed |
| [DRA262612P0273](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0273) | ISS-AMG-20 | 2 | RD | PDR-A 17.1.0 - [AIAgent] AI Music Generator: [Landscape] each tag box shows only its first tag, the rest are lost |
| [DRA262612P0274](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/DRA262612P0274) | ISS-AMG-21 | 3 | RD | PDR-A 17.1.0 - [AIAgent] Music (AI Music Generator): bubble 「Start creating with Lyria 3」 stays open on a tap elsewhere |
