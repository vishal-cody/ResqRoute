# ResQRoute: The Infrastructure Emergencies Deserve 🚑

<div align="center">
  <h3>Built for the Razorpay AI Buildathon (Open Track)</h3>
  <p>An end-to-end AI dispatch layer connecting citizens, ambulances, and hospitals in real-time.</p>
</div>

---

## 🚨 The Problem: 847 Lives Lost Every Day

India loses **847+ lives every single day** due to delayed emergency medical response. The average ambulance arrival time is **22 minutes**—nearly 3x the global standard of 8 minutes. 

The root cause is not a shortage of ambulances or hospitals. **The problem is a complete lack of integration.**

Currently, emergency response operates in silos:
1. **Manual Dispatch:** Dispatchers guess the severity over the phone and manually call drivers.
2. **Traffic Delays:** Ambulances navigate blindly and get stuck in urban congestion.
3. **Fatal Secondary Transfers:** Ambulances rush patients to the nearest hospital, only to find out they lack the required life-saving machinery (like ventilators or ICU beds). This forces a secondary transfer, which wastes critical time and often leads to death.
4. **Broken Billing:** Emergency transport billing is manual, disputed, and stressful.

---

## 💡 The Solution: ResQRoute

ResQRoute is a centralized, AI-driven dispatch layer that integrates all stakeholders in real-time. Our goal is to cut the 22-minute response time down to **under 7 minutes**.

### 5 Pillars of ResQRoute:

1. **🧠 AI Symptom Triage**
   Instead of guessing, the dispatcher selects symptoms (e.g., Chest Pain, Difficulty Breathing). The AI instantly classifies the priority (CRITICAL) and the required vehicle capability (ICU). Crucially, it provides a transparent **Reasoning Trace** so dispatchers can trust the decision.

2. **🚑 Smart A* Dispatch Engine**
   Our deterministic A* routing engine scores every available ambulance in the city. It prioritizes the *required vehicle capability* over just raw distance, ensuring an ICU ambulance is sent for a cardiac arrest, rather than a closer Basic Life Support (BLS) van.

3. **🏥 Smart Hospital Network (No Secondary Transfers)**
   To prevent fatal secondary transfers, ResQRoute maintains real-time visibility into the hospital network. It looks at live ICU bed counts, ventilator availability, and capacity load. It automatically selects the optimal hospital that has the *exact machinery required* for the patient, and reserves the bed instantly. 

4. **🟢 Green Corridor Automation**
   Dynamic rerouting! If a road is blocked or congested, the A* engine recalculates mid-journey to bypass traffic. Furthermore, it integrates with city infrastructure to override traffic signals to green along the active route.

5. **💳 Razorpay Emergency Settlement**
   The moment the patient is admitted safely, an automated Razorpay settlement is generated. The bill is itemized (transport + ICU equipment + infrastructure fee). One-click payment secures instant settlement for ambulance operators and paves the way for insurance pre-authorization.

---

## 🛠️ Technical Implementation

- **Frontend:** React.js, Vite, Vanilla CSS
- **Routing Engine:** Custom Traffic-Aware A* Search Algorithm running client-side. The algorithm accepts a dynamic traffic multiplier graph to penalize congested edges.
- **State Management:** Complex React state simulating real-time CRUD operations for hospital bed capacity, vehicle GPS tracking, and dispatch timelines.
- **Visuals:** SVG-based geospatial command grid rendered dynamically without heavy mapping libraries.

---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/resqroute.git
   cd resqroute
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Navigate to `http://localhost:5174` (or the port specified in your terminal).

5. **Run the Pitch Demo:**
   Click the **"▶ START AI PITCH DEMO"** button in the top navigation bar to watch a 35-second automated simulation of the entire workflow.

---

## 🏆 Submission for Razorpay AI Buildathon
This project was built to demonstrate a high-impact, real-world application of AI and payment infrastructure in the healthcare sector. No existing system in the world currently executes this end-to-end integration.
