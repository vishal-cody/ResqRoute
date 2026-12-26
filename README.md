<h1 align="center">ResQRoute</h1>

<p align="center">
  <strong>Voice-first healthcare coordination in English, Hindi and Hinglish</strong><br>
  Team Enigma · CareNavigator · Problem Statement 03 · GENISYS E-SUMMIT ’27
</p>

<p align="center">
  <a href="https://resqroute-by-team-enigma.vercel.app/"><strong>Open ResQRoute ↗</strong></a> ·
  <a href="#plan-a-visit">Plan a visit</a> ·
  <a href="#engineering">Engineering</a> ·
  <a href="#routing-experiment">Routing research</a> ·
  <a href="#how-care-os-works">CARE-OS</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#run-locally">Run locally</a>
</p>

ResQRoute helps people organise clinic visits by voice or text. Find a service, choose a time, check for conflicts and take the plan with you in your calendar.

> [!IMPORTANT]
> **Confirm appointments directly with your clinic.** ResQRoute keeps your personal plan in this tab until you refresh or close it. It cannot reserve a clinic slot, send SMS messages or contact staff on your behalf.

## Plan a visit

1. Choose **Plan a visit** or describe what you need. If you use the microphone, review the transcript before sending.
2. Select a service, date and time. ResQRoute checks your other visits in this tab for a conflict.
3. Review the details. For visits more than 24 hours away, you can include a calendar alert one day before. Select **Save visit**.
4. Select **Download calendar file** and import `appointment.ics` into your calendar. Check that the event and any alert appear there.

<details>
<summary><strong>Change a visit or reminder</strong></summary>

Open **My visits** and select **Change time** or the bell icon. Review the update and select **Save changes**. **Activity** records the change for this session.

If you previously imported the event, update it in your calendar too. Downloading a revised file does not synchronise your calendar or notify a clinic.

</details>

<details>
<summary><strong>Find a clinic and prepare for check-in</strong></summary>

**Find a clinic** opens a Google Maps search for the service you select. The link includes the service name only. **Visit checklist** covers arrival time, documents and access arrangements to check with the clinic. Ask staff directly for medical preparation instructions.

</details>

<details>
<summary><strong>Use voice input or read-aloud</strong></summary>

Select English, हिन्दी or Hinglish. The browser provides speech recognition and playback where supported. Hinglish uses the Hindi speech setting. You can correct the transcript, type instead or use **Read aloud** to check a proposed visit.

The browser may send audio to its speech provider. Leave sensitive medical details out of requests.

</details>

## Engineering

| Component | Current behaviour |
| --- | --- |
| [Voice and text intake](src/CareNavigator.jsx#L193-L245) | Keyword matching identifies common administrative requests. The user chooses the date and time explicitly. |
| [Visit planning](src/CareNavigator.jsx#L247-L273) | Rejects past times and clashes with other visits in the session. Updating a visit keeps its original identifier. |
| [Calendar export](src/CareNavigator.jsx#L117-L134) | Creates an iCalendar file in the browser using UTC timestamps, a stable event ID and an optional alert. It omits the transcript and clinic name. |
| [Privacy](src/CareNavigator.jsx#L136-L155) | React keeps visits and activity in memory. No patient account, database or API key is required. |

Our next goal is to connect clinic scheduling with accessible transport. A patient can arrive before an appointment and still miss registration. The planner needs to account for both deadlines.

<details>
<summary>Why we chose this problem</summary>

A [2025 study in Mohali, Punjab](https://pubmed.ncbi.nlm.nih.gov/41214732/) reported 13–17% referral adherence across three diabetic retinopathy screening groups. Participants described transport and cost among the barriers to follow-up.

We designed the journey around people who make repeated visits, older adults, patients with disabilities, regional-language speakers and caregivers who help arrange travel.

</details>

## Routing experiment

We tested every combination of clear, moderate and heavy traffic on the [six roads in our routing model](src/main.jsx#L75-L114). That gives **3⁶ = 729 scenarios** for each time budget. The numbers on the map are minutes in clear traffic. The direct route goes through C. The bypass goes through A and B.

```mermaid
flowchart LR
    P(["Pickup"]) -->|4.4| C((C))
    C -->|3.8| D((D))
    P -->|1.9| A((A))
    A -->|4.5| B((B))
    B -->|5.6| D
    D -->|1.8| H(["Hospital"])
    classDef stop fill:#ddf7f0,stroke:#0b8276,color:#114f49
    classDef bypass fill:#e2efff,stroke:#3375af,color:#143d6d
    class P,H stop
    class A,B bypass
```

| Time until check-in closes | Direct route works | Only bypass works | Neither works |
| --- | ---: | ---: | ---: |
| **15 minutes** | **216** | **16** | **497** |
| 20 minutes | 432 | 55 | 242 |
| 25 minutes | 648 | 39 | 42 |

With 15 minutes to travel, the bypass met the deadline in 16 cases where the direct route failed. In **497 of 729 cases**, both routes missed the deadline. That’s why the next version should check the pickup and the appointment together.

All scenarios carry equal weight. These counts describe a synthetic network and cannot predict real patient outcomes.

<details>
<summary><strong>Reproduce the results or try a different deadline</strong></summary>

The direct route is `Pickup → C → D → Hospital`. The bypass is `Pickup → A → B → D → Hospital`. Both share the final road. We ran A\* search with no blocked roads and checked its travel times against both paths.

Run this independent calculation with Node.js. Change `budgets` to test another deadline. Each road’s travel time is multiplied by 1 for clear traffic, 1.6 for moderate traffic or 3 for heavy traffic.

```js
const budgets = [15, 20, 25]
const traffic = [1, 1.6, 3]
let cases = [[]]
for (let road = 0; road < 6; road++) {
  cases = cases.flatMap(row => traffic.map(level => [...row, level]))
}

for (const minutes of budgets) {
  const count = { direct: 0, bypass: 0, missed: 0 }
  for (const [pc, cd, dh, pa, ab, bd] of cases) {
    const direct = 4.4 * pc + 3.8 * cd + 1.8 * dh
    const bypass = 1.9 * pa + 4.5 * ab + 5.6 * bd + 1.8 * dh
    if (direct <= minutes) count.direct++
    else if (bypass <= minutes) count.bypass++
    else count.missed++
  }
  console.log(minutes, count)
}
```

</details>

## How CARE-OS works

We designed **CARE-OS** (Coordinated Autonomous Recovery and Execution Orchestration System) to connect appointment scheduling and transport. In this planned multi-agent system, a supervisor will delegate availability checks, ask for approval and verify each service record. If a slot disappears, the patient gets a revised plan to review.

```mermaid
flowchart TD
    A(["Patient request"]) -->|Routine| B["Check clinic and ride together"]
    A -->|Unclear or clinical| H["Ask for clarification or staff help"]
    B --> C["Review the plan with the patient"]
    C -->|Declined| K["Keep current bookings"]
    C -->|Approved| D["Book and verify both records"]
    D -->|Confirmed| F(["Update reminders"])
    D -->|Conflict| B
    D -->|Still uncertain| H
    classDef patient fill:#ddf7f0,stroke:#0b8276,color:#114f49
    classDef hold fill:#fff0d7,stroke:#b57617,color:#734306
    class A,C,F patient
    class H,K hold
```

<details>
<summary><strong>Meet the nine planned agents</strong></summary>

| Role | Responsibility |
| --- | --- |
| Voice | Capture speech or text, clarify missing details and read the plan back. |
| Supervisor | Track dependencies and permissions across tasks. |
| Hospital | Find a facility with the requested service and accessibility features. |
| Appointment | Check slots, offer alternatives and manage approved reservations. |
| Transport | Match the vehicle and arrival time to registration. |
| Knowledge | Retrieve clinic-approved instructions with a source. |
| Follow-up | Schedule reminders and share only authorised updates. |
| Verification | Match the result to the approved plan and provider record. |
| Recovery | Keep valid reservations and revise only the steps affected by a disruption. |

</details>

<details>
<summary><strong>How the agents will avoid duplicate bookings</strong></summary>

- **Patient Journey Compiler** turns the request into linked tasks. The registration deadline sets the latest possible arrival.
- **Self-Healing Coordination Engine** checks which tasks failed. A pending reminder leaves the confirmed appointment intact.
- **Proof-of-Completion Protocol** ties each claim to a record. The booking record must match the approved slot. A scheduled message needs a notification record. Delivery needs its own receipt.

After a timeout, the verifier will look up the original request ID before retrying. A conflicting record calls for a new plan and renewed approval. If records remain unclear, staff take over.

</details>

## Roadmap

| Phase | What we will test |
| --- | --- |
| 1 · Multilingual intake | Switch languages mid-request, correct a date by voice and complete the same task with a keyboard or screen reader. |
| 2 · Task memory | Resume an interrupted visit after identity verification without repeating confirmed steps. |
| 3 · Connected services | Coordinate calendars, approved instructions, reminders and rides across a test network of 3 hospitals, 10 providers and 5 accessible vehicles. |
| 4 · Recovery | Handle travel delays, cancellations and timeouts without duplicate reservations or unapproved changes. |
| 5 · Evaluation | Compare manual coordination, fixed automation and CARE-OS on the same 100 synthetic journeys. |

<details>
<summary><strong>What counts as success across 100 journeys?</strong></summary>

These are future targets. The routing experiment measures travel time only.

| Metric | Target |
| --- | ---: |
| Feasible requests completed and verified | ≥90% |
| Recoverable disruptions resolved | ≥85% |
| Reduction in manual steps from the baseline | ≥50% |
| Completion claims backed by service records | 100% |
| Unauthorised actions | 0 |
| Duplicate reservations | 0 |

</details>

<details>
<summary><strong>Future pilots and technology options</strong></summary>

After testing the 100 journeys, we aim to run supervised pilots with authorised hospitals and transport partners. We want patients to repeat fewer details and staff to spend less time reconciling bookings. Priorities include more Indian languages, low-bandwidth access, accessible pickup preferences and revocable caregiver permissions.

| Layer | Candidates for evaluation |
| --- | --- |
| Voice and planning | OpenAI realtime voice, Gemini and LangGraph |
| Scheduling and routing | NetworkX, OR-Tools and the existing A\* route calculation |
| Approved clinic information | PostgreSQL and pgvector with document references |
| Coordination and monitoring | Python, FastAPI, Redis Streams, WebSockets and OpenTelemetry |
| Partner services | Hospital calendars, travel-time estimates and SMS or WhatsApp services |

</details>

## Safety and privacy

ResQRoute handles **administrative tasks only**. Diagnosis, prescriptions, treatment and emergency triage belong with qualified professionals. **Clinic help** directs patients to contact the clinic. No staff or emergency services are connected.

Before connecting to patient records, the system must verify identity, collect only necessary details and obtain permission before booking, changing, cancelling or sharing anything. It must also restrict access by role, encrypt data in transit and at rest, redact audit logs and enforce retention limits.

## Run locally

The frontend uses React, Vite, CSS and SVG. To get started, install Node.js 22.12 or newer with npm. No backend, account or API keys are required.

```bash
git clone https://github.com/vishal-cody/ResqRoute.git
cd ResqRoute
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview, run `npm run build` followed by `npm run preview`.

## Team Enigma

| Member | Institution |
| --- | --- |
| Rupesh | IIITM Gwalior |
| Vishal | IIITM Gwalior |
| Khushi | ITM University |
| Gauri | MITS-DU |

[Back to visit planning ↑](#plan-a-visit)
