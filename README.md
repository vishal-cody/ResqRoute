# CareNavigator

**Problem Statement 03 · A voice-first agentic healthcare coordination system**

CareNavigator would let patients find a service, book or reschedule a visit, hear clinic instructions and set reminders in their preferred language.

> [!IMPORTANT]
> **CareNavigator is a proposal.** The [runnable demo](#run-the-existing-resqroute-demo) is **ResQRoute**, an emergency dispatch simulation built for the Razorpay AI Buildathon. All CareNavigator workflows below are planned.

## Why coordination matters

When a clinic moves a visit, the reminder may still point to the old date. CareNavigator would check the appointment and the reminder separately, so the patient knows exactly what changed.

## A proposed conversation

> **Patient** — “Meri Friday wali eye clinic appointment Monday subah 10 baje shift kar do. Ek din pehle SMS bhi bhej dena.”
>
> *“Move my Friday eye clinic appointment to Monday at 10 AM. Send me a text the day before.”*

After verifying the patient's identity and checking the calendar, the assistant would continue in Hinglish.

> **CareNavigator** — “Monday ko 10 baje ka slot full hai. 10:30 ya 11 baje chalega?”
>
> **Patient** — “10:30 theek hai.”
>
> **CareNavigator** — “Friday, 8 January ki eye clinic appointment Monday, 11 January 2027 ko subah 10:30 baje kar doon? Sunday ko isi time aapke registered number par SMS bhej doon?”
>
> **Patient** — “Haan, dono kar do.”

Suppose the clinic confirms the change but the reminder service times out.

> **CareNavigator** — “Monday, 11 January ko subah 10:30 baje aapki appointment confirm hai. SMS reminder schedule hua ya nahi, main abhi check kar rahi hoon.”
>
> *“Your appointment is confirmed for Monday, 11 January at 10:30 AM. I’m still checking whether the SMS reminder was scheduled.”*

## How the agents would work together

The proposed prototype would use a simulated patient registry, clinic calendar, service directory and notification service. A coordinator would save the task ID, current step, consent, confirmed choices and tool references so patients could resume later.

| Step | Responsible agent | Action in this example |
| --- | --- | --- |
| Understand | Conversation and intake | Identify both requests. Collect only the required patient details and verify identity through the clinic's approved process before accessing records. |
| Plan | Coordinator | Find the existing visit. Make the reminder depend on a verified appointment change. |
| Delegate | Appointment and information agents | Check openings, offer alternatives and retrieve the clinic's visit instructions. |
| Execute | Appointment agent | Read back the clinic, date and time. Submit the change only after the patient confirms. |
| Verify | Verification and reminder agents | Read back the new booking and check that the clinic released the old slot. Schedule the agreed SMS and verify its time and status. |
| Re-plan | Coordinator | After a timeout, look up the reminder by request ID before retrying. Leave the verified booking intact and escalate unresolved failures to staff. |

If the reminder lookup succeeds, the assistant could report **“SMS scheduled for Sunday, 10 January at 10:30 AM IST.”** Delivery would require a separate receipt.

If someone else takes the selected slot, the assistant would preserve the original booking, check availability again and ask the patient to approve a new time.

## Voice and text

- Multilingual speech recognition would transcribe Hindi, English and mixed Hindi-English speech. Language detection would guide spoken replies through text-to-speech. Patients could type instead or correct a transcript.
- The intake agent would ask patients to clarify uncertain names, dates and times. For new bookings, it would search an approved directory by service and location, check availability and ask for confirmation before booking.

## Privacy and clinical boundaries

- Ask for consent before processing voice or scheduling notifications. Collect only the details the clinic requires. Discard raw audio by default.
- Encrypt data in transit and at rest, restrict access by role and limit retention. Show patients their task history. Log confirmations, tool actions and outcomes for audit.
- Share preparation instructions only from clinic-approved material. Identify the source and refer missing or conflicting guidance to staff.
- Pause and involve a human for clinical questions, possible emergencies or unresolved ambiguity. Share only the context needed for handoff. **No diagnosis, prescriptions, treatment recommendations or autonomous emergency triage.** Qualified healthcare professionals make all clinical decisions.

## Run the existing ResQRoute demo

The current React and Vite app uses plain CSS, an SVG map and local React state. It simulates dispatch, traffic-aware A\* routing, hospital capacity and a Razorpay payment screen. Its rule-based symptom classifier belongs only to the original simulation and is outside CareNavigator's scope.

The demo requires Node.js and npm.

```bash
git clone https://github.com/vishal-cody/ResqRoute.git
cd ResqRoute
npm install
npm run dev
```

Open the local URL printed by Vite and select **START AI PITCH DEMO** in the top navigation bar. The five-step simulation uses sample data. It does not contact emergency services, book appointments or process payments.
