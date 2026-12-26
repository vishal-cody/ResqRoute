<h1 align="center">ResQRoute</h1>

<p align="center">
  <strong>Voice-first healthcare coordination in English, Hindi and Hinglish</strong><br>
  Team Enigma · CareNavigator · Problem Statement 03 · GENISYS E-SUMMIT ’27
</p>

<p align="center">
  <a href="https://resqroute-by-team-enigma.vercel.app/"><strong>🎙️ Open the Care Assistant ↗</strong></a>
  &nbsp; · &nbsp;
  <a href="https://resqroute-by-team-enigma.vercel.app/#dispatch">🚑 Dispatch simulation ↗</a>
</p>

<p align="center">
  <a href="#try-it-with-aanya">Try it</a> ·
  <a href="#can-meera-check-in-on-time">Solve a case</a> ·
  <a href="#routing-experiment">See the results</a> ·
  <a href="#how-care-os-works">Explore CARE-OS</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="#run-locally">Run locally</a>
</p>

**Your appointment is confirmed, but the reminder check timed out. Do you need to book again?**

With ResQRoute, you keep your appointment and retry just the reminder. You can speak or type a request, compare available times and review the details before anything changes.

> [!NOTE]
> **Use fictional details only.** This browser demo simulates appointments, reminders and staff handoffs. It cannot contact a clinic, send a text or dispatch a vehicle. Refreshing clears the session.

## Try it with Aanya

Aanya has an eye appointment on Friday, 8 January 2027. She wants to move it to Monday and get a reminder.

> “Meri Friday wali eye clinic appointment Monday subah 10 baje shift kar do. Ek din pehle SMS bhi bhej dena.”
>
> *Move my Friday eye appointment to Monday at 10 AM and text me the day before.*

1. Open the [Care Assistant](https://resqroute-by-team-enigma.vercel.app/) and select **Try a Hinglish request**. No microphone needed.
2. Monday at 10 AM is full. Choose **10:30 AM**. Notice that **Next appointment** still shows Friday.
3. Keep **SMS one day before** checked and select **Confirm change**. You’ll see **Visit confirmed** and a message that the SMS check timed out.
4. Select **Check reminder again**, then inspect **My visits** and **Activity**.

<details>
<summary><strong>Did it work? Reveal the expected result</strong></summary>

| Where to look | What you should see |
| --- | --- |
| My visits | One eye clinic visit on Monday, 11 January at 10:30 AM IST |
| Visit confirmed, after retry | SMS scheduled for Sunday, 10 January at 10:30 AM IST |
| Activity | One reschedule and one reminder verification, newest first |

[The retry function](src/CareNavigator.jsx#L245-L258) clears the pending reminder on the matching visit. It never calls the booking function again.

**Try a variation.** Use **Reset demo** and repeat steps 1–3. This time, go straight to **My visits** and select **Check pending reminder**. Both paths should lead to the same result.

</details>

<details>
<summary><strong>Try four more requests in three languages</strong></summary>

Select **Reset demo** before each example. Type the request or choose a language, tap the microphone, review the transcript and send it.

| Say or type | What to check |
| --- | --- |
| `Find a clinic` | Browse three sample clinics in Gwalior. Pick Dental clinic to book a new visit. |
| `मेरी अपॉइंटमेंट बदल दो` | Choose another slot, then leave before confirming. Friday should still appear in **My visits**. |
| `Meri eye clinic visit ke liye kya laana hai?` | Find the reception desk, check-in time and source of the sample instructions. |
| `I need staff assistance` | Select **Simulate staff handoff**. Check **Activity** and confirm that the visit is unchanged. |

Voice support depends on the browser. It may send audio to its speech service. Hinglish uses the Hindi speech setting. **Read aloud** is available on the review screen in supported browsers.

</details>

<details>
<summary><strong>Explore the original dispatch simulation</strong></summary>

Open the [dispatch demo](https://resqroute-by-team-enigma.vercel.app/#dispatch) and select **START AI PITCH DEMO**. Watch the five stages, especially the route change when traffic increases. You can also explore vehicle availability, hospital capacity and simulated payments.

This separate prototype supplies the road model for our experiment. Its symptom classifier is outside the CareNavigator workflow and has no clinical use.

</details>

## Can Meera check in on time?

The appointment and dispatch demos run separately today. Our **next milestone** is to match an appointment with an accessible ride.

Meera needs a wheelchair-accessible ride and cannot leave before **10:00 AM**. Her appointment is at **10:30 AM**, but registration closes 15 minutes before each visit. With traffic, the fastest journey takes **19 minutes**.

**What would you offer Meera?** Open a choice to see what happens.

<details>
<summary><strong>A</strong> · Keep the 10:00 pickup and the 10:30 appointment</summary>

She arrives at **10:19 AM**. That is 11 minutes before her appointment, but **4 minutes after the 10:15 AM registration deadline**. A calendar check alone would miss the conflict.

</details>

<details>
<summary><strong>B</strong> · Move the pickup to 9:55</summary>

She would arrive at **10:14 AM**, with a minute to spare. But Meera told us she cannot leave before 10. A workable plan must respect that constraint.

</details>

<details>
<summary><strong>C</strong> · Offer a 10:45 pickup and an 11:30 appointment</summary>

With the same 19-minute journey, Meera arrives at **11:04 AM**. Registration for this slot closes at **11:15 AM**, leaving **11 minutes** to spare.

> “Meera ji, 10:15 baje tak registration nahi ho payega. Kya main appointment 11:30 baje aur pickup 10:45 baje kar doon?”

The assistant should check both openings and ask Meera before changing anything. If she agrees, it should verify both reservations, update the reminder and send her daughter only the details Meera approves. If she declines, her original bookings stay in place.

</details>

<details>
<summary>Why we chose this problem</summary>

A [2025 study in Mohali, Punjab](https://pubmed.ncbi.nlm.nih.gov/41214732/) reported 13–17% referral adherence across three diabetic retinopathy screening groups. Participants described transport and cost among the barriers to follow-up.

We designed the journey around people who make repeated visits, older adults, patients with disabilities, regional-language speakers and caregivers who help arrange travel.

</details>

## Routing experiment

We tested every combination of clear, moderate and heavy traffic on the [six roads in the dispatch model](src/main.jsx#L75-L114). That gives **3⁶ = 729 scenarios** for each time budget. The numbers on the map are minutes in clear traffic. The direct route goes through C. The bypass goes through A and B.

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

The direct route is `Pickup → C → D → Hospital`. The bypass is `Pickup → A → B → D → Hospital`. Both share the final road. We ran the app’s A\* search with no blocked roads and checked its travel times against both paths.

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

<details>
<summary><strong>See the frontend changes and browser checks</strong></summary>

| Engineering decision | How we checked it |
| --- | --- |
| [Load dispatch only on demand](src/index.jsx#L5-L22) | Initial Care Assistant JavaScript and CSS fell from 291,544 to 223,846 bytes, **23.2% smaller** before compression. Dispatch assets loaded only after opening that view. |
| [Keep a draft until consent](src/CareNavigator.jsx#L294-L314) | Changed the proposed time before confirming and checked that the original visit stayed intact. |
| [Let patients correct speech input](src/CareNavigator.jsx#L197-L221) | Tested an editable simulated transcript and the fallback when speech recognition was unavailable. |
| [Keep both demos usable](src/index.jsx) | Checked the assistant home screen at six widths from 320 to 1440 px and ran the five-stage dispatch simulation in Chromium. |

These were local checks during the [frontend cleanup](https://github.com/vishal-cody/ResqRoute/commit/2d6db4614ca1dd7e210758dc44dadb48cc059c9c). The size comparison uses production builds from [before](https://github.com/vishal-cody/ResqRoute/tree/d59aebb2b7dddad43ec535cd2a6af234b5492afe) and [after](https://github.com/vishal-cody/ResqRoute/tree/2d6db4614ca1dd7e210758dc44dadb48cc059c9c) that change. We did not measure speech accuracy or real-world loading speed.

</details>

## How CARE-OS works

**Today**, the [Care Assistant](src/CareNavigator.jsx#L161-L195) matches keywords to a small set of tasks. React keeps the draft, visits and activity in memory. The [dispatch simulator](src/main.jsx) calculates routes separately.

We designed **CARE-OS** (Coordinated Autonomous Recovery and Execution Orchestration System) to connect the two workflows. In this planned multi-agent system, a supervisor will delegate availability checks, ask for approval and verify each service record. If a slot disappears, the patient gets a revised plan to review.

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

- **Patient Journey Compiler** turns the request into linked tasks. Meera’s registration deadline sets the latest possible arrival.
- **Self-Healing Coordination Engine** checks which tasks failed. A pending reminder leaves the confirmed appointment intact.
- **Proof-of-Completion Protocol** ties each claim to a record. The booking record must match the approved slot. A scheduled message needs a notification record. Delivery needs its own receipt.

After a timeout, the verifier will look up the original request ID before retrying. A conflicting record calls for a new plan and renewed approval. If records remain unclear, staff take over.

</details>

## Roadmap

| Phase | What we will test |
| --- | --- |
| 1 · Multilingual intake | Switch languages mid-request, correct a date by voice and complete the same task with a keyboard or screen reader. |
| 2 · Task memory | Resume an interrupted visit after identity verification without repeating confirmed steps. |
| 3 · Connected services | Coordinate calendars, approved instructions, reminders and rides across 3 simulated hospitals, 10 providers and 5 accessible vehicles. |
| 4 · Recovery | Handle Meera’s delay, cancellations and timeouts without duplicate reservations or unapproved changes. |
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

After simulation testing, we aim to run supervised pilots with authorised hospitals and transport partners. We want patients to repeat fewer details and staff to spend less time reconciling bookings. Priorities include more Indian languages, low-bandwidth access, accessible pickup preferences and revocable caregiver permissions.

| Layer | Candidates for evaluation |
| --- | --- |
| Voice and planning | OpenAI realtime voice, Gemini and LangGraph |
| Scheduling and routing | NetworkX, OR-Tools and the existing A\* route calculation |
| Approved clinic information | PostgreSQL and pgvector with document references |
| Coordination and monitoring | Python, FastAPI, Redis Streams, WebSockets and OpenTelemetry |
| Partner services | Hospital calendars, travel-time estimates and SMS or WhatsApp services |

</details>

## Safety and privacy

ResQRoute handles **administrative tasks only**. Clinical questions, diagnosis, prescriptions, treatment and emergency triage belong with qualified professionals. The demo’s **Staff assistance** screen simulates a handoff. No staff or emergency services are connected.

Before using real patient data, the system must verify identity, collect only necessary details and obtain permission before booking, changing, cancelling or sharing anything. It must also restrict access by role, encrypt data in transit and at rest, redact audit logs and enforce retention limits.

## Run locally

The demo uses React, Vite, CSS and SVG. To get started, install Node.js 22.12 or newer with npm. No backend, account or API keys are required.

```bash
git clone https://github.com/vishal-cody/ResqRoute.git
cd ResqRoute
npm ci
npm run dev
```

Open the URL printed by Vite. Select **Dispatch demo** in the footer to switch demos. For a production preview, run `npm run build` followed by `npm run preview`.

## Team Enigma

| Member | Institution |
| --- | --- |
| Rupesh | IIITM Gwalior |
| Vishal | IIITM Gwalior |
| Khushi | ITM University |
| Gauri | MITS-DU |

[Back to the walkthrough ↑](#try-it-with-aanya)
