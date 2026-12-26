## MODULE 1: Understanding Operations

---

### 1.1 What Operations Management Is & Organisational Layers

An **operations system** runs activities through a **transformation process** to convert inputs into useful output, involving multiple stakeholders. It applies to both **manufacturing** (raw materials → goods) and **services** (customers → addressed needs). **Operations Management (OM)** aligns three components to beat competitors: **activities (tasks)**, **people**, and **trading partners** (suppliers, distributors, retailers). It turns strategy into action across **Cost**, **Quality**, and **Delivery**.

| OM Layer | Role | Examples / Components |
|----------|------|----------------------|
| **Core Operations** | Actual transformation | • Fabrication, machining, assembly, testing<br>• Service delivery |
| **Operations Support** | Enables core transformation | Planning, procurement/material, maintenance, IT, quality, costing, tooling, design, IE, marketing |
| **Customer Layer** | Receives value | Ultimate customers, dealers, retailers |
| **Supplier Layer** | Feeds inputs | Suppliers, sub-contractors, other service providers |
| **Layer of Innovation** | Builds future capability | R&D, innovation strategy (links customer & core) |

- **Four core OM questions:** right **capacity**? **supply chain** alignment? **productivity** improvement? **quality assurance** (including early detection before defects happen)?

> **CLA:** In operations management, what does the transformation process involve?
> - **Converting inputs into outputs through activities involving multiple stakeholders** ✓\
> *(Trap: outsourcing all production or cutting activities is NOT the definition.)*
>
> **CLA:** What is a common trade-off challenge in manufacturing operations?
> - **Balancing quality, cost, delivery, and flexibility** ✓\
> *(Improving one, e.g., higher quality or faster delivery, often raises cost unless redesigned.)*
>
> **CLA:** What is a main reason organisations need to detect impending quality issues early?
> - **To prevent future quality problems before they happen** ✓\
> *(Example: detecting machine vibration early stops defects half an hour later.)*
>
> **CLA:** Which best describes the role of the operations support layer?
> - **Handles procurement, planning, maintenance, and IT systems that support operations** ✓\
> *(Trap: customer interaction is Customer/Marketing; R&D alone is Layer of Innovation.)*

---

### 1.2 Flow Systems & Operations Complexity

**Volume** and **variety** always trade off. Variety covers **4 dimensions**: products/models, processes, routing, and technology choices. **Complexity** depends on two factors:

1. **Volume–variety interaction** (sets flow type)
2. **Number of stages** (few, some, many).

| Flow System | Volume / Variety | Layout & Routing | Examples (by stages) | Key Risk / Focus | OM Remedies |
|-------------|------------------|------------------|-----------------------------|------------------|-------------|
| **Streamlined (Continuous)** | High / Low | Balanced sequential line | • *Few:* fast food, no-frills airline<br>• *Some:* garments, auto (100–200 stations)<br>• *Many:* petrochemicals | Tiny error or breakdown halts whole line (low buffer) | Work balancing, maintenance, QA |
| **Intermittent** | Mid / Mid | • Batches<br>• Functional / mixed | • *Few:* restaurant, travel agency, DTH<br>• *Some:* computers, PET bottles | Excess coordination, long lead times, WIP, paperwork | **Manage offerings** (modular design, **delayed differentiation**), **divide & rule**, smooth **changeovers** |
| **Jumbled** | Low (often 1) / High | • **Process (functional) layout**<br>• Non-standard routes | • *Few:* eye hospital<br>• *Some:* full-fare airline, software<br>• *Many:* 10-storey multi-specialty hospital, airport, flyover, Boeing/Airbus | High uncertainty, many entities, shared resources, no scale economies | Sub-system thinking, **project management** tools |

- **Discrete vs Process (both Continuous):** **Discrete** has separate stages with possible WIP buffers (auto, fast food). **Process** flows continuously with minimal WIP (petrochemicals, pharma).
- **Separating test — Intermittent vs Jumbled:** Are routings mostly shared/repeated in batches (**Intermittent**), or is each order custom-configured with unique routing (**Jumbled**)?

> **CLA:** In a continuous flow system, what is the focus to ensure smooth operations?
> - **Maintaining a streamlined flow and balancing workstations** ✓
>
> **CLA:** Why can a small quality error cause a major disruption in a continuous flow system?
> - **Continuous flow systems rely heavily on uninterrupted, balanced workstations** ✓\
> *(Trap: they hold minimal buffers, NOT large inventory buffers.)*
>
> **CLA:** "Manage the Offerings" in intermittent flow systems means managing:
> - **Varieties** ✓
>
> **CLA:** Which is an example of an Intermittent Flow System?
> - **Restaurant** ✓\
> *(Trap: car manufacturing and pharma are continuous/streamlined.)*
>
> **CLA:** Which is an example of a Jumbled Flow System?
> - **Construction of an Atomic Power Station** ✓\
> *(Trap: auto assembly, fertilizer, fast food are continuous/streamlined.)*

**PYQ (15 Feb 2026) — Material Handling Manufacturing Firm Case:** *Clues: "~70 different models", "700 machine tools, 50 welding units, 12 presses", "grouped by function", "welding, pressing, and final assembly… common across all product variants", optional add-ons.*

> **PYQ:** Which operations system best describes the firm?
> - **Intermittent flow system** ✓\
> *(Trap: Jumbled flow is tempting due to 70 models, but common core operations and repeated model batches point to intermittent flow.)*
>
> **PYQ:** Where is maximum investment in inventory most likely found?
> - **Raw materials and work-in-progress** ✓\
> *(High customisation makes holding finished goods risky.)*
>
> **PYQ:** Which combination most effectively improves quality, delivery, flexibility, and cost?
> - **Invest in supplier development AND implement lead-time reduction projects** ✓\
> *(Avoid cutting product models — that sacrifices variety.)*

**PYQ (21 Jun 2026) — Precision Pump Manufacturing Firm Case:** *Clues: "45 pump models", "configured after order receipt", "machining, casting finishing, heat treatment, painting, and final assembly", "arranged by function", "jobs wait between departments".*

> **PYQ:** Which production system best describes this factory?
> - **Jumbled flow system** ✓\
> *(Clue: "configured after order receipt" + "each order has different specifications" → non-standard routes.)*
>
> **PYQ:** Which layout is most likely used?
> - **Process layout** ✓\
> *(Machines grouped by function = process layout; product layout is for high-volume standard lines.)*
>
> **PYQ:** Where is the highest inventory likely concentrated?
> - **Raw materials and WIP** ✓
>
> **PYQ:** Which action most improves delivery speed without harming variety?
> - **Reduce machine setup times** ✓\
> *(Faster changeovers cut batch sizes and lead time; stocking all variants balloons inventory.)*

---

### 1.3 Performance Measures, Order Qualifiers & Order Winners

**Operational choices** (e.g., cross-training, SOPs, automation, layout) directly shift performance metrics. **8 core metrics:**

| Metric | Example Measures | IndiGo / Manufacturer Example |
|--------|------------------|-------------------------------|
| **Quality** | PPM, DPMO, Quality costs, **FPY** | Mfg A: **1,400 ppm** vs Mfg B: **8,900 ppm** |
| **Cost** | Inventory (days), procurement, production | • IndiGo: 96 staff/plane<br>• Planes fly ~12 hrs/day |
| **Delivery** | Order fulfilment time, **OTD index**, schedule adherence | Mfg A: 11 days vs Mfg B: 24 days |
| **Flexibility** | No. of models / variations | • Mfg A: 45 models vs Mfg B: 28<br>• Check-in staff doubling as baggage handlers |
| **Responsiveness** | Waiting time, delivery quote | • IndiGo: 4 bag handlers<br>• 20-min aircraft turnaround |
| **Innovation** | No. of new models, patents | — |
| **Learning** | Training time, suggestions/employee | — |
| **Improvement** | NVA content | — |

*(IndiGo: 96 employees/aircraft → Cost; 4 handlers → Responsiveness; check-in doubling as baggage → Cost, Flexibility, Responsiveness; 20-min turnaround → Responsiveness; 12 hrs/day → Cost.)*

- **How to prioritise metrics (3 dimensions):** customer needs (e.g., IRDA survey: "too expensive" 54.9% rural / 57.1% urban), competitor benchmarks (e.g., car delivery 2 weeks vs 3 days best), and emerging trends (expectations, tech, green ops).
- **Separating test — Qualifier vs Winner:** Does it just get you onto the buyer's shortlist (**Order Qualifier** — e.g., tasty food, clean restaurant), or clinch the purchase (**Order Winner**)?

> **CLA:** In a manufacturing firm — D1: hiring an extra technician for daily machine checks; D2: arranging machines to match one product's flow. Impact?
> - **D1 – Increase in cost**<br>**D2 – Decrease in flexibility** ✓\
> *(Trap: product-specific layout cuts flexibility, even though it streamlines one product.)*
>
> **CLA:** In a service firm — D1: training for skill upgradation & multiskilling; D2: SOPs at key steps. Impact?
> - **D1 – Increase in quality**<br>**D2 – Increase in delivery** ✓
>
> **PYQ:** In a service firm — D1: cross-training employees across departments; D2: installing self-service kiosks. Impact?
> - **D1 increases flexibility**<br>**D2 increases speed** ✓
>
> **CLA:** Which IndiGo operational choice primarily impacts responsiveness?
> - **Check-in staff doubling as baggage handlers** ✓\
> *(Trap: staff per aircraft mainly hits cost.)*
>
> **CLA:** Defect rate (400 ppm vs 8,900 ppm) directly affects which performance metric?
> - **Quality** ✓
>
> **CLA:** What are order qualifying attributes?
> - **Basic performance measures customers expect for shortlisting a firm's offering** ✓

---

### 1.4 Process Analysis, Bottlenecks & Capacity

**4 building blocks needed:**

1. **Activities**
2. **Technological & logical constraints** (sequence)
3. **Process times** (e.g., shirt mfg: 14 ops; insurance: Review 4 staff/35 min, Underwrite 2/26 min, Rate 6/70 min, Policy write 5/45 min)
4. **Resources available**.

$$\text{Station Capacity (units/hr)} = \frac{\text{Parallel Workers or Machines} \times 60}{\text{Process Time (min/unit)}}$$

$$\text{Process Capacity} = \min(\text{All Capacity-Constrained Stations})$$

$$\text{Flow Rate } (R) = \min(\text{Demand}, \text{Process Capacity}) \qquad \text{Cycle Time (CT)} = \frac{1}{R}$$

$$\text{Throughput Time} = \sum \text{Sequential Step Times} \qquad \text{Utilization} = \frac{R}{\text{Station Capacity}} \times 100\%$$

$$\text{Idle Time per Cycle} = \text{CT} - \text{Station Process Time}$$

**How to solve (5 steps):**
1. Convert all times to matching units (minutes vs hours).
2. Calculate each station's capacity (add parallel machines/workers)<br>**Skip** non-capacity-constrained stages like open-air drying.
3. Smallest capacity = **bottleneck** (100% utilized, 0 idle time).
4. Flow rate $R = \min(\text{Demand}, \text{Bottleneck Capacity})$.
5. Use that **single** $R$ for every station's utilization.

- **Separating test — Throughput Time vs Cycle Time:** Time for the *first* batch from start to finish (**Throughput Time** = sum of steps, e.g., 55 min) vs gap between consecutive finished units (**Cycle Time** = bottleneck time, e.g., 20 min).

**Toy Reseller Example (1 unit each, 8-hr day):**

| Stage | Time (min) | Capacity (pallets/hr) | Utilization at 3/hr | Idle Time (min) |
|-------|------------|-----------------------|---------------------|-----------------|
| Prepare | 8 | $60/8 = \mathbf{7.5}$ | $3/7.5 = \mathbf{40\%}$ | $20-8 = \mathbf{12}$ |
| Pre-treat | 12 | $60/12 = \mathbf{5.0}$ | $3/5 = \mathbf{60\%}$ | $20-12 = \mathbf{8}$ |
| **Paint (BN)** | **20** | $60/20 = \mathbf{3.0}$ | $3/3 = \mathbf{100\%}$ | $\mathbf{0}$ |
| Dry *(non-constrained)* | 10 | Not relevant | Not relevant | Not relevant |
| Inspect & Pack | 5 | $60/5 = \mathbf{12.0}$ | $3/12 = \mathbf{25\%}$ | $20-5 = \mathbf{15}$ |

• *Throughput = $8+12+20+10+5 = \mathbf{55\text{ min}}$*<br>• *CT = **20 min***<br>• *Daily output = $8 \times 3 = \mathbf{24\text{ pallets/day}}$.*

> **CLA:** Why is knowing process time for each activity important in capacity analysis?
> - **To determine the workload and capacity of resources** ✓
>
> **CLA:** Which is part of the basic information required to start a capacity analysis?
> - **Technological and logical constraints** ✓
>
> **CLA:** The bottleneck in a process is the step that:
> - **Has the lowest capacity** ✓
>
> **CLA:** Why is a stage like drying often a "non-capacity constrained resource"?
> - **Drying can handle very large batches simultaneously without restricting system flow** ✓\
> *(Still count its 10 min in throughput time, NOT in capacity/utilization/idle time.)*
>
> **CLA:** Toy process: Prepare 8 min, Pre-treat 12 min, Paint 20 min, Dry 10 min, Inspect/Pack 5 min. Which stage is the bottleneck?
> - **Painting (20 min/pallet)** ✓

**CLA:** Steps: Step 1 = 60 u/hr, Step 2 = 45 u/hr, Step 3 = 50 u/hr. Find (a) bottleneck and (b) overall capacity.

> *Why: Serial line output is capped by the lowest-capacity step.*\
> $\min(60, 45, 50) = 45\text{ u/hr}$\
> **Bottleneck = Step 2; Process capacity = 45 units/hour** ✓\
> *(Trap: never sum capacities of sequential steps to get 155 u/hr.)*

**CLA:** Two parallel machines each make 20 u/hr. Find combined capacity.

> *Why: Parallel resources add.*\
> $20 + 20 = 40$\
> **Answer = 40 units/hour** ✓

**PYQ:** Station 1 has two parallel machines (12 u/hr each); Station 2 has 18 u/hr. Find overall process capacity.

> *Why: Add parallel machines first, then take the minimum across serial stations.*\
> $\text{Station 1} = 12 + 12 = 24\text{ u/hr}$\
> $\text{Overall} = \min(24, 18) = 18$\
> **Answer = 18 units/hour** ✓\
> *(Trap: 24 ignores Station 2; 12 forgets parallel addition.)*

**CLA:** A reactor holds 100 units; each batch takes 2 hours. Find capacity per hour.

> *Why: Batch capacity = batch size ÷ batch time.*\
> $100\text{ units} \div 2\text{ hours} = 50$\
> **Answer = 50 units/hour** ✓

**CLA:** Toy process (8, 12, 20, 10, 5 min): find (a) first-batch throughput time and (b) daily output for an 8-hour day.

> *Why: Throughput sums all sequential steps; daily output uses bottleneck capacity.*\
> (a) $8 + 12 + 20 + 10 + 5 = \mathbf{55\text{ minutes}}$ ✓\
> (b) $\text{Rate} = 60/20 = 3\text{ pallets/hr} \Rightarrow 8\text{ hr} \times 3 = \mathbf{24\text{ pallets/day}}$ ✓\
> *(Trap: do not drop the 10-min drying time from throughput time; do not use 55 min for daily output.)*

**Q:** A three-stage process takes 5, 10, and 15 min/unit. At full capacity, find utilization of the 10-min stage.

> *Why: Divide system flow rate (set by 15-min bottleneck) by the 10-min stage's capacity.*\
> $\text{BN cap} = 60/15 = 4\text{ u/hr}$; $\text{10-min cap} = 60/10 = 6\text{ u/hr}$\
> $\text{Util} = 4/6 = 66.7\%$\
> **Answer = 66.7%** ✓\
> *(Trap: using 10/15 gives the same ratio here, so always convert to capacities when workers > 1.)*

---

### 1.5 Debottlenecking: Adding Capacity vs Policy Changes

Adding capacity to a bottleneck can shift the constraint to the next slowest station — the **wandering bottleneck**. So **doubling the bottleneck rarely doubles output**. Always check **operating policy changes** (e.g., batching) before buying new machines.

*Toy example — Prepare = 4 min setup + 4 min/pallet; Paint booth holds up to 3 pallets:*

| Scenario | Prepare (pallets/hr) | Pre-treat | Paint | New Bottleneck & Output |
|----------|----------------------|-----------|-------|-------------------------|
| Baseline (1 booth, batch 1) | 7.5 | 5 | 3 | **Paint → 3/hr** |
| Add 2nd paint booth (batch 1) | 7.5 | 5 | $3+3=6$ | **Pre-treat → 5/hr** *(NOT 6)* |
| Policy: 1 booth, batch 2 | $2\times60/(4+8)=10$ | 5 | $2\times60/20=6$ | **Pre-treat → 5/hr** *(no capex)* |
| Policy: 1 booth, batch 3 | $3\times60/(4+12)=11.25$ | 5 | $3\times60/20=9$ | **Pre-treat → 5/hr** |
| Hybrid: batch 3 + 2 Pre-treat | 11.25 | $5+5=10$ | 9 | **Paint → 9/hr** *(3× baseline)* |

> **CLA:** Bottleneck is 40 u/hr; all other steps are 60 u/hr. Which action increases total capacity?
> - **Increase capacity of bottleneck** ✓
>
> **CLA:** Key implication of the "wandering bottleneck" when adding capacity at the bottleneck?
> - **The bottleneck shifts to another station and affects the actual output increase** ✓
>
> **CLA:** In the toy example, what is the primary advantage of changing operating policy (batching) instead of adding equipment?
> - **Increased output without requiring additional capital investment in physical capacity** ✓

**CLA:** Capacities: Cutting 30, Assembly 25, Painting 35, Packaging 40 u/hr. A second assembly line doubles Assembly. Find the new bottleneck.

> *Why: Re-compare all stations after updating Assembly.*\
> New Assembly $= 25 \times 2 = 50\text{ u/hr}$. Compare $(30, 50, 35, 40)$.\
> **Answer = Cutting (30 u/hr)** ✓

**CLA:** Toy line batches 3 pallets in Paint (now 9/hr) and Prepare becomes 11.25/hr; Pre-treat stays 5/hr. Where does the bottleneck shift?

> *Why: Lowest updated capacity becomes the bottleneck.*\
> $\min(11.25, 5, 9, 12) = 5\text{ pallets/hr}$\
> **Answer = Pre-treatment stage** ✓

---

### 1.6 Worker-Paced Systems: Labour Content, Utilization & Cost

When stations have multiple workers, the **longest single-worker time is NOT always the bottleneck** — check effective capacity per resource.

$$\text{Resource Capacity} = \frac{\text{Workers at Resource}}{\text{Time per Unit (min/unit)}} \quad (\text{units/min; } \times 60 \text{ for units/hr})$$

$$\text{Labour Content} = \sum \text{Process Time per Unit Across All Stages} \quad (\text{min/unit})$$

$$\text{Labour Utilization} = \frac{\text{Hourly Output} \times \text{Labour Content}}{\text{Total Workers} \times 60} = \frac{\text{Labour Content}}{\text{CT} \times \text{Total Workers}}$$

$$\text{Direct Labour Cost per Unit} = \frac{\text{Total Workers} \times \text{Hourly Wage Rate}}{\text{Hourly Output}}$$

**How to solve (5 steps):**
1. Convert every resource to capacity (units/min or units/hr).
2. Bottleneck = lowest resource capacity<br>Set $R = \min(\text{Demand}, \text{BN})$.
3. Compute $\text{CT} = 1/R$ (same time unit).
4. Sum raw stage times (ignoring worker count) for **labour content**.
5. Plug **hourly** output into utilization (divide by $\text{total workers} \times 60$) and cost/unit.

**CLA Case (Table 1):** R1:<br>• 10 min/unit, 2 workers<br>• R2: 6 min/unit, 1 worker<br>• R3: 16 min/unit, 3 workers. Very high demand<br>• Wage = Rs. 500/hr.

> *Why: Compare resource capacities ($w/t$), not raw times.*\
> • $C_1 = 2/10 = \mathbf{1/5\text{ u/min}}$ (12/hr)<br>• $C_2 = \mathbf{1/6\text{ u/min}}$ (10/hr)<br>• $C_3 = \mathbf{3/16\text{ u/min}}$ (11.25/hr)\
> **Bottleneck = Resource 2** ✓ *(Trap: R3 takes 16 min but has 3 workers, so effective time is 5.33 min.)*\
> **Process capacity = 1/6 unit/min** ✓\
> **Flow rate (high demand) = 1/6 unit/min (= 10 units/hr)** ✓\
> **Cycle time = $1 \div (1/6) =$ 6 min/unit** ✓\
> **Labour content = $10 + 6 + 16 =$ 32 min/unit** ✓\
> **Labour utilization = $\dfrac{10 \times 32}{6 \times 60} = \dfrac{320}{360} =$ 88.88% (88.9%)** ✓ *(or $32/(6\times6)$)*\
> **Direct labour cost = $\dfrac{6 \times \text{Rs. } 500}{10} =$ Rs. 300/unit** ✓

**Q:**<br>• A worker-paced line has 3 resources taking 7, 11, and 12 min/unit<br>• 5 workers total<br>• Output = 8 u/hr<br>• Wage = Rs. 400/hr.<br>Find labour utilization.

> *Why: Compare labour minutes used per hour vs available per hour.*\
> $\text{Labour content} = 7 + 11 + 12 = 30\text{ min/unit}$\
> $\text{Used} = 8 \times 30 = 240\text{ min/hr}$; $\text{Available} = 5 \times 60 = 300\text{ min/hr}$\
> $\text{Util} = 240/300 = 0.80$\
> **Answer = 80%** ✓\
> *(Trap: forgetting to multiply 8 by 30, or dividing by 60 instead of $5\times60$.)*

---

### 1.7 Little's Law

$$\text{WIP} = \text{Flow Rate (Throughput)} \times \text{Lead Time (Flow Time)} \qquad (L = \lambda W)$$

- **Units rule:** Flow rate time unit (e.g., per **hour**) must match lead time unit (**hours**).
- **Worked check:** $40\text{ units} = 8\text{ units/hr} \times 5\text{ hr}$.

> **PYQ:** Little's Law states that:
> - **WIP = Throughput × Flow Time** ✓

**PYQ:** Average WIP is 40 units and average flow rate is 8 units/hour. Find average lead time.

> *Why: Rearrange Little's Law: $\text{Lead Time} = \text{WIP} \div \text{Flow Rate}$.*\
> $\text{Lead Time} = \dfrac{40\text{ units}}{8\text{ units/hour}} = 5\text{ hours}$\
> **Answer = 5 hours** ✓\
> *(Trap: multiplying gives 320, wrong units.)*

---

### Other tested points

> **CLA:** What is the primary strategic focus of Narayana Health?
> - **Delivering affordable, high-volume, specialized cardiac care** ✓
>
> **CLA:** How does Narayana Health ensure high clinical quality without raising costs (vs multispecialty hospitals)?
> - **Specialization of tasks and high surgery volumes per doctor (repetition builds expertise)** ✓
>
> **CLA:** Which operational practice helps Narayana Health keep costs low?
> - **High equipment utilization and frugal innovation (e.g., reusing surgical clamps)** ✓
>
> **CLA:** Why are Narayana Health's per-patient costs typically lower than multispecialty hospitals?
> - **Focused procedures allow better economies of scale** ✓
>
> **CLA:** How does Narayana Health improve delivery speed (time-to-surgery)?
> - **Streamlining pre-op and post-op tasks via task specialization** ✓

---

## Quick Reference: Module 1

| Situation | Formula / Answer |
|-----------|-----------------|
| Parallel machines / workers | **Add** their capacities |
| Serial stations | **Minimum** station capacity (bottleneck) |
| Batch reactor (units, time) | Units per batch $\div$ time per batch |
| Open-air drying / huge room | • **Non-capacity constrained**<br>• Keep in throughput, drop from capacity/utilization |
| Demand < capacity | Flow rate = **Demand** |
| High demand | Flow rate = **Bottleneck capacity** |
| Find lead time from WIP & rate | $\text{Lead Time} = \text{WIP} \div \text{Flow Rate}$ |
| Standard, high volume | **Continuous flow** (balance workstations) |
| Mid volume, batches, modular | **Intermittent flow** (delayed differentiation) |
| Custom-built, unique routing | **Jumbled flow** (process layout, project tools) |

### Sounds right, but wrong

| Tempting Mistake | Correct Rule |
|------------------|--------------|
| Total capacity = sum of serial station capacities | Serial capacity = **minimum** (bottleneck) only |
| Longest process time = bottleneck | • Bottleneck = **lowest effective capacity** ($w/t$)<br>• Check worker count |
| Adding a 2nd bottleneck machine doubles output | Output rises only until the **wandering bottleneck** stops it (toy: 3 → 5, not 6) |
| Cycle time = sum of all step times | • Sum = **throughput time** (55 min)<br>• Cycle time = **bottleneck gap** (20 min) |
| Ignore drying in throughput time | • Count drying in **throughput time**<br>• Skip it for capacity/utilization/idle time |
| Direct labour cost is Rs./hour | Hourly wages $\div$ hourly output = **Rs./unit** (Rs. 300/unit, not /hour) |
| Cut product models to fix intermittent/jumbled firms | • Keep variety<br>• Use **setup reduction, supplier dev., lead-time cuts** |
| Order qualifiers win the deal | • Qualifiers only **shortlist** you<br>• **Order winners** clinch the sale |

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **One flow rate rule** | • Compute $R = \min(\text{Demand}, \text{Bottleneck})$ once<br>• Use it for every utilization |
| **Debottlenecking order** | Try zero-capex **policy changes** (batching) before buying new units |
| **Inventory concentration** | High-variety/custom firms hold mostly **raw materials & WIP**, not finished goods |
| **Unit-check rule** | • Convert min $\leftrightarrow$ hr before any ratio<br>• Keep $L = \lambda W$ in matching units |
| **Worker-paced check** | • Labour content = sum of single-unit times<br>• Total available = $\text{all workers} \times 60$ min/hr |
| **Complexity rule** | Complexity rises with higher variety (jumbled) and **more stages** |

---

## MODULE 2: Productivity Management and Project Management

---

### 2.1 The Productivity Paradox & Ground Rules

**Productivity paradox:** internal measures (*output ÷ input*) look strong, yet business results stay poor (falling ratings, flat growth, or **profitless turnover** — revenue up, profit down). Fix it by replacing *output* with **useful output** (only what helps win orders).

| Paradox Case | Evidence | Real Lesson |
|--------------|-----------------------|-------------|
| **Company C** *(bad mfg system)* | Avg travel/item: A **347.8 m**, B **548.4 m**, C **959.2 m**, D **733.6 m** | Better products C & D failed from excess travel, high cost, long lead time |
| **Company A — Standard** *(79 orders)* | • Scheduling **17.9 d (46.1%)**<br>• Production 3.8 d (7.7%) | • Shop floor was fine<br>• **Planning** dominated lead time |
| **Company A — Special** *(13 orders)* | • Order handling **71.2 d (39.6%)** + scheduling **79.2 d (44.1%)** ≈ **84%** (~150/180 d)<br>• Production **1.7%** | Non-manufacturing steps killed competitiveness |
| **Company D** *(bad org structure)* | Enquiry loops: branch → HQ → works → design ↔ process ↔ costing (**2 wk** intake) | Hand-offs lost orders before quoting |

- **4 causes:**
  1. **Local optima ≠ global optima** (piecemeal excellence)
  2. **Supply chain** caps your productivity
  3. Yesterday's **order winners** become today's **order qualifiers** (e.g., quality in the 1980s)
  4. **Value migration** (changing demographics, markets, technology)
- **3 ground rules:**
  1. Only value-creating work adds productivity (rest is waste)
  2. **The customer** defines value
  3. Multiple entities co-create value

> **CLA:** What best describes the "productivity paradox"?
> - **Internal performance appears strong, but external results (customer satisfaction / market success) remain poor** ✓
>
> **CLA:** Why does focusing on local optima cause a productivity paradox?
> - **Local improvements may not contribute to overall organizational goals** ✓
>
> **CLA:** Who determines whether a product or service truly creates value?
> - **The end customer** ✓
>
> **CLA:** A process improvement exercise carried out wrongly will lead to the Productivity Paradox.
> - **True** ✓\
> *(Optimising non-value-adding or local metrics lifts internal numbers without helping customers.)*

---

### 2.2 Value Stream & Non-Value Added (NVA) Activities

- **Value proposition:** the attribute of a product or service valued by a target customer.
- **Value stream:**
  - The end-to-end channel through which value flows (e.g., *car:* design → mining → tiered suppliers → assembly → logistics → dealers → after-sales; *holiday package:* design → ticketing → resorts → local facilities → inter-destination travel/F&B)
  - **Value streams compete**, not isolated firms
- **Daily wasted-time survey:** phone calls **23 min**, meetings **26 min**, emails **16 min**, searching info **13 min**, system failures **48 min**.
- **20/80 rule:** 20% of workers' activities cause 80% of waste.

| NVA Family | Manufacturing Examples | Service Examples |
|------------|------------------------|------------------|
| **Inventory** | Accumulating stock, waiting for material, stock counts/verification, temp storage, part shortages | Overflowing in-baskets/mailboxes, duplication, excess paperwork, incomplete info → pending decisions, too many people |
| **Process** | Defects & rework, machine breakdowns, watching machine run | Late payments, wrong service delivery, late bid proposals, slow order fulfilment |
| **Planning** | Looking for tools, carrying heavy pieces, long transfers, **overproduction** & double handling | Complex office layouts, bad meetings, repeated document handling, extra signatures, unclear team direction |

> **CLA:** The attribute of a product or service valued by a targeted customer is called:
> - **Value proposition** ✓
>
> **CLA:** Activities for which a customer may not want to pay are called:
> - **Non-value adding activities** ✓
>
> **CLA:** Why do non-value-adding activities harm productivity?
> - **They add no customer-perceived value and add unnecessary cost and time** ✓

---

### 2.3 Lean Management, JIT & TQM Pillars

**Premise:** eliminate waste (*Muda*) to make value flow — **"less is, in fact, more productive"**. Lean is **relative** (no absolute lean). Japanese terms: **Muda** (waste), **Mura** (unevenness), **Muri** (excess).

- **Japan vs U.S. (Toyota/Nissan vs GM):**
  - 4M vs 8M vehicles
  - **37,000 vs 850,000** employees (~23×)
  - Detailed engineering **30% vs 81%**
  - Purchasing staff **337 vs 6,000** (~18×)
  - Upholstery suppliers **1 vs 25**

| Pillar | Water & Rocks Analogy | Core Action |
|--------|-----------------------|-------------|
| **Just-in-Time (JIT)** | Deliberately **lower the water** (water = inventory, excess staff/capacity/space) | Systematically **expose problems** (*rocks*: defects, breakdowns, bottlenecks, variable times, mgmt constraints) |
| **TQM** | **Chisel the rocks** | Systematically & sustainably **solve problems** (both pillars must run together) |

- **4 JIT elements:**
  1. **Product-focused cells** (*internal chain of customers*, replacing functional layout)
  2. **Pull scheduling / Kanban** (supermarket model — downstream demand triggers upstream supply)
  3. **Setup time reduction** → smaller batches / single-piece flow
  4. **Constant waste elimination** (remove Kanban containers step-by-step: 1,000 pcs = 10 × 100 containers → drop 1 → 900) + **supplier collaboration** for defect-free inputs

> **CLA:** Which is **NOT** true in a JIT production environment?
> - **Processing work-in-progress (WIP) in batches** ✓\
> *(Trap: JIT targets single-piece flow or tiny lots, never large WIP batches.)*
>
> **CLA:** What is the primary goal of a Just-in-Time (JIT) system?
> - **Produce goods based on demand and minimize waste** ✓
>
> **CLA:** Which is **NOT** associated with the Kanban system?
> - **Assigning each employee a personal container for organizing tools and documents** ✓\
> *(That is 5S "Set in order", NOT Kanban.)*
>
> **CLA:** [Select all] Which are components of a JIT system?
> - **Set-up time reduction** **AND** **Quality Circles** **AND** **Pull scheduling** ✓\
> *(Trap: Benchmarking is listed under Lean/TQM tools, not JIT; Quality Circles also belong to TQM.)*
>
> **CLA:** In a Kanban system, what does the number of containers between two stages represent?
> - **The number of kanban cards controlling inventory flow** ✓

---

### 2.4 Process Mapping & 7-Step Improvement Methodology

- **4 mapping methods (most → least reliable):**
  1. **Customer order walkthrough** (actual data)
  2. Collaborative brainstorming/charting
  3. Bottom-up interviews
  4. Executive judgement
- **Sub-assembly case (81 activities, 1,680 hrs):**
  - **Waiting** 53 (1,098 hrs, **65.4%**), **Moving** 18 (373 hrs, **22.2%**), **Adding Value** 5 (106 hrs, **6.3%**), **Adding Cost / rework** 5 (104 hrs, **6.1%**)
  - *(Rework is **Adding Cost**, never Adding Value.)*
- **3 categories:** **VA** (customer pays for it), **NVA** (eliminate), **Necessary but NVA (NNVA)** (keep temporarily, e.g., inspection, until better process control removes it).
- **7 steps:**
  1. Identify problem & scope
  2. Define VA/NVA/NNVA
  3. Measure (distance, time, staff, NVA)
  4. Brainstorm
  5. Prioritise (**low-hanging fruits** = quick wins, minimal approval, no system change; medium; long-term)
  6. Get mandate & budget
  7. Implement, measure & document
- **Service-request case:** Baseline 79 steps, 1,850 m, avg **2.8 d** (range 2–6), rejects 4.6–8.7% → After: 22/25 ≤ 2 d (avg **1.1 d**), rejects **0%**, **17 NVA steps cut**.

> **CLA:** In process improvement, what represents "low-hanging fruits"?
> - **Improvements implemented immediately with minimal approval and no major system change** ✓

---

### 2.5 Productivity Metrics & Visual Control Aids

- **Traditional (scoreboard)** = financial, historical, control/incentives, top mgmt. **Productivity (ball's trajectory)** = operational, real-time, learning & improvement, **for everyone**.

$$\text{LT:WC} = \frac{\text{Total Lead Time}}{\text{Value-Adding Time}} \qquad \text{Process Speed to Sales Ratio} = \frac{\text{Process Speed}}{\text{Sales Rate}}$$

- **Worked checks:** Sub-assembly **LT:WC** = $1,680 \div 106 = \mathbf{15.85}$ (ideal **1–2**; >5–10 unproductive). Perfection when Process Speed : Sales = **1** (no overproduction or shortfall).
- **Improvement metrics:** *Local/Global:* schedule adherence, lead time, FPY, NVA content. *Global:* cost of quality, indirect:direct labour, LT:WC, days of inventory.
- **Learning/innovation metrics:** *Local/Global:* suggestions/employee, training time, certified deliveries. *Global:* custom delivery quote, new-product intro time, next-gen dev time, avg **ECNs**.
- **Visual control aids:**
  - Achieve **data-driven**, **employee-centred**, **continuous** improvement in one shot
  - Options: display boards, **Andon lights**, floor markings, colour coding (steel stack: red = safety stock, yellow = reorder, green = enough), **Kanban** cards, **Poka-Yoke**
  - *Oil example:* gravity chute recovered **80%** of wasted oil

> **CLA:** A process reaches perfection (productivity perspective) when process speed to sales ratio is:
> - **1** ✓

---

### 2.6 Lean Implementation Challenges

Two truths: excellence is **cultural** (not tech); **"the God is in details"** (data-intensive, no shortcuts).

| Stage / Challenge | Cause | Fix |
|-------------------|-------|-----|
| **1. Starting trouble** | Knowledge-to-practice gap (don't know how/where) | Pilot concrete tools |
| **2. Midway breakdown** | • Top-mgmt support fades<br>• **Centralisation** leaves middle mgmt unempowered<br>• **Communication gap**<br>• Low motivation | Visible leadership, empowerment |
| **3. End-of-the-road syndrome** | "We're done" after fixing shop floor | Step out of **(a) shop floor**, **(b) own org** (supply chain), **(c) current mindset** |

> **CLA:** In manufacturing, improvement is possible only on the shop floor.
> - **False** ✓ *(That mindset is the end-of-the-road syndrome.)*
>
> **CLA:** Midway breakdown in Lean implementation can happen because of:
> - **Lack of motivation AND centralization of authority AND communication gap (All of the above)** ✓

---

### 2.7 Project Management Basics & Life Cycle

| Feature | Operations | Projects |
|---------|------------|----------|
| **Nature** | Ongoing, repetitive | **Temporary, unique** (defined start & end) |
| **DMRC example** | Running trains, ticketing, regular maintenance | New corridors, extensions, station upgrades, new signalling/ticketing |

- **4 goals:** **Delivery** (due date), **Cost** (budget), **Quality** (specs), **Flexibility** (adapt without hurting the other 3).
- **Overrun causes:** poor planning, bad estimates, lack of talent/knowledge, wrong site, weak infra, regulatory changes, insufficient funding.
- **S-curve (% complete vs time):**
  1. **Slow start** (scope, learning, planning, mobilisation)
  2. **Quick momentum** (bulk execution, peak productivity)
  3. **Slow finish** (testing, integration, QC, docs, handover)

> **CLA:** Hosting IIM Bangalore's annual fest "Vista" is best categorised as:
> - **A project** ✓
>
> **CLA:** IT department maintaining campus Wi-Fi and helpdesk support is best classified as:
> - **An operation** ✓
>
> **CLA:** During which phase does a project experience quick momentum where most work is done?
> - **Execution** ✓

---

### 2.8 Project Networks, CPM & Gantt Charts

$$\text{EF} = \text{ES} + t \qquad \text{LS} = \text{LF} - t \qquad \text{Slack} = \text{LF} - \text{EF} = \text{LS} - \text{ES}$$

**How to solve CPM (5 steps):**
1. **Forward pass (L → R):**
   - Start nodes $\text{ES} = 0$
   - Otherwise $\text{ES} = \mathbf{\max}(\text{predecessors' EF})$
2. Project duration = $\max(\text{EF})$ across end nodes.
3. **Backward pass (R → L):**
   - End nodes $\text{LF} = \text{duration}$
   - Otherwise $\text{LF} = \mathbf{\min}(\text{successors' LS})$
4. Compute **Slack** $= \text{LF} - \text{EF}$. Zero-slack nodes form the **critical path (CP)** (longest path).
5. **Delay rule:** project delay $= \max(0,\ \text{activity delay} - \text{its slack})$. *Slack is **shared** along a path!*

- **Gantt chart:**
  - Bars plotted on time axis
  - Reveals **parallelism** (resource conflicts) and slack windows

**Worked Network (A–M, 25 weeks):**

| Act | Pred | $t$ | ES | EF | LS | LF | Slack |
|-----|------|-----|----|----|----|----|-------|
| **A** | — | 6 | 0 | 6 | 0 | 6 | **0** |
| **B** | A | 4 | 6 | 10 | 6 | 10 | **0** |
| **C** | B | 7 | 10 | 17 | 10 | 17 | **0** |
| D | A | 2 | 6 | 8 | 9 | 11 | 3 |
| E | D | 4 | 8 | 12 | 11 | 15 | 3 |
| F | E | 10 | 12 | 22 | 15 | 25 | 3 |
| G | — | 2 | 0 | 2 | 2 | 4 | 2 |
| H | G | 10 | 2 | 12 | 4 | 14 | 2 |
| I | H, J | 6 | 13 | 19 | 14 | 20 | 1 |
| J | — | 13 | 0 | 13 | 1 | 14 | 1 |
| K | A | 9 | 6 | 15 | 8 | 17 | 2 |
| **L** | C, K | 3 | 17 | 20 | 17 | 20 | **0** |
| **M** | I, L | 5 | 20 | 25 | 20 | 25 | **0** |

- **Critical path:** **A → B → C → L → M = 25 weeks**. *(All paths: ABCLM = 25, JIM = 24, GHIM = 23, AKLM = 23, ADEF = 22.)*

> **CLA:** What is the primary purpose of calculating slack time?
> - **Identify activities that can be delayed/rescheduled without affecting the project deadline** ✓
>
> **CLA:** In a 20-week network, activity F is delayed by 2 weeks, all else on schedule. Effect?
> - **Project duration remains unchanged** ✓ *(2-week delay is within F's slack.)*
>
> **PYQ:** If multiple critical paths exist, what is the primary implication?
> - **Resources must be carefully managed across multiple paths to avoid delays** ✓
>
> **PYQ:** Activity F has a slack of 1 week. Best explanation?
> - **F is not on any critical path and can be delayed by 1 week without affecting the project** ✓
>
> **PYQ:** Correct interpretation of ES and LF?
> - **ES is earliest start without delaying predecessors**<br>**LF is latest finish without delaying successors** ✓

**CLA Case — 12-Activity Network (A:8; B:3,C:6,D:4 follow A; E:5,F:4 follow B; G:6 follows C,E; H:6,J:4 follow D; I:6 follows F; K:3 follows G,H,I; L:3 follows J,K):**

> *Why: Sum every valid path from start to finish; longest = critical path.*\
> • A–B–E–G–K–L = $8+3+5+6+3+3 = \mathbf{28}$<br>• A–B–F–I–K–L = $\mathbf{27}$<br>• A–C–G–K–L = $\mathbf{26}$<br>• A–D–H–K–L = $\mathbf{24}$<br>• A–D–J–L = $\mathbf{19}$\
> **Critical path = A → B → E → G → K → L (28 weeks)** ✓
>
> **CLA:** If A is delayed by 2 weeks: **All downstream critical activities delayed by at least 2 weeks** ✓\
> **CLA:** K has predecessors G, H, I: **K must wait for the latest finishing one** ✓\
> **CLA:** F (slack 1 wk) delayed by 3 wk: **Project finish extended by at least 2 weeks** ✓ *($27+3=30$ vs $28$)*\
> **CLA:** L (Finish-to-Start on J, K); J on time, K delayed 4 wk: **Earliest L starts is after K finishes** ✓

**CLA Case — 4-Activity Network (A:3; B:2, C:4 follow A; D:3 follows B, C):**

> *Why: Forward pass max, backward pass min.*\
> A:<br>• $[0,3]$<br>• B: $[3,5]$ *(LS 5, LF 7, slack 2)*<br>• C: $[3,7]$ *(slack 0)*<br>• D: $[7,10]$ *(slack 0)*\
> • **Diagram = A → B → D and A → C → D** ✓<br>• **D: ES = 7, EF = 10** ✓<br>• **Slack of B = 2** ✓<br>• **CP = A → C → D (10 days)** ✓

**PYQ (15 Feb 2026) — 10-Activity Network (A:2; B:3,C:6,D:4 ← A; E:3,F:8 ← B; G:6 ← C,E; H:3 ← F,G; I:4 ← D; J:2 ← H,I):**

> *Why: Check all 4 paths.*\
> • A–B–E–G–H–J = $2+3+3+6+3+2 = \mathbf{19}$<br>• A–C–G–H–J = $2+6+6+3+2 = \mathbf{19}$<br>• A–B–F–H–J = $\mathbf{18}$<br>• A–D–I–J = $\mathbf{12}$\
> **Close monitoring = Both A→B→E→G→H→J AND A→C→G→H→J** ✓\
> **C delayed 2 wk → Project duration increases by 2 weeks** ✓ *(C is critical, slack 0)*\
> **I (slack 7 wk) delayed 3 wk → No impact (delay within slack)** ✓

**PYQ (21 Jun 2026) — 10-Activity Network (A:3, B:4; C:2 ← A; D:5 ← B; E:4,G:6 ← C; F:3 ← D; H:2 ← E; I:5 ← E,F; J:3 ← G,H,I):**

> • *Why: Paths — B–D–F–I–J = **20** (CP)*<br>• *A–C–E–I–J = 17*<br>• *A–C–G–J = 14*<br>• *A–C–E–H–J = 14.*\
> **Merge point = I** ✓ | **D finishes early → F begins earlier immediately** ✓\
> **Best single crash candidate = J** ✓ *(on CP and final merge point for all paths)*\
> **Final merge point = J** ✓ | **C delayed 2 wk → E and G affected first** ✓\
> **No predecessor = A and B** ✓ | **F finishes early → I may start earlier** *(if E is done)* ✓\
> **Valid path = A → C → E → I → J** ✓

**Q:** In the A–M network (25 wk), H (normally 10 wk) starts at ES=2 but takes 13 wk. New project duration?

> *Why: Compare delay vs H's slack of 2 weeks.*\
> H ends at $2+13 = 15$ (was 12). I runs $15 \to 21$; M runs $21 \to 26$.\
> **Answer = 26 weeks** ✓\
> *(Trap: 28 adds all 3 late weeks, ignoring H's 2 weeks of slack.)*

---

### 2.9 Time–Cost Trade-offs & Crashing

- **Direct costs** (labour, overtime, extra equipment, air freight, specialists) **rise** as project duration shrinks.
- **Indirect costs** (site office, utilities, supervision, mgmt salaries, interest, insurance, depreciation, opportunity cost/penalties) **fall** as project duration shrinks.
- **Optimal duration:** minimum total cost (stop when cheapest crash > overhead saved/week).

**How to solve Crashing (5 steps):**
1. List all paths (or run CPM) and find current **critical path(s)**.
2. Only crash **critical** activities (if multiple CPs, **all** CPs must shrink by 1 week).
3. Compare **shared** activity vs **separate** activities (pick the **cheapest** valid combo).
4. Stop if crash cost **>** overhead saved/week.
5. Update durations, re-list **all** paths (new CPs may appear), repeat.

**Crashing Example (A–M; overhead saved = Rs. 1,000/week):**
*Crashable (min wk, Rs./wk): B (2, 700), C (5, 500), F (7, 500), H (8, 200), I (4, 700), J (10, 400), K (6, 500), L (2, 300). Cannot crash: A, D, E, G, M.*

| Step | Duration | Critical Path(s) | Cheapest Crash | Cost (Rs.) | Gain vs 1,000 | Updated Paths |
|------|----------|------------------|----------------|------------|---------------|---------------|
| 1 | 25 → **24** | ABCLM (25) | **L** (3→2) | 300 | **+700** | ABCLM **24**, JIM **24**, GHIM 23 |
| 2 | 24 → **23** | ABCLM, JIM (24) | **C** (7→6) + **J** (13→12) | 500+400 = 900 | **+100** | ABCLM, GHIM, JIM **23** |
| 3 | 23 → 22? | ABCLM, GHIM, JIM (23) | **C+H+J** *(cheaper than C+I = 1,200)* | 500+200+400 = 1,100 | **−100 (loss)** | **STOP at 23 wk** |

**Q:** Net saving from crashing the A–M project from 25 weeks to optimal duration?

> *Why: Sum positive net gains across steps until crash cost exceeds Rs. 1,000/wk.*\
> Step 1: $1,000 - 300 = +700$. Step 2: $1,000 - 900 = +100$. Step 3: $-100$ (stop).\
> **Answer = Rs. 800 (at 23 weeks)** ✓\
> *(Trap: stopping at 24 wk gives 700; crashing one more week cuts profit to 700.)*

> **CLA:** In a 20-week network, activity E crashed 4→3 weeks. Effect?
> - **Duration drops 20→19 weeks, with two critical paths: A–C–E–I–J and B–D–H–J** ✓
>
> **CLA:** Which strategy most effectively reduces overall project duration?
> - **Crashing activities on the critical path (e.g., A, C, or E)** ✓
>
> **CLA:** Why focus only on critical-path activities when crashing?
> - **Only critical-path activities determine total duration and influence indirect cost savings** ✓
>
> **CLA:** What cost is electricity for an ongoing project admin office?
> - **Indirect cost** ✓
>
> **CLA:** Why does the direct cost curve slope upward when crashing?
> - **Need for additional resources or overtime pay** ✓

**CLA:** Activity A crashed 6→5 weeks adds Rs. 5,000 direct cost, shortens project by 1 week; overhead = Rs. 6,000/week. Impact on total cost?

> *Why: Compare indirect saving vs added direct cost.*\
> Net $= 6,000 - 5,000 = +1,000$ saving.\
> **Total cost decreases (net saving Rs. 1,000)** ✓

**CLA:**<br>• Network A:3 (min 2, 400), B:2 (min 1, 350), C:4 (min 2, 800), D:3 (min 2, 450)<br>• B,C ← A<br>• D ← B,C. Project time saved if crashing only (a) A by 1 day, (b) B by 1 day?

> *Why: CP is A–C–D (10 d); A–B–D is 8 d (B has 2 d slack).*\
> (a) **A by 1 day → 1 day saved** *(10 → 9)* ✓\
> (b) **B by 1 day → 0 days saved** *(non-critical)* ✓

---

## Quick Reference: Module 2

| Situation | Action / Rule |
|-----------|---------------|
| Output/input up, orders flat | **Productivity paradox** — check *useful output* & value stream |
| Adding safety stock | • **Pouring water** — hides problems<br>• **NOT** lean |
| Rework step in process map | Tag **Adding Cost (AC)**, never Adding Value |
| Perfect process speed : sales | **1** |
| Forward pass / Backward pass | **Max** of predecessors' EF / **Min** of successors' LS |
| Activity delayed beyond slack | Project delay = delay − slack |
| Multiple critical paths | • Crash **all** CPs each week<br>• Compare shared vs separate options |
| Crash cost > overhead saved | **STOP** crashing |

### Sounds right, but wrong

| Tempting Mistake | Correct Rule |
|------------------|--------------|
| Higher output ÷ input = higher productivity | Only **useful output** (order-winning) counts |
| Add inventory to protect against breakdowns | • Adding stock = **pouring water**<br>• JIT removes stock to expose rocks |
| Personal tool container is Kanban | • Tool organisation is **5S**<br>• Kanban uses cards/containers to **pull** WIP |
| Rework is value-adding because it fixes a part | • Rework is **Adding Cost (AC)**<br>• Customer won't pay for fixing mistakes |
| Improvement stops at the shop floor | • That's **end-of-the-road syndrome**<br>• Expand to offices, supply chain, mindset |
| Crash the cheapest activity in the network | • Crash only on the **critical path**<br>• Non-critical crashing saves **0 days** |
| Slack belongs privately to each activity | Slack is **shared** along a path (if E uses 2 of 3, F has 1 left) |
| Pick shared activity automatically with 2+ CPs | Always compare cost: **I = 700** vs **H + J = 600** (separate wins!) |

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Customer defines value** | • VA = customer willing to pay<br>• NNVA = keep only until process control replaces it |
| **Lower water, break rocks** | JIT (expose) + TQM (solve) must operate together with top-mgmt mandate |
| **Low-hanging fruit first** | Prioritise quick wins needing minimal approval and no system redesign |
| **CPM pass rule** | • Forward = **max EF**<br>• Backward = **min LS**<br>• CP = zero slack = longest path |
| **Crashing rule (C-C-S)** | **C**ritical paths only → **C**heapest combo, 1 wk at a time → **S**top when cost > overhead |

---

## MODULE 3: Supply Chain Basics and Inventory Analytics

---

### 3.1 Supply Chain Components & Dual Flows

A **supply chain** links all entities that source, transform, and deliver goods or services to the end customer.

- **Information flow = UPSTREAM** (Customer → Retailer → Distributor → Sales/Planning → Purchasing → Suppliers).
- **Material flow = DOWNSTREAM** (Suppliers → Stores → Factory → Warehouse → Distributors → Retailers → Customer).
- **Position rule:**
  - **Downstream** = closer to customer
  - **Upstream** = closer to supplier

| Component | Core Decisions | Mother Dairy (650,000 L/day) | Hospital Example |
|-----------|----------------|------------------------------|------------------|
| **Inbound (Procurement)** | Supplier development, strategic sourcing, supply mgmt (multi-tier suppliers) | Raw milk from hundreds of cooperatives → Patparganj plant (East Delhi) | Medicines, equipment, consumables |
| **In-house (Manufacturing)** | Master scheduling, **MRP**, layout, capacity, material handling | • Homogenising, pasteurising<br>• Milk packs (½ & 1 L), 30+ ice cream flavours | OTs, diagnostics, inpatient care |
| **Outbound (Distribution)** | Warehousing, distribution, channel mgmt, **3PL / 4PL** *(skipped in turnkey)* | • ~100 tankers → 600 booths<br>• 200 loose-milk units<br>• 400+ agents<br>• 850 shops | Multi-city clinics & service network |

> **CLA:** In a typical manufacturing supply chain, where does the flow of information usually start?
> - **Customer** ✓
>
> **CLA:** Which correctly represents the three main components of a supply chain?
> - **Procurement (In-Bound), Manufacturing (In-House), Distribution (Out-Bound)** ✓
>
> **CLA:** Which activity is typically associated with Out-Bound Supply Chain management?
> - **Distribution** ✓\
> *(Trap: supplier development is Inbound; capacity layout is In-house.)*
>
> **CLA:** A distributor in a supply chain is in an upstream position compared to a Factory.
> - **False** ✓ *(The distributor sits closer to the customer, so it is **downstream**.)*
>
> **CLA:** In supply chain terminology, which direction do material and information flow?
> - **Material flows downstream, and information flows upstream** ✓

---

### 3.2 Supply Chain Structure & Bullwhip Effect

**Supply chain structure** sets the entities, positions, roles, and resulting delays. In a **5-layer chain** *(RM supplier → factory → factory warehouse → distributor → retailer)*, every layer adds **information lag** (total 24 d: 7+2, 5+2, 1, 5+2) and **material lag** (total 46 d: 3+2, 1+26+1, 2+1+5, 1+1+2, 1).

**Bullwhip effect:** small swings in end-customer demand amplify into huge order swings upstream.

- **Beer Game (24 weeks):** End customer jumps **4 → 8** crates (Wk 5) → Retailer **~20** → Wholesaler **~45** → Factory to RM supplier **~67–68**.
- **5 observations:**
  1. Downstream demand **amplifies** upstream
  2. Every layer is hit
  3. Farther from customer = bigger amplitude
  4. **Phase lag** (peaks occur in different weeks, e.g., Wk 16 vs Wk 17)
  5. True demand gets mixed with **noise**
- **Immediate consequence:** excess **inventory** (and skewed backlogs) across the chain.

| Cause of Bullwhip | Remedy |
|-------------------|--------|
| **Too many layers** | • **3PL / 4PL** logistics<br>• Electronic markets / direct online channels |
| **Lead-time delays & fixed ordering cost** *(batching)* | Cut lead times and lower fixed ordering costs |
| **Independent forecasts & asynchronous ordering** | • Share **POS** data, **EDI**, sales/capacity/inventory data<br>• Centralised demand planning |
| **Price fluctuations & promotions** | **Everyday low pricing (EDLP)** |
| **Supply rationing** *(inflated orders)* | Transparent demand & allocation intelligence |

> **CLA:** The Bullwhip Effect in supply chain management refers to:
> - **Amplification of demand/order fluctuations as they move upstream in the supply chain** ✓
>
> **CLA:** Which is **NOT** a cause of the Bullwhip Effect?
> - **Improved information sharing / centralized forecasting and synchronized ordering across all layers** ✓\
> *(Trap: supply rationing, price fluctuations, forecast errors, multiple layers, and delays all **cause** it.)*
>
> **CLA:** How can one reduce the bullwhip effect?
> - **Collect point-of-sale (POS) data and share it with all parties in the supply chain** ✓\
> *(Trap: price discounts **worsen** bullwhip via forward buying.)*
>
> **CLA:** What is the immediate consequence of the Bullwhip effect?
> - **More inventory in the chain** ✓

---

### 3.3 Inventory Types, Decisions & Costs

*Product profile:* innovative goods (e.g., iPhone 6, gaming laptop) vs functional goods (groceries, screwdriver set) require different supply chains.

| Inventory Type | Driver | Role / Example | Operational Focus? |
|----------------|--------|-----------------------|--------------------|
| **Seasonal** | External — demand peaks | Absorbs predictable demand surges | No |
| **Hedging** | External — price swings | Protects against price rises (e.g., crude/aviation fuel) | No |
| **Decoupling** | Internal — system design | Buffers between split stages (e.g., 10-stage line → 3 stages) | No |
| **Cyclic** | Internal — ordering policy | Arises from batch/lot size $Q$ | **Yes** |
| **Pipeline** *(in-transit)* | Internal — **lead time** | Stock moving through process (e.g., 2+3+1+1 = **7 days**) | **Yes** |
| **Safety stock** | Internal — **uncertainty** | Cushion for demand, supply qty, lead-time, or quality risk | **Yes** |

- **2 core inventory decisions:**
  1. **How much?** → **Order Quantity ($Q$)**
  2. **When?** → **Reorder Point (ROP)**
- **3 inventory costs:**
  - **Ordering ($S$):** finding/selecting suppliers, negotiating price/terms, placing & tracking orders, receiving, quality certification, stocking up.
  - **Holding / Carrying ($H$):** interest on locked-up capital, storage (rent, insurance), obsolescence/damage, manpower/infra.
  - **Shortage:** disruption, lost productivity, **lost goodwill / cancelled orders** *(hardest to measure directly)*.

> **CLA:** If an organisation acquires a firm that supplies raw material, which cost reduces?
> - **Ordering cost** ✓ *(Stock still must be stored, so carrying cost remains.)*
>
> **CLA:** The type of inventory used to address price fluctuations is:
> - **Hedging inventory** ✓
>
> **CLA:** Inventory held due to lead time in business processes is called:
> - **Pipeline inventory** ✓
>
> **CLA:** Inventory planning decisions (how much & when) aim to minimize which cost pair?
> - **Ordering cost and holding cost** ✓

---

### 3.4 Economic Order Quantity (EOQ) — Buy Model

Assumes constant known demand, **instantaneous replenishment**, and no shortages.

$$\text{EOQ } (Q^*) = \sqrt{\frac{2DS}{H}} \qquad \text{Avg Inventory} = \frac{Q}{2} \qquad \text{ROP} = d \times L$$

$$\text{TAC} = \frac{D}{Q}S + \frac{Q}{2}H + D \cdot C_s \qquad \text{Orders/yr} = \frac{D}{Q} \qquad \text{Order Interval} = \frac{\text{Working Days}}{D/Q} = \frac{Q}{d}$$

• *Symbols:* $D$ = annual demand (units/yr) $= d \times \text{working days/yr}$<br>• $d$ = daily demand<br>• $S$ = ordering cost (Rs./order)<br>• $H$ = annual holding cost (Rs./unit/yr; if %, $H = i \times C_s$)<br>• $C_s$ = unit purchase price<br>• $L$ = lead time (days).

**How to solve EOQ (5 steps):**
1. Convert daily demand $d$ to **annual demand** $D$ using the **stated** working days (365, 320, or 300).
2. Convert % holding cost into currency/unit/year ($H = i \times C_s$)<br>Otherwise ignore $C_s$ in EOQ.
3. Compute $Q^* = \sqrt{2DS/H}$.
4. **Self-check:** Annual ordering cost $(D/Q)S$ **must equal** annual holding cost $(Q/2)H$.
5. Compute interval ($Q/d$ days), average inventory ($Q/2$), or ROP ($d \times L$) as asked.

- **Key properties:**
  - **Boat-shaped (flat-bottom)** total cost curve → model is **robust** to small errors
  - Sensitivity: $D\uparrow \Rightarrow Q^*\uparrow$
  - $S\uparrow \Rightarrow Q^*\uparrow$
  - $H\uparrow \Rightarrow Q^*\downarrow$
- **Worked check:** $D = 10,000$, $S = \text{USD } 200$, $C_s = \text{USD } 400$, $H = 16\% \times 400 = \text{USD } 64$, 320 days → $Q^* = \mathbf{250}$, 40 orders/yr, every **8 days**, ordering = holding = **USD 8,000**, total plan = **USD 16,000**.

> **CLA:** In EOQ, when unit holding/carrying cost ($H$) increases, what happens to EOQ?
> - **EOQ decreases** ✓ *(Demand is unaffected; $H$ is in the denominator.)*

**Q:** Distributor has $D = 10,000$/yr, $S = \text{USD } 200$, unit cost USD 400, $H = 16\%$ of cost (USD 64/unit/yr), 320 working days. Find EOQ and time between orders.

> *Why: Apply EOQ formula, then divide working days by orders/year.*\
> $\text{EOQ} = \sqrt{\dfrac{2 \times 10,000 \times 200}{64}} = \sqrt{62,500} = 250\text{ units}$\
> $\text{Orders/yr} = 10,000 / 250 = 40 \Rightarrow 320 / 40 = 8\text{ working days}$\
> **Answer = 250 units; every 8 working days** ✓\
> *(Trap: 40 is orders/year, NOT days between orders.)*

**CLA:** $d = 200$/day, $L = 2$ days, 25 working days/month, $S = \text{Rs. } 300$, $H = \text{Rs. } 150$/unit/yr. Find order frequency.

> *Why: Convert daily demand to annual demand first, then find cycle time $Q/d$.*\
> $D = 200 \times 25 \times 12 = 60,000\text{ units/yr}$\
> $\text{EOQ} = \sqrt{\dfrac{2 \times 60,000 \times 300}{150}} = \sqrt{240,000} \approx 489.9\text{ units}$\
> $\text{Interval} = 489.9 / 200 \approx 2.45\text{ working days}$\
> **Answer = Every 2.45 working days** ✓ *(Lead time 2 d is a distractor.)*

**CLA:** Annual demand = 40,000 units, unit cost = Rs. 450, $S = \text{Rs. } 600$, $H = \text{Rs. } 100$/unit/yr. Find EOQ.

> *Why: Unit cost Rs. 450 is irrelevant because $H$ is already in Rs./unit/yr.*\
> $\text{EOQ} = \sqrt{\dfrac{2 \times 40,000 \times 600}{100}} = \sqrt{480,000} \approx 692.82$\
> **Answer = 693 units** ✓

**CLA:** Excel Toys uses 4 t/day of HDPE, 250 days/yr, Rs. 2,000/t, $S = \text{Rs. } 2,000$/order, $H = \text{Rs. } 400$/t/yr. Find (a) annual holding cost at EOQ, and (b) new EOQ if $S$ drops 20%.

> *Why: Compute $D = 4 \times 250 = 1,000$ t/yr.*\
> (a) $\text{EOQ} = \sqrt{\dfrac{2 \times 1,000 \times 2,000}{400}} = 100\text{ t} \Rightarrow \text{Holding} = \dfrac{100}{2} \times 400 = \mathbf{\text{Rs. } 20,000}$ ✓\
> (b) New $S = 2,000 \times 0.8 = \text{Rs. } 1,600 \Rightarrow \text{EOQ} = \sqrt{\dfrac{2 \times 1,000 \times 1,600}{400}} = \sqrt{8,000} = \mathbf{89.44\text{ tonnes}}$ ✓

**PYQ (21 Jun 2026) — Bakery Flour Case:** $d = 80$ kg/day, 365 days/yr, $H = \text{Rs. } 4$/kg/yr. **S1:** Rs. 20/kg, $S = \text{Rs. } 144$ (transport), $L = 4$ d. **S2:** Rs. 19/kg, $S = \text{Rs. } 100$ (staff time; free delivery), $L = 7$ d.

> **PYQ:** Compared with S1, S2 is: **Lower-cost, longer lead-time supplier** ✓ *(Rs. 19 vs 20; 7 d vs 4 d)*
>
> *Why: Annualise demand, then apply EOQ, avg inventory = $Q/2$, and ROP = $d \times L$.*\
> $D = 80 \times 365 = \mathbf{29,200\text{ kg}}$ ✓\
> $\text{EOQ}_{S1} = \sqrt{\dfrac{2 \times 29,200 \times 144}{4}} = \sqrt{2,102,400} \approx \mathbf{1,450\text{ kg}}$ ✓\
> $\text{EOQ}_{S2} = \sqrt{\dfrac{2 \times 29,200 \times 100}{4}} = \sqrt{1,460,000} \approx 1,208.3\text{ kg} \Rightarrow \text{Avg inv}_{S2} = \dfrac{1,208.3}{2} \approx \mathbf{604\text{ kg}}$ ✓\
> $\text{ROP}_{S1} = 80 \times 4 = 320\text{ kg}$; $\text{ROP}_{S2} = 80 \times 7 = 560\text{ kg}$ → **S2, because lead time is longer** ✓\
> *(Trap: forgetting $1/2$ for average inventory gives 1,208 kg instead of 604 kg.)*

---

### 3.5 Economic Production Quantity (EPQ) — Make Model

Used for **in-house production** where items are **produced and consumed simultaneously** (**gradual replenishment** at daily rate $\bar{c} > \bar{d}$). Inventory builds at $\bar{c} - \bar{d}$ for $t$ days, then falls at $\bar{d}$.

$$\text{EPQ } (Q^*) = \sqrt{\frac{2DS}{H\left(1 - \dfrac{\bar{d}}{\bar{c}}\right)}} \qquad t = \frac{Q^*}{\bar{c}} \qquad I_{\max} = Q\left(1 - \frac{\bar{d}}{\bar{c}}\right) \qquad \text{Avg Inv} = \frac{I_{\max}}{2}$$

$$\text{TAC} = \frac{D}{Q}S + \frac{Q}{2}\left(1 - \frac{\bar{d}}{\bar{c}}\right)H + D \cdot C_m$$

• *Symbols:* $S$ = setup cost/run<br>• $\bar{c}$ = daily production capacity<br>• $\bar{d}$ = daily demand ($D / \text{working days}$)<br>• $C_m$ = unit manufacturing cost<br>• $t$ = production run time/cycle (days).

**How to solve EPQ (4 steps):**
1. Convert $D$ and $C$ to matching daily rates ($\bar{d}$, $\bar{c}$) and compute $(1 - \bar{d}/\bar{c})$. *(You can also use annual $D/C$.)*
2. Plug $H_{\text{eff}} = H(1 - \bar{d}/\bar{c})$ into the EOQ formula (**always gives EPQ > EOQ**).
3. Self-check: annual setup cost $(D/Q)S$ = annual holding cost $\frac{Q}{2}(1 - \bar{d}/\bar{c})H$.
4. Run time $t = Q^*/\bar{c}$ (do **NOT** divide by $\bar{d}$ — that gives the *full cycle*).

- **Sensitivity:**
  - $D\uparrow \text{ or } S\uparrow \Rightarrow \text{EPQ}\uparrow$
  - $H\uparrow \text{ or } \bar{c}\uparrow \Rightarrow \text{EPQ}\downarrow$
- **Worked example (scooter seat cushions):**
  - $D = 60,000$, 300 d ($\bar{d} = 200$/d), $\bar{c} = 1,000$/d, $S = \text{Rs. } 6,000$, $H = \text{Rs. } 12$ → $Q^* = \sqrt{720,000,000/9.6} \approx \mathbf{8,660\text{ units}}$
  - Setup = **Rs. 41,569**
  - Holding ≈ **Rs. 41,568**
  - $t = 8,660/1,000 = \mathbf{8.66\text{ days}}$

> **CLA:** In the EPQ model, which statement is TRUE?
> - **Production and demand occur simultaneously** ✓
>
> **CLA:** The EPQ model is most suitable when:
> - **Items are produced internally and consumed simultaneously** ✓
>
> **CLA:** Main difference between EOQ and EPQ:
> - **EOQ assumes instantaneous replenishment, EPQ assumes gradual replenishment** ✓

**CLA:** GreenTech: $D = 48,000$/yr, capacity = 240,000/yr, $S = \text{Rs. } 1,800$, $H = \text{Rs. } 10$/unit/yr, 300 days. Find optimal lot size.

> *Why: Annual production and demand rates give the exact same ratio $\bar{d}/\bar{c} = 48,000/240,000 = 0.2$.*\
> $\text{EPQ} = \sqrt{\dfrac{2 \times 48,000 \times 1,800}{10 \times (1 - 0.2)}} = \sqrt{\dfrac{172,800,000}{8}} = \sqrt{21,600,000} \approx 4,647.58$\
> **Answer = 4,648 units** ✓\
> *(Trap: skipping $(1 - d/c)$ gives EOQ = 4,157, too small.)*

**Q:** Scooter cushion EPQ = 8,660 units, daily capacity = 1,000/day, daily demand = 200/day. Find production run time $t$ per cycle.

> *Why: Production runs at capacity $\bar{c}$, so $t = \text{EPQ} / \bar{c}$.*\
> $t = 8,660 / 1,000 = 8.66\text{ days}$\
> **Answer = 8.66 days** ✓\
> *(Trap: $8,660/200 = 43.3$ days is the **full cycle** length, not production time.)*

---

### 3.6 Make-or-Buy Decision: SoundMax Case

**Rule:** Compare **Total Annual Cost** including **$D \times \text{unit cost}$** — never compare setup/holding alone.

*Data:* $D = 24,000$/yr, 300 working days ($\bar{d} = 80$/d), holding rate **18%** of unit cost.

| Item | Strategy 1: **BUY (EOQ)** | Strategy 2: **MAKE (EPQ)** |
|------|---------------------------|----------------------------|
| Unit cost / $H$ | • $C_s = \text{Rs. } 650$<br>• $H = \text{Rs. } 117$ | • $C_m = \text{Rs. } 620$<br>• $H = \text{Rs. } 111.6$ |
| Order/Setup & Capacity | • $S = \text{Rs. } 1,000$<br>• Instant | • $S = \text{Rs. } 6,000$<br>• $\bar{c} = 300$/day |
| Optimal lot size | $\sqrt{2(24,000)(1,000)/117} \approx \mathbf{641}$ *(exact 640.51)* | $\sqrt{\frac{2(24,000)(6,000)}{111.6(1-80/300)}} \approx \mathbf{1,876}$ *(exact 1,875.92)* |
| Annual Order / Setup | **Rs. 37,470** | **Rs. 76,760** |
| Annual Holding | **Rs. 37,470** | **Rs. 76,760** |
| Annual Material Cost ($D \times C$) | $24,000 \times 650 =$ **Rs. 1,56,00,000** | $24,000 \times 620 =$ **Rs. 1,48,80,000** |
| **Total Annual Cost** | **Rs. 1,56,74,940** | **Rs. 1,50,33,520** |

- **Decision:** **MAKE in-house** — saves **Rs. 6,41,420/year** (~Rs. 6.41 lakh). *(On setup+holding alone, MAKE looks twice as dear, but the Rs. 30/unit material saving saves Rs. 7.20 lakh!)*

---

### Other tested points

> **PYQ:** Little's Law is expressed as:
> - **Average WIP inventory = Average flow rate × Average Lead Time** ✓
>
> **PYQ:** D1: extra technician for daily machine inspections; D2: automated drilling replacing manual. Impact?
> - **D1: Increase in cost**<br>**D2: Improvement in quality** ✓
>
> **PYQ:** Three stations have capacities of 6, 4, and 5 u/hr. Overall system capacity?
> - **4 units per hour** *(bottleneck = station with lowest capacity)* ✓
>
> **PYQ:** Which station is the bottleneck in a three-station line?
> - **Station with lowest capacity** ✓
>
> **PYQ:** The process capability index ($C_p$) primarily assesses:
> - **Process spread relative to specifications** ✓
>
> **PYQ:** Comparing $C_p > 1$ vs $C_p < 1$:
> - **$C_p > 1$: process spread smaller than spec width**<br>**$C_p < 1$: spread larger than spec width** ✓

**PYQ:** Average flow rate = 10 units/hour, average lead time = 5 hours. Find average WIP.

> *Why: Little's Law: $\text{WIP} = R \times T$.*\
> $\text{WIP} = 10 \times 5 = 50$\
> **Answer = 50 units** ✓

---

## Quick Reference: Module 3

| Situation | Formula / Answer |
|-----------|-----------------|
| Direction of info / material | • Info **upstream** (customer → supplier)<br>• Material **downstream** |
| Reduce bullwhip | **POS + EDI**, 3PL/4PL, EDLP, cut lead time & fixed order cost |
| Order from external supplier | **EOQ**: $\sqrt{2DS/H}$ |
| Produce in-house while consuming | **EPQ**: $\sqrt{2DS / [H(1 - \bar{d}/\bar{c})]}$ |
| When to reorder | **ROP** $= d \times L$ |
| Production run time (EPQ) | $t = \text{EPQ} \div \bar{c}$ *(NOT $\bar{d}$)* |
| Make vs Buy comparison | **Must include** $D \times C_s$ vs $D \times C_m$ |
| EOQ / EPQ self-check | Annual ordering/setup cost **=** Annual holding cost |

### Sounds right, but wrong

| Tempting Mistake | Correct Rule |
|------------------|--------------|
| Distributor is upstream of factory | Distributor is **downstream** (closer to customer) |
| Price discounts smooth supply chains | • Promotions **cause** bullwhip<br>• Use **EDLP** |
| Include unit price inside EOQ formula | Ignore price unless $H$ is given as **% of price** |
| Avg inventory at EOQ = $Q$ | Avg inventory $= \mathbf{Q/2}$ (bakery S2: 604, not 1,208) |
| EPQ < EOQ | **EPQ > EOQ** because $(1 - d/c) < 1$ lowers denominator |
| Run time $t = Q/\bar{d}$ | • $Q/\bar{d}$ = **full cycle**<br>• Run time $t = Q/\bar{c}$ |
| Skip material cost in Make-vs-Buy | **Never skip $D \times C$** — SoundMax flips from Buy to **Make** |
| Mix daily $d$ with annual $H$ | Always convert $d \to D$ using **365, 320, or 300** days |

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Unit match** | • Annual $H$ demands annual $D$<br>• Match days/yr stated in the problem |
| **Equal-cost check** | At optimal EOQ/EPQ, ordering (or setup) cost **equals** holding cost |
| **ROP driver** | Same demand $\Rightarrow$ **longer lead time** always means higher ROP |
| **Bullwhip cure** | Cut layers, cut delays, share **real-time POS** data, stabilise prices |
| **Day-to-day stock** | • Cyclic, pipeline, and safety stock drive ongoing control<br>• Hedging/seasonal/decoupling are strategic |

---

## MODULE 4: Assuring Quality in Operations

---

### 4.1 Six Sigma, DPMO & DMAIC

**Six Sigma** delivers **near-zero defects** (1–2 defects per million) through disciplined, data-driven process control. **Mumbai dabbawalas** deliver **200,000 tiffins/day** at near-zero error via manual coordination, decentralised coding, and standard work — no GPS/AI.

- **Why 99% isn't enough:**
  - Insurance firm (2,767,884 policies): 0.50% business + 1.10% retail (1.05% avg) = **28,965 defective policies**. *(5-star hotel at 99%: 1 unpaid checkout every 3 days, 15 soiled tables, 250 broken plates, 40 mixed drinks, 20 wrong laundry sets daily.)*
  - Better quality → fewer disruptions, less rework/inventory/indirect cost → **higher productivity, lower cost**

$$\text{DPMO} = \left(\frac{d}{k \times n}\right) \times 1,000,000$$

• *Symbols:* $d$ = defects observed<br>• $k$ = defect opportunities per unit<br>• $n$ = units observed.<br>*(Mfg uses **PPM**; services use **DPMO**.)*
*Worked check (hotel check-in):* $k = 11,\ n = 1,250,\ d = 357 \Rightarrow \dfrac{357}{11 \times 1,250} \times 10^6 = \mathbf{25,963}$ *(do not drop $k = 11$!).*

- **4 Premises:**
  1. Continuous & **data-driven**
  2. **Prevention & elimination** (NOT detection & correction)
  3. Standard = **zero defects**
  4. Owned by **producers/deliverers**, NOT the QC dept

| DMAIC Phase | Core Activity |
|-------------|---------------|
| **D**efine | Problem, requirements, project scope, charter, goals |
| **M**easure | Variables to measure, method, data collection & synthesis |
| **A**nalyze | Graphical tools, **sources of variation**, vital few root causes |
| **I**mprove *(Implement)* | Generate/validate fixes, new process maps, eliminate variations |
| **C**ontrol | Control plan, **revised standard procedures**, training to hold gains |

- **Six Sigma Roles:** **Sponsor** (senior mgmt: scope, approvals, resources), **Coach** (stats/tools/change expert), **Master Black / Black / Green Belts** (depth of training & experience), **Process Owner** (manager/supervisor), **Team Leader & Members** (day-to-day operators).

> **CLA:** Role, core strength, and OM principle of Mumbai's dabbawalas?
> - Role: **Delivering home-cooked meals to office workers** ✓
> - Core strength: **Manual coordination and decentralized logistics** ✓
> - OM principle: **Continuous improvement and standard work** ✓
>
> **CLA:** A Six Sigma program specifically addresses:
> - **Quality issues** ✓
>
> **CLA:** Manufacturing firms measure defects in terms of "defects per million opportunities".
> - **True** ✓ *(PPM is typical for manufacturing, DPMO for services.)*
>
> **CLA:** Which system is a better method of quality management?
> - **Prevention and Elimination** ✓
>
> **CLA:** Correct sequence of Six Sigma DMAIC phases?
> - **Define → Measure → Analyze → Improve → Control** ✓
>
> **CLA:** In DMAIC, at which stage is each done?
> - Identifying possible sources of variation = **Analyze** ✓
> - Arriving at plans to eliminate identified variations = **Improve (Implement)** ✓
> - Establishing new standards = **Control** ✓

---

### 4.2 Quality Gurus & TQM

| Guru | Key Exam Contribution |
|------|-----------------------|
| **W. E. Deming** | • Top-mgmt role, **PDCA cycle**, **14-point agenda**<br>• Father of Japanese QMS (Deming Award) |
| **Joseph Juran** | **Quality Trilogy:** Planning → Control (stats) → Improvement (breakthroughs) |
| **Philip Crosby** *(1980)* | **5 Absolutes:**<br>(1) Conformance to standards<br>(2) System = **prevention**<br>(3) Standard = **zero defects**<br>(4) Measure = **price of non-conformance**<br>(5) No such thing as a quality problem |
| **Kaoru Ishikawa** | • **Cause & Effect (Fishbone)** diagram<br>• **CEDAC** (with Action Card) |
| **Shigeo Shingo** | **Poka-Yoke** (mistake-proofing / fool-proofing) |
| **Genichi Taguchi** | • **Loss function**<br>• **Design of Experiments (DoE)** |

- **TQM** (*"Total"* = everyone, everywhere, every time):
  - **4 critical aspects** — **Top management role** (lead, signal, resolve trade-offs), **Employee involvement & training** (middle mgmt shifts from control → facilitation), **Tools & techniques**, and **Quality system** (e.g., ISO docs)
  - *(TQM solves problems; JIT exposes them.)*

> **CLA:** Total Quality Management (TQM) emphasizes:
> - **Organization-wide involvement in continuous quality improvement** ✓
>
> **CLA:** Which is true with respect to a TQM program?
> - **Top Management support is very critical for a TQM program to succeed** ✓

---

### 4.3 Quality Management & Planning Tools

| Purpose | Operational QC Tools | Planning & Design / Mgmt Tools |
|---------|----------------------|--------------------------------|
| **Highlight problems** | **Control Charts** | — |
| **Find opportunities** | **Histograms**, Check Sheets, **Pareto Diagrams** *(high→low bars + cum. %)*, Scatter Diagrams, Graphs | — |
| **Analyse root causes** | **Fishbone (Cause & Effect)**, **CEDAC** *(open board + problem/solution cards)* | Affinity Diagram, Relationship Diagram |
| **Build quality in / Strategy** | — | Tree Diagram, **Matrix Diagram**, Matrix Data Analysis, PDPC, Arrow Diagram, **Poka-Yoke**, **QFD** |

- **Pareto example (earth-moving equipment):** Reworks 26, Leakage 25, Missing 24, Loose fitting 15, Fouling 5, Poor routing 5 → drill into Reworks (Design 33, Drawing clarity 23, Vendor 23, Tooling 15, Process 6).
- **Poka-Yoke examples:** SIM-card notch, pen-drive/USB shape, RAM slot, radial-drill sensors + auto-counter (forces through-hole before retracting).
- **Matrix Diagram:** 2D plot of **importance** (*less imp / qualifying / order-winning*) × **performance vs competition** → flags **Urgent Action Zone** (e.g., enquiry lead time, mfg lead time, delivery reliability).
- **QFD (House of Quality):**
  - 4 linked houses (*needs → design attributes → actions → process*)
  - Roof captures trade-offs (e.g., restaurant: steaming hot `++` vs quick order processing `−`)

> **CLA:** Which tool is commonly used to determine the root causes of defects?
> - **Fishbone Diagram** ✓
>
> **CLA:** Poka-Yoke is a technique to:
> - **Build quality into a product by eliminating the source of the problem** ✓

---

### 4.4 SPC Fundamentals & Early Detection Rules

- **Common (random) causes:** inherent, uncontrollable (humidity, wear, bad weather).
- **Assignable (special) causes:** non-random, fixable (skill gap, equipment shift, SOP change).
- **Separating test — VOC vs VOP:** **Voice of Customer** = Target, **USL**, **LSL** (spec tolerance = USL − LSL). **Voice of Process** = process average, **UCL**, **LCL** (process spread = UCL − LCL). *"In control" ≠ "meets specs".*
- **Normal rule:** $\pm 3\sigma$ covers **99.73%** → crossing UCL/LCL signals an **assignable cause** (out of control).
- **Out-of-control response (5 steps):**
  1. Remove outlier & recompute limits
  2. Investigate assignable causes
  3. None: resume with revised limits
  4. Found: implement countermeasures & resume
  5. Stabilise, re-establish limits & monitor
- **7 Early Detection Rules ("When to Stop", zones C = $\pm 1\sigma$, B = $1$–$2\sigma$, A = $2$–$3\sigma$):**
  - **1** point beyond Zone A
  - **9** in a row in Zone C or beyond *(9, NOT 8)*
  - **6** in a row steadily rising/falling
  - **14** alternating up & down
  - **2 of 3** in Zone A or beyond
  - **4 of 5** in Zone B or beyond
  - **15** in a row in Zone C.

> **CLA:** Data points outside UCL/LCL suggest:
> - **Assignable causes of variation — the process is out of control** ✓\
> *(Trap: does NOT mean customer specification limits were exceeded.)*
>
> **CLA:** In an airline's operation, bad weather is a:
> - **Common cause** ✓
>
> **CLA:** Customer specification limits represent the voice of the process.
> - **False** ✓ *(Specs = **Voice of the Customer**; control limits = Voice of the Process.)*
>
> **CLA:** Main purpose of control limits in SPC?
> - **To identify variations caused by assignable (non-random) causes** ✓
>
> **CLA:** Main purpose of early detection rules in SPC?
> - **Detect non-random patterns or drifts before defects occur** ✓
>
> **CLA:** Which SPC zone pattern suggests a possible assignable cause?
> - **Six points in a row steadily increasing or decreasing** ✓

---

### 4.5 Control Charts: Choosing, Formulas & Worked Cases

| Chart | Data Type | Use When | Center Line | Limits |
|-------|-----------|----------|-------------|--------|
| **$\bar{X}$ & $R$** | **Variable** *(continuous)* | Measuring weight, length, diameter, time | $\bar{\bar{X}}$ / $\bar{R}$ | • $\bar{\bar{X}} \pm A_2\bar{R}$<br>• $D_3\bar{R}$ to $D_4\bar{R}$ |
| **$p$-chart** | **Attribute** *(binary)* | Proportion defective (good vs bad per item) | $\bar{p}$ | $\bar{p} \pm 3\sqrt{\bar{p}(1-\bar{p})/n}$ *(floor LCL at 0)* |
| **$c$-chart** | **Attribute** *(count)* | Defect count per constant unit/area/time | $\bar{c}$ | $\bar{c} \pm 3\sqrt{\bar{c}}$ *(floor LCL at 0)* |

- **1 bottle with 2 faults** = **1 defective** ($p$-chart) vs **2 defects** ($c$-chart). **Multiple fault criteria, 1 good/bad verdict** = still **$p$-chart**!
- **Exact constants** *(Juran & Gryna, 1995; **$n$ = subgroup size**, NOT number of subgroups)*:

| $n$ | 2 | 3 | 4 | **5** | 6 | 7 | 8 | 9 | 10 |
|-----|---|---|---|-------|---|---|---|---|----|
| **$A_2$** | 1.880 | 1.023 | 0.729 | **0.577** | 0.483 | 0.419 | 0.373 | 0.337 | 0.308 |
| **$D_3$** | 0 | 0 | 0 | **0** | 0 | 0.076 | 0.136 | 0.184 | 0.223 |
| **$D_4$** | 3.268 | 2.574 | 2.282 | **2.114** | 2.004 | 1.924 | 1.864 | 1.816 | 1.777 |

**How to solve any chart (4 steps):**
1. Pick chart: continuous → $\bar{X}$ & $R$<br>Good/bad → $p$<br>Defect count/unit → $c$.
2. Compute centre line ($\bar{\bar{X}}, \bar{R}$, or $\bar{p}$, or $\bar{c}$)<br>Look up $A_2, D_3, D_4$ using **subgroup size $n$**.
3. Compute UCL and LCL (if $p$- or $c$-chart LCL $< 0$, write **0**).
4. Plot **every** sample (check **both** $\bar{X}$ and $R$!) and zone rules → conclude in control or stop.

**3 Case Results:**
- **Textile ($c$-chart, 20 rolls):** Sum = 84 → $\bar{c} = \mathbf{4.2}$, $\sigma = \mathbf{2.05}$, limits **0 to 10.35** *(max = 7 → in control)*.
- **Bottling ($p$-chart, 25 × 100):** Sum = 162 → $\bar{p} = \mathbf{0.0648}$, $\sigma_p = \mathbf{0.0246}$, limits **0 to 0.1387** *(max = 0.12 → in control)*.
- **Shakti Foods Part A ($\bar{X}$ & $R$, 16 × $n=5$ pouches):** $\bar{\bar{X}} = \mathbf{0.5050}$, $\bar{R} = \mathbf{0.0142}$. $\bar{X}$ limits: **0.4968–0.5132** (all OK). $R$ limits: **0–0.0300** → Subgroup 16 has $R = \mathbf{0.0316 > 0.0300}$ (**OUT OF CONTROL — dispersion!**).
- *(Cylinders: $\bar{X}$ & $R$: $\bar{\bar{X}}=12.417, \bar{R}=0.119 \Rightarrow$ 12.348–12.486 & 0–0.252. $p$-chart: $n=100, \bar{p}=0.105 \Rightarrow$ 0.012–0.198.)*

> **CLA/PYQ:** A **p-chart** is used to monitor:
> - **The proportion (fraction) of defective items in a sample** ✓
>
> **PYQ:** A **c-chart** is used to monitor:
> - **Number of defects per inspection unit** *(count data)* ✓
>
> **CLA:** $\bar{X}$ and $R$ charts are used to monitor:
> - **Variable (continuous) data — $\bar{X}$ shows average, $R$ shows variability** ✓
>
> **CLA:** Which chart fits each scenario?
> - Logistics fleet **number of accidents** = **c-chart** ✓
> - Printing press: job good if **no spelling, font, colour, or spacing error** = **p-chart** ✓
> - Call centre: customer satisfied if **answered within 4 rings** = **p-chart** ✓
> - Ball bearings **diameter** = **$\bar{X}$ and R chart** ✓
> - Loan approval **time in hours** = **$\bar{X}$ and R chart** ✓

**CLA:** Formulas — (a) UCL for c-chart; (b) $\sigma_p$ when $\bar{p}=0.05,\ n=100$.

> **Answer (a):** $\text{UCL} = \mathbf{\bar{c} + 3\sqrt{\bar{c}}}$ ✓\
> **Answer (b):** $\sigma_p = \mathbf{\sqrt{0.05(1 - 0.05)/100}}$ ✓

**CLA:** Control limit numericals (direct plug-in):

> *1. $\bar{c} = 9$ defects/unit:* $\text{UCL} = 9 + 3\sqrt{9} = \mathbf{18}$; $\text{LCL} = 9 - 9 = \mathbf{0}$ ✓\
> *2. $\bar{c} = 4$ defects/unit:* $\text{UCL} = \mathbf{4 + 3\sqrt{4}}$ ✓\
> *3. $R$-chart ($n=5,\ D_3=0,\ D_4=2.114,\ \bar{R}=4$):* $\text{LCL} = 0(4) = \mathbf{0}$; $\text{UCL} = 2.114(4) = \mathbf{8.456}$ ✓\
> *4. $\bar{X}$-chart ($A_2=0.577,\ \bar{R}=4,\ \bar{\bar{X}}=25$):* $25 \pm 0.577(4) = 25 \pm 2.308 \Rightarrow$ **UCL = 27.3, LCL = 22.7** ✓

**Q:** Call centre: 20 daily samples of $n = 100$ calls; 100 non-conforming calls total (>4 rings). Find $p$-chart UCL.

> *Why: $\bar{p} = \text{total defectives} / \text{total calls}$; then $\bar{p} + 3\sigma_p$.*\
> $\bar{p} = 100 / 2,000 = 0.05$; $\sigma_p = \sqrt{0.05 \times 0.95 / 100} = 0.02179$\
> $\text{UCL} = 0.05 + 3(0.02179) = 0.1154$ *(LCL negative → 0)*\
> **Answer = 0.1154** ✓

**PYQ (15 Feb 2026) — $p$-chart Case:** 20 samples, $n = 100$. Given limits: **LCL = 0.015, UCL = 0.20**. Sample 18 = **15 defectives**.

> *Why: Compare $p_{18}$ to the given control limits.*\
> $p_{18} = 15 / 100 = 0.15$. Since $0.015 < 0.15 < 0.20$:\
> **Sample 18 lies within the control limits** ✓

**PYQ (21 Jun 2026) — $p$-chart Case:** 20 samples, $n = 90$. Given limits: **LCL = 0.027, UCL = 0.200**. Sample 20 = **9 defectives**.

> *Why: Compare $p_{20}$ to the given control limits.*\
> $p_{20} = 9 / 90 = 0.10$. Since $0.027 < 0.10 < 0.200$:\
> **Sample 20 lies within the control limits** ✓

---

### 4.6 Process Capability ($C_p$ & $C_{pk}$)

$$C_p = \frac{\text{USL} - \text{LSL}}{6\sigma} \qquad C_{pk} = \min\!\left(\frac{\text{USL} - \mu_p}{3\sigma},\ \frac{\mu_p - \text{LSL}}{3\sigma}\right)$$

- **Separating test:** $C_p$ = **spread only** (ignores centering). $C_{pk}$ = **spread + centering** (always $\le C_p$).
- **Benchmark defects (Juran & Gryna):**
  - $C_{pk} = 0.25 \to$ **453,255 ppm**
  - $0.50 \to$ 133,614
  - $0.60 \to$ 71,861
  - $0.80 \to$ 16,395
  - **1.00 → 2,700 ppm**
  - $1.20 \to$ 318
  - $1.50 \to$ 7
  - **2.00 → 0.0018 ppm (Six Sigma)**
- **Shakti Foods Part B:** USL = 0.510, LSL = 0.490 ($\mu_s = 0.500$), $\sigma = 0.006$.
  - Original ($\mu_p = 0.500$): $C_p = 0.020/0.036 = \mathbf{0.56}$.
  - Drifted ($\mu_p = 0.505$): $C_{pk} = \min(0.005/0.018,\ 0.015/0.018) = \min(0.28,\ 0.83) = \mathbf{0.28}$.
  - *Same $\sigma$, capability halved by drift!* Fix: **re-centre to 0.500 kg** (then cut $\sigma$).

> **CLA:** What does $C_p$ represent, and its formula?
> - **Ratio of specification spread to process spread: $(\text{USL} - \text{LSL}) / 6\sigma$** ✓
>
> **CLA/PYQ:** Primary objective of $C_{pk}$?
> - **Evaluating process centering and spread relative to customer specifications** ✓
>
> **PYQ:** Which statement is correct about $C_{pk}$?
> - **Higher $C_{pk}$ indicates the process is closer to target and within specs** ✓

**Q:** Ball bearings: USL = 10.05 mm, LSL = 9.95 mm, $\mu = 10.02$ mm, $\sigma = 0.01$ mm. Assess $C_p$ and $C_{pk}$.

> *Why: Compute $C_p$ from full tolerance, then $C_{pk}$ from the nearer limit.*\
> $C_p = (10.05 - 9.95) / (6 \times 0.01) = 0.10/0.06 = \mathbf{1.67}$\
> $C_{pk} = \min\!\left(\dfrac{10.05 - 10.02}{0.03},\ \dfrac{10.02 - 9.95}{0.03}\right) = \min(1.00,\ 2.33) = \mathbf{1.00}$\
> **Answer: $C_p = 1.67$, $C_{pk} = 1.00$ — spread capable, mean off-centre toward USL** ✓

---

### 4.7 Service Quality & Five-Gap Model

- **3 unique features:**
  - **Intangibility** (performances — cannot be counted, inventoried, measured, or verified before delivery), **Heterogeneity** (varies by staff/customer/day), **Simultaneity** (produced & consumed together; no "service recall")
  - Quality depends on **expectations vs perceptions** and **delivery process** *(not just outcome — e.g., airline delay handling, 1999 US e-tailers returning money + USD 50)*
- **5-Gap Model (Parasuraman, Zeithaml & Berry, 1985):**
  - **Gap 1** (mgmt misunderstands expectations)
  - **Gap 2** (no means/commitment/know-how to set specs)
  - **Gap 3** (delivery falls short — staff variability, training, morale)
  - **Gap 4** (external comms — over-promising in brochures, hiding QA efforts)
  - **Gap 5** (Expected − Perceived $= f(\text{Gaps 1–4})$)

> **CLA:** Differentiating factor(s) of services vs products?
> - **Services cannot be inventoried; quality happens during/after delivery and cannot be tested in advance** ✓
>
> **CLA:** Why is service quality harder to assure than product quality?
> - **Services are performances that cannot be counted, measured, or verified before delivery** ✓
>
> **CLA:** Which relates to a service quality gap?
> - **Lack of tech investment (G2) AND ambitious brochures (G4) AND low worker morale (G3) — All of the above** ✓

---

### Other tested points

*Data:* $d = 100$ kg/day, 365 days/yr, $H = \text{Rs. } 2$/kg/yr. **S1:** Rs. 10/kg, $S = \text{Rs. } 100$, $L = 5$ d. **S2:** Rs. 9.50/kg, $S = \text{Rs. } 81$ (free delivery), $L = 8$ d.

> **PYQ:** Compared to S1, S2 is: **Lower-cost, longer lead-time supplier** ✓
>
> *Why: Annualise $d$, apply $\text{EOQ} = \sqrt{2DS/H}$ and $\text{ROP} = d \times L$.*\
> $D = 100 \times 365 =$ **36,500 kg/year** ✓\
> $\text{EOQ}_{S1} = \sqrt{\dfrac{2 \times 36,500 \times 100}{2}} = \sqrt{3,650,000} \approx$ **1,910 kg** ✓\
> $\text{EOQ}_{S2} = \sqrt{\dfrac{2 \times 36,500 \times 81}{2}} = \sqrt{2,956,500} \approx$ **1,720 kg** ✓\
> **Higher ROP = Supplier S2** *(800 kg vs 500 kg — longer lead time needs more cover)* ✓

---

## Quick Reference: Module 4

| Situation | Answer / Tool |
|-----------|---------------|
| Continuous measurement (weight, length, hrs) | **$\bar{X}$ & $R$ chart** *(read **both**!)* |
| Binary item (good/bad, pass/fail, ≤4 rings) | **$p$-chart** |
| Count of defects per constant unit/roll/area | **$c$-chart** |
| Negative LCL on $p$- or $c$-chart | Set **LCL = 0** |
| $n$ for $A_2, D_3, D_4$ table | **Subgroup size** *(e.g., 5, NOT 16)* |
| Root-cause analysis | **Fishbone / CEDAC** |
| Eliminate mistake at source | **Poka-Yoke** |
| Off-centre process | • **$C_{pk} < C_p$**<br>• Re-centre first |
| Six Sigma capability target | **$C_{pk} = 2$** *(0.0018 ppm)* |

### Sounds right, but wrong

| Tempting Mistake | Correct Rule |
|------------------|--------------|
| DPMO divides defects by units ($d/n$) | Divide by **total opportunities** ($d / (k \times n)$) — don't drop $k$ |
| Many fault types = $c$-chart | If each item gets **one good/bad verdict**, use **$p$-chart** |
| Look up $n$ = number of subgroups | $n$ = **items per subgroup** (Shakti: $n=5$, not 16) |
| Report negative LCL on $p$- or $c$-chart | Clamp LCL to **0** |
| $\bar{X}$ chart OK means process is in control | Check **$R$ chart too** (Shakti SG 16 failed $R$, not $\bar{X}$) |
| 8 points on one side = stop rule | Rule = **9 points in a row** in Zone C or beyond |
| Specs (USL/LSL) = Voice of Process | • Specs = **Voice of Customer**<br>• UCL/LCL = Voice of Process |
| "In control" means "meets customer specs" | Stability ≠ capability — check **$C_p$ and $C_{pk}$** |

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Chart pick** | • Measured scale → $\bar{X}, R$<br>• Pass/fail → $p$<br>• Count/unit → $c$ |
| **Zone alarm** | Stop even inside limits for: 1 >3$\sigma$, **9** same side, **6** trending, **14** alternating |
| **Capability check** | • Always report $C_{pk}$ when $\mu_p \neq \mu_s$<br>• **$C_{pk} = 1 \to 2,700$ ppm**, **$2 \to$ Six Sigma** |
| **Service gaps** | Fix Gaps 1–4 (research, specs/resources, training, honest comms) to close Gap 5 |
| **Quality owner** | Quality belongs to **people doing the work**, not the QC department |
