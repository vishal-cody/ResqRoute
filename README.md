# ResQRoute

**Problem Statement 03 — CareNavigator** · GENISYS E-SUMMIT ’27 · Team Enigma

ResQRoute is a voice-first healthcare coordination assistant. Patients can request a visit in English, Hindi or Hinglish and review each change before confirming it in the demo. Our next milestone connects clinic schedules with accessible transport, so a change in traffic can trigger a new plan for the patient to approve.

**[Try the Care Assistant](https://resqroute-by-team-enigma.vercel.app/)** · [Dispatch simulation](https://resqroute-by-team-enigma.vercel.app/#dispatch) · [CARE-OS design](#how-care-os-works) · [Roadmap](#roadmap) · [Run locally](#run-locally)

> [!NOTE]
> The live React demo uses sample data and browser memory. Bookings, reminders and staff handoffs are simulated. Refreshing the page resets the session. Use fictional details only.

## Try the appointment demo

> “Meri Friday wali eye clinic appointment Monday subah 10 baje shift kar do. Ek din pehle SMS bhi bhej dena.”
>
> *Move my Friday eye appointment to Monday at 10 AM and send me a text the day before.*

1. Open the [Care Assistant](https://resqroute-by-team-enigma.vercel.app/) and select **Try a Hinglish request**. You can also type or use the microphone.
2. Monday at 10 AM is full. Select **10:30 AM**. The original Friday visit stays in place while you review the change.
3. Leave the SMS reminder checked and select **Confirm change**. The visit is confirmed, but the simulated reminder check times out.
4. Select **Check reminder again**, then open **My visits** and **Activity**. You should see one rescheduled visit and a reminder for the day before. The retry updates the reminder without creating a second appointment.

**Visit instructions** opens the sample clinic guide. **Staff assistance** demonstrates a handoff. **Reset demo** restores the original visit.

## Why the journey matters

A patient can reach the hospital before their appointment and still miss the registration deadline. Changing the appointment then means rearranging the ride, calling a caregiver and updating a reminder. ResQRoute is designed to keep those decisions together.

A [2025 study in Mohali, Punjab](https://pubmed.ncbi.nlm.nih.gov/41214732/) reported 13–17% referral adherence across three diabetic retinopathy screening groups. Participants described transport and financial barriers among several reasons for missed follow-ups.

ResQRoute focuses on people who make regular visits, older adults, people with disabilities, regional-language speakers and the caregivers who help them.

## What works today

| Area | In the live demo | Next improvement |
| --- | --- | --- |
| Voice and text | Select a language, correct a transcript, type a request or hear a visit read aloud where supported. | Detect language changes and clarify uncertain dates, names and accessibility needs. |
| Appointments | Browse three sample clinics, choose an available time and approve a booking or change. | Verify patient identity, recheck availability and read back the provider's reservation record. |
| Follow-up | View sample instructions, retry a pending reminder and inspect session activity. | Retrieve approved clinic guidance, verify notification status and resume interrupted tasks. |
| Transport | The [separate dispatch demo](https://resqroute-by-team-enigma.vercel.app/#dispatch) shows simulated vehicles, hospital capacity and traffic-aware A\* routing. | Match an accessible vehicle to the appointment and check arrival against the registration deadline. |

The [Care Assistant](src/CareNavigator.jsx) uses rule-based intent matching and React state. Voice input is optional. Select the language, grant microphone access and review the transcript before sending. Your browser may send audio to its speech service. The [dispatch simulation](src/main.jsx) runs independently and cannot summon an ambulance.

## How CARE-OS works

**CARE-OS** (Coordinated Autonomous Recovery and Execution Orchestration System) is our design for a multi-agent AI system that coordinates care. A supervisor assigns tasks to specialists, checks permissions and tracks outcomes. The nine roles below describe the planned architecture. The live demo runs entirely in the browser.

```mermaid
flowchart TD
    A["Understand the request"] --> B{"Administrative and clear?"}
    B -->|No| H["Clarify or involve staff"]
    B -->|Yes| C["Plan tasks and delegate checks"]
    C --> D{"Patient approves the plan?"}
    D -->|Declines| S["Keep existing bookings"]
    D -->|Requests changes| R["Replan affected tasks"]
    D -->|Approves| E["Execute and verify against records"]
    E -->|Verified| M["Report status and monitor"]
    E -->|Uncertain| V["Check records before retrying"]
    V -->|Verified| M
    V -->|Conflict| R
    V -->|Unresolved| H
    M -->|Disruption| R
    R --> C
```

<details>
<summary>Responsibilities of the nine CARE-OS agents</summary>

| Agent role | Responsibility |
| --- | --- |
| Voice | Capture the request, clarify missing details and read back the plan. |
| Supervisor | Track dependencies, delegate independent checks and pause for approval. |
| Hospital | Find facilities that offer the requested service and meet access needs. |
| Appointment | Check slots, propose alternatives and manage approved reservations. |
| Transport | Match vehicle accessibility, pickup time and travel time to registration. |
| Knowledge | Retrieve clinic-approved instructions and identify their source. |
| Follow-up | Schedule reminders and send only the updates authorised for a caregiver. |
| Verification | Compare service records against the approved plan before reporting success. |
| Recovery | Preserve valid reservations and revise only the steps affected by a disruption. |

</details>

Three mechanisms connect the agents.

- **Patient Journey Compiler** — Turn the request into tasks with dependencies. A pickup must allow enough time for registration.
- **Self-Healing Coordination Engine** — Replan the affected tasks. A failed reminder check should leave the confirmed visit intact.
- **Proof-of-Completion Protocol** — Match each success claim to a service record. Scheduling an SMS and delivering it require different evidence.

## The next demo — Meera’s journey

> “Kal subah mera eye check-up book karna hai. Main dus baje se pehle nahi nikal sakti. Wheelchair wali gaadi bhi chahiye aur meri beti ko details bhej dena.”

Meera wants an eye appointment and a wheelchair-accessible vehicle. She cannot leave before 10 AM and wants her daughter to receive the details. In this test scenario, traffic pushes travel time to 19 minutes.

| All times in IST | After traffic increases | Alternative for Meera to approve |
| --- | --- | --- |
| Vehicle pickup | 10:00 AM | 10:45 AM |
| Travel time | 19 minutes | 19 minutes |
| Expected arrival | 10:19 AM | 11:04 AM |
| Registration deadline | 10:15 AM | 11:15 AM |
| Appointment | 10:30 AM | 11:30 AM |
| Time before registration closes | **4 minutes late** | **11 minutes early** |

Meera cannot leave any earlier. Before changing either reservation, the assistant should ask her directly.

> “Meera ji, 10:15 baje tak registration nahi ho payega. Kya main appointment 11:30 baje aur pickup 10:45 baje kar doon?”

After approval, CARE-OS should verify both reservations, preserve verified documents, update the reminder and share only the details Meera approves with her daughter. If Meera declines, her bookings stay unchanged.

## Roadmap

| Phase | Update | How we will test it |
| --- | --- | --- |
| 1 · Multilingual intake | Improve code-switching, spoken corrections, keyboard navigation and screen-reader support. | Check that equivalent requests in Hindi, English and Hinglish produce the same date, location and access needs. |
| 2 · Planning and memory | Add a supervisor, shared task state and approval checkpoints. | Resume an interrupted conversation after identity verification without repeating completed work. |
| 3 · Service coordination | Connect simulated calendars, transport, approved documents and notifications. | Demonstrate one approved journey across a test network of 3 hospitals, 10 providers and 5 accessible vehicles. |
| 4 · Recovery | Monitor cancellations, traffic changes and uncertain tool responses. | Reproduce Meera’s delay, preserve valid bookings and prevent duplicate reservations after a timeout. |
| 5 · Validation | Test 100 synthetic journeys, including incomplete information and service failures. | Compare manual coordination, fixed automation and CARE-OS on the same cases. |

### Future scope and expected impact

After simulation testing, we aim to work with authorised hospitals and transport partners on supervised pilots. Priorities include additional Indian languages, low-bandwidth access, accessible pickup preferences and caregiver permissions that patients can revoke. We want patients to repeat fewer details and staff to spend less time reconciling conflicting bookings.

<details>
<summary>Technology under consideration for CARE-OS</summary>

| Layer | Candidates |
| --- | --- |
| Conversation and planning | OpenAI realtime voice, Gemini for structured plans and LangGraph for workflow checkpoints |
| Scheduling and routing | NetworkX for task dependencies, OR-Tools for scheduling and the existing A\* route calculation |
| Approved information | PostgreSQL and pgvector for retrieving hospital documents with source references |
| Coordination services | Python, FastAPI, Redis Streams, WebSockets and OpenTelemetry |
| Partner connections | Authorised hospital calendars, travel-time estimates and SMS or WhatsApp services |

These are options for later phases. Running the frontend requires no backend or API keys.

</details>

## Evidence and evaluation

### Routing experiment

We tested all **729 combinations** of clear, moderate and heavy traffic across the six roads in the [routing model](src/main.jsx#L75-L114). With a 10:00 AM pickup and a 10:15 AM registration deadline, the travel budget was 15 minutes.

| Outcome | Scenarios | Share |
| --- | ---: | ---: |
| Direct route meets the deadline | 216 | 29.6% |
| A different route restores feasibility | 16 | 2.2% |
| Neither route meets the deadline | 497 | 68.2% |
| **Total** | **729** | **100%** |

In 497 cases, changing the route alone could not solve the timing conflict. That is why the next update checks the pickup and appointment together. All combinations carry equal weight. These results describe a synthetic road network and cannot estimate real-world missed visits.

<details>
<summary>How to reproduce the routing comparison</summary>

Enumerate all six-edge assignments using the traffic multipliers 1.0, 1.6 and 3.0 with no blocked roads. For each assignment, sum the adjusted times on the direct route `P → C → D → H`. If the sum exceeds 15 minutes, compare `calculateRoute(false, traffic).adjustedEta` with the same limit. Count the case as recovered only if the alternative is within 15 minutes. Use unrounded times throughout.

</details>

### Targets for the 100-journey evaluation

We will compare CARE-OS with manual coordination and fixed automation on the same synthetic journeys. These are **targets**, separate from the routing results.

| Metric | Target |
| --- | ---: |
| Feasible requests completed and verified | ≥90% |
| Recoverable disruptions resolved | ≥85% |
| Reduction in manual steps compared with manual coordination | ≥50% |
| Completion claims backed by service records | 100% |
| Unauthorised actions | 0 |
| Duplicate reservations | 0 |

## Safety and privacy

ResQRoute covers **administrative coordination only**. Diagnosis, prescribing, treatment decisions and emergency triage belong to qualified professionals. The original dispatch simulation’s symptom classifier is outside the CareNavigator workflow. The demo has no live staff or emergency connection.

Before handling real patient data, CARE-OS must meet these requirements.

- Verify identity and collect only the information needed for the task. Require explicit approval before booking, changing or cancelling a service, arranging transport or sharing information.
- Keep consent, deadlines, task status and service references together. Restrict access by role, encrypt data in transit and at rest, redact audit logs and enforce retention limits.
- Check existing reservations by request ID after timeouts. Ask for renewed approval when material details change. Escalate unresolved conflicts, uncertain requests and clinical questions to a qualified human.

## Run locally

The frontend uses React, Vite, plain CSS and SVG. Install Node.js and npm, then run the following commands.

```bash
git clone https://github.com/vishal-cody/ResqRoute.git
cd ResqRoute
npm ci
npm run dev
```

Open the URL printed by Vite for the Care Assistant. Select **Dispatch demo** in the footer, then **START AI PITCH DEMO** for the original simulation. Run `npm run build` to create a production build and `npm run preview` to inspect it locally.

## Team Enigma

| Member | Institution |
| --- | --- |
| Rupesh | IIITM Gwalior |
| Vishal | IIITM Gwalior |
| Khushi | ITM University |
| Gauri | MITS-DU |
