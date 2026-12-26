# ResQRoute

**Our solution to CareNavigator (Problem Statement 03)**

ResQRoute is a voice-first, agentic healthcare coordination system designed to help patients find services, manage appointments, understand clinic instructions and arrange reminders in their preferred language.

[Patient walkthrough](#patient-walkthrough) · [Agent workflow](#agent-workflow) · [Run the demo](#run-the-demo)

## The problem

A patient reschedules a visit over the phone but gets a reminder for the old date. Which time should they trust?

ResQRoute’s approach is to check the clinic calendar and the reminder service separately. That way, the patient can hear that their new appointment is confirmed even while the reminder is still pending.

## Patient walkthrough

In this example, a patient switches between Hindi and English to make two requests in one conversation.

> **Patient** — “Meri Friday wali eye clinic appointment Monday subah 10 baje shift kar do. Ek din pehle SMS bhi bhej dena.”
>
> *“Move my Friday eye clinic appointment to Monday at 10 AM. Send me a text the day before.”*

After the identity check, the clinic calendar shows that 10 AM is full.

> **ResQRoute** — “Monday ko 10 baje ka slot full hai. 10:30 ya 11 baje chalega?”
>
> **Patient** — “10:30 theek hai.”
>
> **ResQRoute** — “Friday, 8 January ki eye clinic appointment Monday, 11 January 2027 ko subah 10:30 baje kar doon? Sunday ko isi time aapke registered number par SMS bhej doon?”
>
> **Patient** — “Haan, dono kar do.”

The clinic confirms the change, but the reminder service times out.

> **ResQRoute** — “Monday, 11 January ko subah 10:30 baje aapki appointment confirm hai. SMS reminder schedule hua ya nahi, main abhi check kar rahi hoon.”
>
> *“Your appointment is confirmed for Monday, 11 January at 10:30 AM. I’m still checking whether the SMS reminder was scheduled.”*

A second check finds the reminder using the original request ID.

> **ResQRoute** — “Sunday, 10 January ko subah 10:30 baje ke liye SMS reminder schedule ho gaya hai.”

## Agent workflow

The design uses a coordinator to delegate work to specialist agents. The tools in this example are a simulated patient registry, service directory, clinic calendar and notification service.

| Step | Responsible agent | Action in this example |
| --- | --- | --- |
| Understand | Conversation and intake | Identify both requests. Collect only the required patient details and verify identity through the clinic's approved process before accessing records. |
| Plan | Coordinator | Find the existing visit. Make the reminder depend on a verified appointment change. |
| Delegate | Appointment and information agents | Check openings, offer alternatives and retrieve the clinic's visit instructions. |
| Execute | Appointment agent | Read back the clinic, date and time. Submit the change only after the patient confirms. |
| Verify | Verification and reminder agents | Check the new booking against the calendar and confirm release of the old slot. Schedule the agreed SMS and verify its time and status. |
| Re-plan | Coordinator | After a timeout, look up the reminder by request ID before retrying. Leave the verified booking intact and escalate unresolved failures to staff. |

Three rules keep the workflow consistent across interruptions and tool failures.

- **Resume safely.** Save the task ID, current step, consent, confirmed choices and tool references. Verify identity before resuming a patient’s task.
- **Reconfirm changes.** If someone else takes the selected slot, preserve the original booking, check availability again and ask the patient to approve a new time.
- **Report verified outcomes.** A scheduling receipt confirms the reminder is queued. Wait for a delivery receipt before reporting it as delivered.

## Voice and text design

- **Language support.** Use multilingual speech recognition for Hindi, English and mixed Hindi-English speech. Detect the patient’s preferred language, let them correct the transcript and use text-to-speech for replies. Offer text input throughout.
- **Service discovery.** Search an approved directory by requested service and location. Check opening times and appointment availability, then offer alternatives if the preferred slot is full.
- **Confirmation.** Clarify uncertain names, dates or times. Read back the clinic, appointment details and reminder preferences before asking for explicit approval.

## Privacy and clinical boundaries

- Ask for consent before processing voice or scheduling notifications. Collect only the details the clinic requires. Discard raw audio by default.
- Encrypt data in transit and at rest, restrict access by role and limit retention. Show patients their task history. Log confirmations, tool actions and outcomes for audit.
- Share preparation instructions only from clinic-approved material. Identify the source and refer missing or conflicting guidance to staff.
- Pause and involve a human for clinical questions, possible emergencies or unresolved ambiguity. Share only the context needed for handoff. **No diagnosis, prescriptions, treatment recommendations or autonomous emergency triage.** Qualified healthcare professionals make all clinical decisions.

## Run the demo

The current ResQRoute build demonstrates coordination through a five-step ambulance dispatch simulation. It uses React, Vite, plain CSS, an SVG map and local state to show traffic-aware A\* routing, hospital capacity and a simulated Razorpay payment screen.

The hands-on demo covers dispatch. The voice and appointment example above illustrates ResQRoute’s design for CareNavigator. The demo’s rule-based symptom classifier is outside the administrative workflow.

The demo requires Node.js and npm.

```bash
git clone https://github.com/vishal-cody/ResqRoute.git
cd ResqRoute
npm install
npm run dev
```

Open the local URL printed by Vite and select **START AI PITCH DEMO** in the top navigation bar. The five-step simulation uses sample data. It does not contact emergency services, book appointments or process payments.
