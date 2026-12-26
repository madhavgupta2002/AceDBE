## MODULE 1: Non - Parametric Methods

> **Exam tip:** Finals are concept-heavy; Excel is **NOT** supplied—only a calculator, formula sheet, and tables. Focus on choosing the right test, computing $df$, test statistics, and interpreting p-values.

---

### Parametric vs Non-Parametric Methods

- **Parameter:** A number summarizing a population—mean ($\mu$), proportion ($p$), or variance ($\sigma^2$).
- **Separating test:**
  - *Does the test assume a specific population distribution (e.g., Normal)?*
  - Yes = **parametric**
  - No = **non-parametric (distribution-free)**

| Aspect | Parametric | Non-Parametric |
|--------|-----------|----------------|
| **Distribution** | Assumes specific family (Normal, Bernoulli) | None (**distribution-free**) |
| **Data type** | Continuous (interval/ratio) | Categorical, ordinal, skewed, or small $n$ |
| **Basis** | Raw values and parameter estimates | **Relative ranks**, frequencies, or counts |
| **Sample size & power** | • Smaller $n$ needed<br>• **More powerful** if valid | Larger $n$ needed for same precision |
| **Outliers / skew** | • Sensitive<br>• Misleading if assumptions fail | **Robust** (ranks ignore extreme magnitudes) |
| **Result detail** | Quantifies effect (e.g., mean difference) | Often shows only *whether* a difference exists |

- **Rule & exception:**
  - Prefer parametric tests when assumptions hold
  - Switch to non-parametric if data is skewed, multimodal, has outliers, or $n$ is too small to confirm normality

> **CLA/Q:** Which of the following is a parametric test? (Lists include Kruskal-Wallis, Wilcoxon signed-rank, Chi-square GoF, Mann-Whitney U, Spearman's rank, Friedman)
> - **Two-sample / independent samples t-test** *(relies on population normality)* ✓
>
> **CLA:** Which type of data is best suited for non-parametric tests?
> - **Ordinal and categorical data** ✓
>
> **Q:** What is the key distinction between parametric and non-parametric tests?
> - **Parametric tests require distributional assumptions, while non-parametric tests do not** ✓
>
> **CLA (Written):** Philosophical difference between parametric and non-parametric methods; choose for (a) average student height assuming normality, (b) satisfaction vs service quality with no distributional assumption.
> - **Parametric assumes a specific distribution (a: parametric, normality assumed)**<br>**Non-parametric is distribution-free (b: non-parametric, no assumption made)** ✓

---

### Concept of Independence & Joint Distributions

Two events are **independent** if knowing one occurred gives no information about the other.

$$\text{Multiplication Rule: } P(A \cap B) = P(A) \cdot P(B)$$

$$\text{Random variables } X, Y \text{ independent} \iff P(X = x, Y = y) = P(X = x) \cdot P(Y = y) \quad \forall (x, y)$$

- **Example (shoes & phone case):**
  - $P(A) = 0.3$, $P(B) = 0.2 \Rightarrow P(A \cap B) = 0.06$ if independent
  - Positive dependence (shoes + socks): joint probability $>$ product
  - Negative (shoes + slippers): joint $<$ product
- **Sampling variability:**
  - In real samples, observed joint counts rarely equal exact products
  - Chi-square tests whether gaps are too large to be chance
- **Self-check:** Always verify marginal probabilities sum to **1**, and check the rule for **every** pair.

> **CLA:** If A and B are independent with $P(A) = 0.3$ and $P(B) = 0.5$, find $P(A \cap B)$.
> - **0.15** *($0.3 \times 0.5 = 0.15$)* ✓
>
> **CLA:** We refer to $P(A \cap B) = P(A) \cdot P(B)$ as the ______
> - **Multiplication Rule of Probabilities** ✓
>
> **CLA:** What does $P(\text{Gaming console} \cap \text{Age 18–25}) > P(\text{Gaming console}) \cdot P(\text{Age 18–25})$ establish?
> - **The two events are NOT independent (they are dependent)** ✓
>
> **Q:** Joint PMF is $P(X=x, Y=y) = (x+y)/36$ for $x, y \in \{1, 2, 3\}$. Are $X$ and $Y$ independent?
> - **No, because joint PMF $\ne$ product of marginals** *(additive $x+y$ cannot factor; check: $P(1,1)=2/36 \ne (9/36)(9/36)=1/16$)* ✓

**CLA (Written):** Given $P(X=x, Y=y) = 1/8$ on $\{(1,1),(1,2),(2,1),(2,2)\}$ and $1/4$ on $\{(3,1),(3,2)\}$, find marginals and test independence.

> *Why: Sum across the other variable for marginals, then check $P(X,Y) = P(X)P(Y)$ for every pair.*\
> • $P(X=1) = \frac{1}{8}+\frac{1}{8} = \frac{1}{4}$<br>• $P(X=2) = \frac{1}{4}$<br>• $P(X=3) = \frac{1}{4}+\frac{1}{4} = \frac{1}{2}$ (sum = 1).\
> $P(Y=1) = \frac{1}{8}+\frac{1}{8}+\frac{1}{4} = \frac{1}{2}$; $P(Y=2) = \frac{1}{2}$ (sum = 1).\
> Check: $\frac{1}{4}\times\frac{1}{2}=\frac{1}{8}$ (matches first four); $\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$ (matches last two).\
> **Answer = X and Y are independent** ✓

---

### Chi-Square Test of Independence (Categorical Variables)

- **When to use:** Test whether two **categorical** variables in a contingency (two-way) table are associated.
- **Separating test:** *Do you have two variables in a cross-tab (rows × columns)?* Yes = **Test of Independence**. One variable vs a theoretical distribution = **Goodness of Fit**.
- **$H_0$:** Variables are **independent** (no association).
- **$H_1$:** Variables are **dependent** (associated).
- **Test statistic** (always **right-tailed** because squared deviations are $\ge 0$):

$$E_{ij} = \frac{\text{Row Total}_i \times \text{Column Total}_j}{\text{Grand Total}}, \qquad \chi^2 = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \qquad df = (r - 1)(c - 1)$$

- **Decision rule:** Reject $H_0$ if $\chi^2 > \chi^2_{\alpha, df}$ or **p-value $< \alpha$**.
- **Excel functions:** `UNIQUE()` (categories), `COUNTIFS()` (cell counts), `CHISQ.DIST.RT(statistic, df)` (right-tail p-value).
- **Worked numbers:**
  - *Bloomberg Businessweek* ($r=3, c=2, df=2$): first-class domestic $O_{11}=29$, $E_{11}=(51\times 642)/920 = 35.59$, cell $= 1.22$, total $\chi^2 = 100.43$, $p \approx 0$ → ticket type depends on trip type
  - *HR Dept × Salary* ($n=14,999$, $10 \times 3$, $df=18$): Sales-Low $E = (7316\times 4140)/14999 = 2019.35$, total $\chi^2 = 700.92$, $p \approx 10^{-137}$ (Management alone contributes $\approx 636.77$)
- **Business meaning:** Tiny p-value proves **association**, **NOT** causation or which group causes the gap (inspect cell deviations).

> **CLA:** Formula for the chi-square test statistic for independence?
> - **$\sum (O - E)^2 / E$** ✓
>
> **CLA:** What is the null hypothesis for a Chi-Square Test of Independence?
> - **The two variables are independent of each other** ✓
>
> **CLA:** In a Chi-Square Test of Independence, reject $H_0$ when ______
> - **p-value is less than the significance level ($\alpha$)** ✓
>
> **CLA:** Chi-square test of independence gives p-value = 0.003. Best interpretation?
> - **Enough evidence to conclude the two variables are dependent** *(NOT causation or normality)* ✓
>
> **PYQ:** A very small p-value in the Chi-Square test indicates:
> - **Strong evidence against independence** ✓
>
> **PYQ:** Retail firm studies store location (Urban/Semi-urban/Rural) vs payment mode (Cash/Card/UPI). Correct $H_0$?
> - **Store location and mode of payment are independent** ✓
>
> **PYQ:** Contingency table analysis gives $\chi^2 = 18.2$, $df = 6$, $p = 0.006$. Decision at $\alpha = 0.01$?
> - **Reject $H_0$; variables are not independent** *($0.006 < 0.01$)* ✓
>
> **CLA (Written):** F.R.I.E.N.D.S. lines for 6 characters (total 50,700) with funny % given (57.8%–66.6%). How to test equal funny proportions?
> - **Build a $6 \times 2$ table (funny vs non-funny counts, $df = 5$); run chi-square test of independence and reject if $p < \alpha$** *(must include non-funny counts so row totals match)* ✓

**CLA:** Given $O = 27$ and $E = 30$, find the cell contribution to $\chi^2$.

> *Why: Single-cell term in $\sum (O - E)^2 / E$.*\
> $(27 - 30)^2 / 30 = 9 / 30$\
> **Answer = 0.3** ✓

**CLA:** Tea shop table: Gender (Male, Female) × Flavour (Mint, Normal, Ginger). Find $df$.

> *Why: Independence test uses $df = (r - 1)(c - 1)$.*\
> $df = (2 - 1)(3 - 1) = 1 \times 2$\
> **Answer = 2** ✓ *(Trap: $2 \times 3 = 6$ forgets to subtract 1)*

**PYQ:** Florist table: Rose colour (Red, White, Pink) × Purpose (Wedding, Other events, Individual gifts, Personal use). Choose the right test and $df$.

> *Why: Two categorical variables → chi-square test of independence.*\
> $df = (3 - 1)(4 - 1) = 2 \times 3 = 6$\
> **Answer = Test of independence with $\chi^2$ ($df = 6$)** ✓ *(Trap: $3 \times 4 = 12$)*

**CLA:** Two researchers classify 300 students (X: 200, Y: 100). Column "Above Average" totals 69. Find expected count for Researcher X, "Above Average".

> *Why: Despite the question calling it "goodness of fit", it is a contingency table → use $E = (\text{Row} \times \text{Col}) / N$.*\
> $E = (200 \times 69) / 300 = 13800 / 300$\
> **Answer = 46** ✓

**Q:** 300 employees across 7 tech companies (luxury car: Yes=50, No=250; totals: Infosys 40, Wipro 35, TCS 45, CTS 30, Tech M 30, Accenture 65, IBM 55). Given $p = 0.398$, find $\chi^2$ and $df$.

> *Why: $r = 7$ companies, $c = 2$ outcomes. Compute $E_{\text{yes}} = n_i \times 50/300 = n_i/6$.*\
> $df = (7 - 1)(2 - 1) = 6$\
> Cell sums (Yes + No): Infosys $2.000$ + Wipro $0.691$ + TCS $0.040$ + CTS $2.160$ + Tech M $0.960$ + Accenture $0.372$ + IBM $0.004 = 6.227$\
> **Answer = $\chi^2 = 6.23$, $df = 6$** ✓

**PYQ:** Consulting charges vs difficulty: Easy (Low 0, High 6), Moderate (7, 8), Hard (3, 6). Test at $\alpha = 0.05$ without merging.

> • *Why: Test of independence with row totals 6, 15, 9*<br>• *Column totals 10, 20*<br>• *$N = 30$.*\
> Expected: Easy (2, 4), Moderate (5, 10), Hard (3, 6).\
> $\chi^2 = \frac{(0-2)^2}{2} + \frac{(6-4)^2}{4} + \frac{(7-5)^2}{5} + \frac{(8-10)^2}{10} + 0 + 0 = 2.0 + 1.0 + 0.8 + 0.4 = 4.2$\
> $df = (3 - 1)(2 - 1) = 2$. 📋 **Supplied Table (Table A.4, $\alpha=0.05, df=2$):** cutoff $= 5.99$.\
> $4.2 < 5.99 \Rightarrow$ fail to reject $H_0$.\
> **Answer = $\chi^2 = 4.2$, NOT rejected (independent)** ✓

---

### Chi-Square Test of Independence (Continuous Variables)

To test dependence between two **continuous** variables (or one continuous + one categorical), **discretize (bin)** numerical data into balanced intervals (e.g., HR satisfaction: 5 bins of 0.2; avg monthly hours: $\le 150, 150\text{–}200, 200\text{–}250, >250$), count cells with `COUNTIFS()`, then run the standard chi-square test.

- **3 advantages over Pearson correlation ($r$):**
  - Works with **non-normal, multimodal, or outlier-prone** data
  - Detects **non-linear** relationships
  - Less sensitive to data-entry errors
- **Binning rule:** Avoid too few or too many bins, and avoid empty or very small cell counts.

> **CLA (Written):** Test whether HR satisfaction level is independent of average monthly hours worked, and connect to Pearson correlation.
> - **Bin both continuous variables, run chi-square test of independence**<br>**Compare conclusion with Pearson $r$ (chi-square also catches non-linear links that $r$ misses)** ✓

---

### Goodness-of-Fit Test: Concept & Principles

- **When to use:** Check whether observed counts in $k$ categories/bins match a **specified theoretical or historical distribution** (Uniform, Multinomial, Poisson, Normal, Binomial).
- **$H_0$:** Data follows the specified distribution.
- **$H_1$:** Data does **NOT** follow it *(never says **which** alternative fits)*.
- **Test statistic** (always **right-tailed / upper-tail**):

$$E_i = P(\text{category or bin } i) \times n, \qquad \chi^2 = \sum_{i=1}^{k} \frac{(O_i - E_i)^2}{E_i}, \qquad df = k - 1 - p$$

- **$p$ = number of parameters estimated from sample data** (Uniform: **0**; claimed/given proportions: **0**; Poisson with estimated $\hat{\lambda}$: **1**; Normal with estimated $\bar{x}, s$: **2**). If a parameter is **given in advance**, subtract **0**.
- **Rule:** Count $k$ **after** merging empty/low-count cells. Check that $\sum P_i = 1$ and $\sum O_i = \sum E_i = n$.
- **HR Uniform example ($n=14,999$, 10 bins):** $E = 1499.9$ each, bin 1 ($O=553$) contributes $597.78$, total $\chi^2 = 2710.25$, $df = 10 - 1 - 0 = 9$, $p = 0$ → satisfaction is **NOT** uniform.
- **Excel function:** `CHISQ.DIST.RT(statistic, df)`.
- **Business meaning:** Validates assumed models before using them in forecasting, inventory planning, quality control, or risk pricing.

> **PYQ:** Which statement is true about the goodness-of-fit test?
> - **Always a right-tailed (upper-tail) test** *(large deviations only appear in the upper tail)* ✓
>
> **CLA (Written):** Fundamental idea, $H_0$/$H_1$, and two practical applications of goodness-of-fit tests.
> - **Compares observed data to a theoretical distribution ($H_0$: follows distribution; $H_1$: does not)**<br>**e.g., normal stock returns in finance, Poisson defects in quality control** ✓

**CLA (Written):** Six-sided die rolled 120 times: observed 25, 18, 22, 20, 19, 16. Test fairness at $\alpha = 0.05$.

> *Why: Uniform expected counts, zero parameters estimated.*\
> $E = 120 / 6 = 20$ each.\
> $\chi^2 = (25 + 4 + 4 + 0 + 1 + 16) / 20 = 50 / 20 = 2.5$\
> $df = 6 - 1 - 0 = 5$. 📋 **Table A.4 ($\alpha = 0.05, df = 5$):** $11.070$.\
> $2.5 < 11.070 \Rightarrow$ fail to reject $H_0$.\
> **Answer = $\chi^2 = 2.5$; die is fair** ✓

**Q:** 220 customers choose colours: Red 65, Blue 55, Green 40, Yellow 60. Claim: equally distributed. Find $\chi^2$ and the test.

> *Why: Single variable vs claimed uniform distribution → Goodness of Fit.*\
> $E = 220 / 4 = 55$ each.\
> $\chi^2 = \frac{(65-55)^2 + (55-55)^2 + (40-55)^2 + (60-55)^2}{55} = \frac{100+0+225+25}{55} = \frac{350}{55} \approx 6.36$\
> **Answer = 6.36 — Chi-Square goodness-of-fit test** ✓

**PYQ:** Opinions on capital punishment ($n = 150$): Yes 40, No 60, No Opinion 50. Test uniformity at 95% confidence.

> *Why: Uniform expected counts ($E = 150/3 = 50$), $df = 3 - 1 - 0 = 2$.*\
> $\chi^2 = \frac{(40-50)^2}{50} + \frac{(60-50)^2}{50} + \frac{(50-50)^2}{50} = 2 + 2 + 0 = 4$\
> 📋 **Table A.4 ($\alpha = 0.05, df = 2$):** $5.991$. Since $4 < 5.991$, fail to reject $H_0$.\
> **Answer = $\chi^2 = 4$; the distribution is uniform** ✓

**PYQ:** ABC University past shares: Business 35%, Liberal Arts 35%, Education 30%. Sample of 300: 90, 120, 90. Conclusion at $\alpha = 0.05$?

> *Why: Proportions given in advance → $p = 0$, $df = 3 - 1 = 2$.*\
> $E$: Business $= 105$, Liberal Arts $= 105$, Education $= 90$.\
> $\chi^2 = \frac{(90-105)^2}{105} + \frac{(120-105)^2}{105} + 0 = \frac{450}{105} \approx 4.29$.\
> 📋 **Supplied Table (Table A.4, $\alpha=0.05, df=2$):** $5.99$. Since $4.29 < 5.99$, fail to reject $H_0$.\
> **Answer = Proportions have NOT changed significantly** ✓

**PYQ:** Product shares claimed: Soap 40%, Shampoo 35%, Lotion 25%. Sample of 100: 38, 30, 32. Conclusion at $\alpha = 0.05$?

> *Why: Claimed shares give $E = 40, 35, 25$; $df = 3 - 1 - 0 = 2$.*\
> $\chi^2 = \frac{4}{40} + \frac{25}{35} + \frac{49}{25} = 0.1 + 0.714 + 1.96 = 2.774$.\
> 📋 **Supplied Table (Table A.4, $\alpha=0.05, df=2$):** $5.99$. Since $2.774 < 5.99$, fail to reject $H_0$.\
> **Answer = Fail to reject $H_0$ that the observed data fit the claimed distribution** ✓

---

### Goodness-of-Fit Case Studies: Poisson & Normal

| Distribution | Variable Type | Estimated Parameters ($p$) | Excel Function |
|--------------|--------------|---------------------------|----------------|
| **Poisson** | Non-negative integers ($0, 1, 2, \dots$; events in fixed time/space) | **1** ($\hat{\lambda} = \bar{x}$) | • `POISSON.DIST(k, mean, FALSE)` for exact $k$<br>• `TRUE` for $\le k$<br>• `1 - POISSON.DIST(k-1, mean, TRUE)` for $\ge k$ |
| **Normal** | Continuous (unequal end bins unavoidable) | **2** ($\bar{x}, s$) | `NORM.DIST(x, mean, sd, TRUE)` (CDF) |

- **HR Projects Poisson case ($n=14,999$):**
  - Only integer-count column suitable for Poisson (hours/years are genuinely continuous)
  - Merge zero-count ends ($0, 1, 2 \rightarrow \le 2$ and $\ge 7$) giving **$k = 6$ bins**, $\hat{\lambda} = 3.8$: cell 1 $O=2388$, $E=4025.79$, total $\chi^2 = 2780.09$, **$df = 6 - 1 - 1 = 4$**, $p = 0$ → **NOT** Poisson (some staff overloaded)
- **Poisson PMF (Term 1):** $P(X=k) = e^{-\lambda}\lambda^k/k!$. For $\lambda=2$: $P(1)=27\%$, $P(5)=3.6\%$.

> **PYQ:** A company fits a Poisson distribution to call-center arrivals and runs a goodness-of-fit test. Purpose?
> - **To validate whether the Poisson model is reasonable** ✓
>
> **Q:** A Poisson goodness-of-fit test uses 6 categories, with $\lambda$ estimated from the data. Degrees of freedom?
> - **4** *($df = 6 - 1 - 1 = 4$)* ✓
>
> **CLA (Written):** Test whether HR average monthly hours is normally distributed and check with a histogram.
> - **Run a normality goodness-of-fit test (chi-square with $k - 1 - 2$ df, or Shapiro-Wilk/K-S)**<br>**Confirm skewness/multiple peaks visually on a histogram** ✓

**PYQ:** Superstore case ($n = 5000$):<br>• $\log(\text{sales})$ has estimated mean 4.9, SD 1.7 across 5 bins: $(<2)$ O=238, E=220.1<br>• $(2\text{–}4)$ O=1322, E=1271.2<br>• $(4\text{–}6)$ O=1938, E=2214.7<br>• $(6\text{–}8)$ O=1400, E=1123.4<br>• $(>8)$ O=102, E=170.6.<br>Find $\chi^2$ and conclusion ($\alpha = 0.05$).

> *Why: Normal GoF with 2 estimated parameters ($\mu, \sigma$).*\
> $\chi^2 = \frac{(17.9)^2}{220.1} + \frac{(50.8)^2}{1271.2} + \frac{(-276.7)^2}{2214.7} + \frac{(276.6)^2}{1123.4} + \frac{(-68.6)^2}{170.6}$\
> $= 1.456 + 2.030 + 34.570 + 68.104 + 27.585 = 133.74$\
> $df = 5 - 1 - 2 = 2$. 📋 **Supplied Table (Table A.4, $\alpha=0.05, df=2$):** $5.99$.\
> $133.74 > 5.99 \Rightarrow$ reject $H_0$.\
> **Answer = $\chi^2 \approx 133.7$, reject normality** ✓

---

### Wilcoxon Signed-Rank Test (One-Sample & Paired)

- **When to use:** Non-parametric alternative to **one-sample t-test** (vs hypothesized median $m_0$) or **paired t-test** (before/after or matched pairs, diff $= \text{After} - \text{Before}$) when normality fails or $n$ is small.
- **Name trap:** One-sample or paired = **Wilcoxon signed-rank** . Two independent groups = **Mann-Whitney U / Wilcoxon rank-sum**.
- **$H_0$:** Median $= m_0$ (one-sample) or median difference $= 0$ (paired).
- **$H_1$:** $\ne$ (two-tailed) or $>$ / $<$ (one-tailed).
- **Procedure:**
  1. Compute $d_i = X_i - m_0$ (or $Y_i - X_i$). **Drop zero differences** and reduce $n$.
  2. Rank $|d_i|$ ascending (`RANK.AVG` in Excel assigns average rank for ties—e.g., places 7, 8, 9 get **8**, **NOT** 7.5).
  3. Restore original $+$ / $-$ signs<br>Sum positive ranks ($W^+$) and negative ranks ($|W^-|$).
  4. **Self-check:** $W^+ + |W^-| = \frac{n(n+1)}{2}$. If it fails, a tie was ranked wrong.
- **Decision rules:**
  - **Small sample ($n < 30$):**
    - $W = \min(W^+, |W^-|)$ (two-tailed)
    - Reject $H_0$ if **$W \le \text{critical value}$** *(opposite of $\chi^2$ and $|z|$!)*
    - For **one-tailed**, use the sum matching the *opposite* direction of $H_1$ (e.g., for increase, check $|W^-|$)
  - **Table A.6 trap:**
    - Columns are **two-tailed** $\alpha$
    - For $n = 10$: 5% two-tailed (`0.05`) = **8**
    - 5% one-tailed (`0.1`) = **10**
  - **Large sample ($n \ge 30$):**

$$z = \frac{W^+ - \mu_W}{\sigma_W}, \qquad \mu_W = \frac{n(n+1)}{4}, \qquad \sigma_W = \sqrt{\frac{n(n+1)(2n+1)}{24}}$$

  - Reject $H_0$ if $|z| > 1.96$ ($\alpha=5\%$) or $|z| > 2.58$ ($\alpha=1\%$). Excel two-tailed p-value: `2 * (1 - NORM.DIST(|z|, 0, 1, TRUE))`.
- **HR Avg Monthly Hours ($n=14,999$, $m_0 = 200$):** $W^+ = 57,539,873$, $z = 2.44$. Rejects at **5%** ($2.44 > 1.96$), **NOT** at **1%** ($2.44 < 2.58$).
- **Business meaning:** Evaluates whether a shift/intervention changed the **median** without letting outliers distort results.

> **CLA:** When is the Wilcoxon Signed-Rank test used?
> - **Comparing two dependent (paired) groups without assuming normality** ✓
>
> **Q:** Which test is a non-parametric alternative to the paired t-test?
> - **Wilcoxon signed-rank test** ✓
>
> **CLA:** What does the Wilcoxon Signed-Rank test statistic measure?
> - **Sum of the ranks of positive and negative differences** ✓
>
> **Q:** How are tied differences handled in the Wilcoxon signed-rank test?
> - **Assigned the same average rank** ✓
>
> **Q:** Null hypothesis of the Wilcoxon signed-rank test?
> - **The median difference between pairs is zero** ✓
>
> **PYQ:** Wilcoxon Signed-Rank test gives $p < 0.05$. Correct interpretation?
> - **The median of differences is significantly different from zero** ✓
>
> **CLA (Written):** How does Wilcoxon signed-rank differ from t-test, and when is it useful?
> - **Tests medians using ranks without normality assumption**<br>**Ideal for skewed/small before-and-after data ($H_0$: median diff $= 0$)** ✓
>
> **CLA (Written):** Testing if HR "last evaluation" central tendency $= 0.7$ with Wilcoxon vs t-test. Why might results differ?
> - **Wilcoxon tests the median and t-test tests the mean**<br>**Skewness or outliers pull mean and median apart** ✓

**CLA:** Physician claims median visits $= 5$. Sample ($n=10$): 9, 10, 8, 4, 8, 3, 0, 10, 15, 9. Find $W^+$ and $W^-$.

> *Why: Compute $X_i - 5$, rank $|d_i|$ with average ranks for ties, check $W^+ + |W^-| = 10(11)/2 = 55$.*\
> Differences: $+4, +5, +3, -1, +3, -2, -5, +5, +10, +4$.\
> Sorted $|d_i|$: $1(-), 2(-), 3(+), 3(+), 4(+), 4(+), 5(-), 5(+), 5(+), 10(+)$.\
> Correct ranks: $1(-), 2(-), 3.5(+), 3.5(+), 5.5(+), 5.5(+), \mathbf{8}(-), \mathbf{8}(+), \mathbf{8}(+), 10(+)$. *(Three tied 5s share places 7, 8, 9 → avg = 8.)*\
> $W^+ = 3.5+3.5+5.5+5.5+8+8+10 = 44$; $W^- = -(1+2+8) = -11$. Check: $44 + 11 = 55$.\
> **Answer = $W^+ = 44$, $W^- = -11$** ✓

**CLA (Written):** Marketing campaign visits for 10 customers — Pre: 50, 60, 45, 80, 30, 55, 70, 40, 85, 90; Post: 55, 65, 48, 75, 40, 60, 72, 45, 90, 85. Test difference at $\alpha = 0.05$ (two-tailed).

> *Why: Paired small sample ($n = 10 < 30$); use Table A.6.*\
> Diff (Post − Pre): $+5, +5, +3, -5, +10, +5, +2, +5, +5, -5$.\
> Abs diffs sorted: $2(+)$ [1], $3(+)$ [2], seven $5$s in places 3–9 [avg **6**: five $+$, two $-$], $10(+)$ [10].\
> $W^+ = 1+2+5(6)+10 = 43$; $|W^-| = 2(6) = 12$. Check: $43 + 12 = 55$.\
> $W = \min(43, 12) = 12$. 📋 **Table A.6 ($n=10$, two-tailed $\alpha=0.05$):** $8$.\
> Since $12 > 8$, **do NOT reject $H_0$** *(compare the smaller sum, not $W^+ = 43$)*.\
> **Answer = $W = 12 > 8$; do NOT reject $H_0$ (no significant difference at 5%)** ✓

**Q:** Delivery times ($n=10$): 22, 26, 24, 30, 28, 23, 25, 27, 29, 31. Claim: median $= 24$ hrs. Given two-tailed CV $= 8$, find $W^+$ and conclusion.

> *Why: Subtract 24, drop zero difference (effective $n = 9$), rank remaining 9.*\
> Diff: $-2, +2, \mathbf{0}, +6, +4, -1, +1, +3, +5, +7$.\
> Ranks (9 items): $1(-)\to 1.5, 1(+)\to 1.5, 2(-)\to 3.5, 2(+)\to 3.5, 3(+)\to 5, 4(+)\to 6, 5(+)\to 7, 6(+)\to 8, 7(+)\to 9$.\
> $W^+ = 1.5+3.5+5+6+7+8+9 = 40.0$; $|W^-| = 5.0$. Check: $40 + 5 = 45 = 9(10)/2$.\
> $W = \min(40, 5) = 5 \le 8$ (and 📋 **Table A.6, $n=9$, 0.05:** $5$, so $5 \le 5$ also rejects).\
> **Answer = $W^+ = 40.0$; reject $H_0$** ✓

**Q:** Training productivity ($n=6$, one-tailed $\alpha=0.05$, CV $= 2$): Before 72, 65, 80, 68, 75, 82; After 78, 70, 82, 65, 77, 85. Test for increase.

> *Why: Paired differences (After − Before); one-tailed increase tests $|W^-|$ vs CV.*\
> Diff: $+6, +5, +2, -3, +2, +3$.\
> Ranks:<br>• $2(+), 2(+)$ [1.5 each]<br>• $3(-), 3(+)$ [3.5 each]<br>• $5(+)$ [5]<br>• $6(+)$ [6].\
> $W^+ = 1.5+1.5+3.5+5+6 = 17.5$; $|W^-| = 3.5$. Check: $17.5 + 3.5 = 21 = 6(7)/2$.\
> 📋 **Table A.6 ($n=6$, one-tailed 0.05 = col `0.1`):** $2$. Since $|W^-| = 3.5 > 2$, fail to reject $H_0$.\
> **Answer = $W^+ = 17.5$; fail to reject $H_0$** ✓

**PYQ:** "SayCheese!" claims median shelf life $= 3$ weeks. Sample ($n=8$, days): 15, 14, 24, 22, 17, 19, 13, 16. Find the test statistic.

> *Why: Convert units first (**3 weeks = 21 days**); options include standardized z-score.*\
> Diff ($X - 21$): $-6, -7, +3, +1, -4, -2, -8, -5$. Unique $|d_i|$ → ranks $1(+), 2(-), 3(+), 4(-), 5(-), 6(-), 7(-), 8(-)$.\
> $W^+ = 1 + 3 = 4$; $|W^-| = 32$. Check: $4 + 32 = 36 = 8(9)/2$.\
> $\mu_W = \frac{8(9)}{4} = 18$; $\sigma_W = \sqrt{\frac{8(9)(17)}{24}} = \sqrt{51} = 7.1414$.\
> $Z = \frac{4 - 18}{7.1414} = -1.9604 \approx -1.96$\
> **Answer = $-1.96$** ✓ *(Trap: raw $W^+ = 4$ is a distractor; check the units and z-score options)*

**PYQ:** Analyst speed ($n=10$, one-tailed $\alpha = 0.05$, testing decrease): Before 52, 47, 50, 46, 49, 53, 48, 51, 45, 50; After 49, 44, 47, 45, 45, 50, 47, 48, 43, 52. Conclusion?

> *Why: Paired differences (After − Before); testing decrease → compare $W^+$ to one-tailed CV.*\
> Diff: $-3, -3, -3, -1, -4, -3, -1, -3, -2, +2$.\
> Ranks:<br>• Two $1$s ($-$, 1.5 each)<br>• Two $2$s ($-, +$, 3.5 each)<br>• Five $3$s ($-$, places 5–9 → 7 each)<br>• One $4$ ($-$, 10).\
> $W^+ = 3.5$; $|W^-| = 51.5$. Check: $3.5 + 51.5 = 55$.\
> 📋 **Table A.6 ($n=10$, one-tailed $\alpha=0.05$, col `0.1`):** $10$. Since $3.5 \le 10$, reject $H_0$.\
> **Answer = Reject $H_0$; evidence that median time decreased** ✓

---

### Mann-Whitney U (Wilcoxon Rank-Sum) & Other Non-Parametric Tests

- **Mann-Whitney U / Wilcoxon rank-sum test:** Non-parametric alternative to the **independent two-sample t-test** (pool both groups, rank together, compare rank sums).
  - **$H_0$:** Distributions of the two independent groups are identical.
  - **$H_1$:** Distributions differ.
- **Kruskal-Wallis test:** Non-parametric alternative to **one-way ANOVA** (3+ independent groups, e.g., salary across multiple departments).

> **PYQ:** Two worker groups (Group A: $n=20$, Group B: $n=25$). Two-sample Wilcoxon rank-sum test gives $p = 0.003\%$. Best conclusion?
> - **The two groups perform significantly differently, but we cannot say which group is more productive** *($p = 0.00003 \ll 0.05$ rejects equality; direction needs rank sums or medians)* ✓
>
> **CLA (Written):** Compare HR salary distributions across multiple departments (excluding management, then excluding 4 departments). Which test?
> - **Kruskal-Wallis test** *(non-parametric ANOVA for 3+ independent groups)* ✓
>
> **CLA (Written):** Placement dataset: (a) test normality of CTC, (b) compare CTC between male and female students non-parametrically, (c) test if sector is independent of gender.
> - **(a) Normality goodness-of-fit test (e.g., K-S / chi-square), (b) Mann-Whitney U (Wilcoxon rank-sum) test, (c) Chi-square test of independence** ✓

---

## Quick Reference: Which Test Do I Use?

| Business Question | Parametric Test | Non-Parametric Test | Test Statistic / $df$ |
|-------------------|----------------|-------------------------------|----------------------|
| Are two categorical variables related? | — | **Chi-square test of independence** | $\chi^2 = \sum (O-E)^2/E$, $df = (r-1)(c-1)$ |
| Are two continuous variables related (non-normal / non-linear)? | Pearson $r$ | **Bin + chi-square independence** | $\chi^2$, $df = (r-1)(c-1)$ |
| Does data match a theoretical distribution? | — | **Chi-square goodness of fit** | $\chi^2$, $df = k - 1 - p$ |
| Does one sample's median equal $m_0$? | One-sample t-test | **Wilcoxon signed-rank (1-sample)** | • $W$ (Table A.6) if $n<30$<br>• $z$ if $n\ge 30$ |
| Did paired / before-after data change? | Paired t-test | **Wilcoxon signed-rank (paired)** | • $W$ (Table A.6) if $n<30$<br>• $z$ if $n\ge 30$ |
| Do 2 **independent** groups differ? | Two-sample t-test | **Mann-Whitney U / Rank-sum** | Pooled ranks |
| Do 3+ **independent** groups differ? | One-way ANOVA | **Kruskal-Wallis test** | Ranked groups |

### Sounds Right, but Wrong

| Wrong Claim (Exam Distractor) | Correct Rule |
|-------------------------------|--------------|
| Chi-square $p = 0.003$ proves one variable *causes* the other | Only proves **dependence/association**, **NOT** causation |
| Goodness-of-fit rejects if $\chi^2$ is too small *or* too large | • Always **right-tailed (upper-tail)**<br>• Only large $\chi^2$ rejects |
| Wilcoxon $p = 0.003\%$ proves Group A beats Group B | Two-tailed p-value proves difference only, **NOT** direction |
| Reject Wilcoxon small-sample $H_0$ when $W >$ critical value | Opposite of $\chi^2$/$z$: reject when **$W \le$ critical value** |
| Goodness-of-fit $df = r \times c$ or always $k - 1$ | • $df = k - 1 - p$<br>• Subtract **1** for Poisson $\hat{\lambda}$, **2** for Normal $\bar{x}, s$ |
| Parametric tests can only be used for categorical data | • Parametric = **continuous/normal**<br>• Non-parametric suits categorical/ordinal |
| Wilcoxon signed-rank tests equal group means | Tests whether **median** (or median difference) equals $m_0$ (or 0) |

---

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Chi-square expected count** | Independence: $(\text{Row} \times \text{Col})/N$. GoF: $P(\text{bin}) \times n$. Merge empty/tiny cells. |
| **Chi-square p-value (Excel)** | `CHISQ.DIST.RT(stat, df)`. Reject $H_0$ when $p < \alpha$. |
| **Goodness-of-fit $df$** | Uniform/claimed: $k-1$. Poisson (est. $\lambda$): $k-2$. Normal (est. $\mu, \sigma$): $k-3$. |
| **Wilcoxon tie check** | Always confirm $W^+ + \lvert W^- \rvert = n(n+1)/2$ after dropping zero differences. |
| **Wilcoxon Table A.6** | • Columns are **two-tailed** $\alpha$<br>• For one-tailed 5%, read column `0.1`. |
| **Significance level matters** | Same $z = 2.44$ rejects at 5% ($1.96$) but **NOT** at 1% ($2.58$). |

---

## MODULE 2: Advanced Regression Methods

> **Exam tip:** Focus on reading regression outputs (coefficients, SE, $t$, $p$, $R^2$), interpreting dummies and odds ratios, and computing probabilities/predictions on a calculator.

---

### Linear Regression Review & Key Assumptions

- **Simple vs Multiple:** Simple fits $Y = \beta_0 + \beta_1 X + \varepsilon$ (one predictor). Multiple fits $Y = \beta_0 + \beta_1 X_1 + \dots + \beta_k X_k + \varepsilon$ (holding other predictors fixed).
- **Workflow (in order):** Split data → Train model → Test model → Assess performance → Detect overfitting.

| Assumption | Meaning | Classic Violation / Diagnostic | Remedy |
|------------|---------|-------------------------------|---------------|
| **Linearity** | Constant $\Delta Y$ per unit $\Delta X$ | Diminishing returns (ad spend → sales) | Non-linear regression / transforms |
| **Independence of errors** | Residuals uncorrelated | Time series (today's stock vs yesterday's) | Time-series / AR models |
| **Homoscedasticity** | Constant error variance across $X$ | • **Funnel shape** in residuals vs fitted (**heteroscedasticity**)<br>• Biases SE & tests | Alternative estimation / transform |
| **Normality of errors** | Residuals normally distributed (needed for tests/CIs) | Skewed prices or binary outcomes | • Log transform<br>• Logistic regression |
| **No multicollinearity** | Predictors **NOT** highly correlated with each other | **VIF $> 10$** or $\|r\| \approx 0.9+$ (e.g., Price & AdSpend) | Drop/combine correlated predictors |

- **Exception:** The dependent variable $Y$ does **NOT** need to take both positive and negative values.
- **Separating test:**
  - *Is $Y$ continuous or binary (0/1)?*
  - Continuous = **linear regression**
  - Binary = **logistic regression**
  - Continuous but curved/skewed = **non-linear / log-transformed**

> **CLA:** In regression, ______ means the variance of errors remains constant across all levels of independent variables.
> - **Homoscedasticity** ✓
>
> **CLA:** Which is **NOT** a necessary assumption in conventional linear regression?
> - **Dependent variable takes both positive and negative values** *(assumptions cover independence, normality of errors, constant variance, no severe multicollinearity)* ✓
>
> **CLA:** In regression models, multicollinearity means:
> - **Independent variables should NOT be highly correlated with each other** *(no perfect multicollinearity)* ✓
>
> **CLA:** Which is the correct sequence for building and evaluating a linear regression model?
> - **Split data → Train model → Test model → Assess performance → Detect overfitting** ✓
>
> **CLA:** Two scenarios: (I) continuous dependent variable, (II) categorical dependent variable. Which models?
> - **Linear regression in (I) and logistic regression in (II)** ✓
>
> **PYQ:** Sales model ($\widehat{\text{sales}} = 210 - 1.6\text{Price} + 0.9\text{AdSpend} + 12\text{Holiday}$, $n=120$):<br>• $R^2=0.82$, VIFs = 12.5, 13.1, 1.2<br>• Funnel-shaped residuals<br>• $\text{Corr}(\text{Price}, \text{AdSpend}) = -0.91$.<br>Most defensible statement?
> - **Multicollinearity and heteroskedasticity both threaten inference** *(VIFs $>10$ confirm severe multicollinearity; funnel shape confirms heteroskedasticity; high $R^2$ cannot fix biased SEs)* ✓
>
> **CLA (Written):** Compare linear, logistic, and non-linear regression; choose for predicting future sales from ad spend.
> - **Linear = straight line for continuous $Y$**<br>**Logistic = S-curve for binary $Y$**<br>**Non-linear = curves (best for ad spend → sales due to diminishing returns)** ✓

---

### Linear Regression for Group Means, Dummies & Interactions

- **Two groups (replaces two-sample t-test):**
  - Use one binary dummy $X \in \{0, 1\}$. $E(Y \mid X=0) = \beta_0$
  - $E(Y \mid X=1) = \beta_0 + \beta_1$
  - **$\beta_1$ = difference in means**
  - Unlike a t-test/Wilcoxon, regression lets you **control for confounders**
  - *HR Accident example:* $\hat{\beta}_0 = 0.607$ (no accident), $\hat{\beta}_1 = +0.041$ (SE $0.006$, $t \approx 6.8$, significant) → accident group mean $\approx 0.648$ *(4.1 percentage points higher; unchanged after adding workload, tenure, promotion)*.
- **Multiple groups ($k$ categories, replaces ANOVA):**
  - Use **$k - 1$ dummy variables** (`IF()` in Excel)
  - Omitted category = **baseline** ($\beta_0$)
  - Including all $k$ dummies + intercept causes the **dummy-variable trap** (perfect multicollinearity)
  - *HR Salary example (baseline Low):* $\hat{\beta}_0 = 0.60$, Medium $+0.021$ ($\approx 0.621$), High $+0.037$ ($\approx 0.638$).
  - **Re-baselining rule:**
    - Changing baseline changes coefficients, **NOT** group means: $\text{new intercept} = \text{new baseline mean}$
    - $\text{new } \beta_j = \text{group } j \text{ mean} - \text{new baseline mean}$
- **Separating test (Fixed effect vs Interaction):** *Does a variable's shift stay constant across groups?* Yes = **fixed effect** (dummy enters alone). No (slope changes by group) = **interaction** ($D \times Z$).
  - **Dummy count trap:** 10 departments × 3 salaries with an intercept = $(10-1) + (3-1) + (9\times 2) = \mathbf{9 + 2 + 18 = 29}$ dummies *(count only the extra interaction terms, not all 30 combinations)*. Drop sparse interaction cells with few observations.

> **Q:** In $Y = \beta_0 + \beta_1 X$, what does the slope coefficient ($\beta_1$) represent?
> - **The average change in $Y$ for a one-unit increase in $X$, holding all else constant** ✓
>
> **CLA (Written):** How to test whether HR employees in different departments weigh salary differently in satisfaction?
> - **Add Department × Salary interaction terms**<br>**Significant interaction coefficients mean salary's effect differs by department** ✓

**Q:** With Low salary as baseline: intercept $= 0.601$, Medium $= +0.021$, High $= +0.037$. Re-run with High as baseline. Expected coefficients?

> *Why: Group means never change when re-baselining.*\
> Means: Low $= 0.601$, Medium $= 0.601 + 0.021 = 0.622$, High $= 0.601 + 0.037 = 0.638$.\
> • New intercept (High) $= 0.638$<br>• Low $= 0.601 - 0.638 = -0.037$<br>• Medium $= 0.622 - 0.638 = -0.016$.\
> • **Answer = Intercept 0.638**<br>• **Low = $-0.037$**<br>• **Medium = $-0.016$** ✓

---

### Reading Regression Output, $R^2$ & Adjusted $R^2$

- **$t$-statistic:** $t = \dfrac{\text{Estimate}}{\text{Std. Error}}$. Rough rule: $|t| > 2$ indicates significance at ~5%. Stars denote smaller p-values (`**` ~1%, `***` ~0.1%).
- **$R^2$ (coefficient of determination):** Share of total variation in $Y$ explained by the model.
- **Trap:** $R^2$ **never decreases** when predictors are added and does **NOT** prove every predictor is individually significant.
- **Adjusted $R^2$:** Adjusts $R^2$ for sample size $n$ and number of predictors $k$ (penalizes irrelevant predictors).
- **Intercept rule:** Retain a non-significant intercept unless theory forces the line through the origin.
- **Unit check:** Always plug $X$ in its **table units** (e.g., thousands) and read $\hat{Y}$ in its **output units** (e.g., millions).

> **Q:** In multiple regression, how does Adjusted $R^2$ differ from $R^2$?
> - **Adjusted $R^2$ accounts for the number of predictors and sample size** *(penalizes irrelevant additions)* ✓
>
> **PYQ:** HR models performance score on training hours, experience, satisfaction. What does $R^2 = 0.78$ mean managerially?
> - **The model explains 78% of the variation in performance** *(NOT accuracy or share of high performers)* ✓
>
> **PYQ:** Three-predictor sales regression gives $R^2 = 0.53$; price-only regression gives $R^2 = 0.12$. Which interpretation is **NOT** necessarily correct?
> - **All three regressors impact sales significantly** *($R^2$ measures overall variance explained, NOT individual p-values)* ✓
>
> **PYQ:** Superstore profit model (baseline Consumer): Intercept $-4.968$ ($p=0.606$), Corporate $+9.246$ ($p=0.404$), Home Office $+15.77$ ($p=0.233$), Items $+28.312$ ($p=0$). Which statement is **NOT** true?
> - **"Since the intercept term is non-significant, it must be removed from the model"** *(standard practice retains the intercept to avoid biasing slopes)* ✓
>
> **CLA (Written):** Multiple linear regression gives $R^2 = 0.032$. Good or bad fit, and how to improve?
> - **Poor fit (only 3.2% variance explained)**<br>**Add relevant predictors, interaction terms, or non-linear transformations** ✓

**CLA:** Student exam score model: $\hat{\beta}_0 = 32.85$, $\hat{\beta}_1 = 4.91$. Predict score for 10 hours studied.

> *Why: Substitute $X = 10$ into $\hat{Y} = \hat{\beta}_0 + \hat{\beta}_1 X$.*\
> $\hat{Y} = 32.85 + 4.91(10) = 81.95$\
> **Answer = 82** ✓

**Q:** Programmer lines of code: $\beta_0 = -30$, $\beta_1 = 4.5$, where $X$ is salary in **thousands of USD**. Predict for USD 48,000.

> *Why: Convert USD 48,000 to $X = 48$ (model units).*\
> $\hat{Y} = -30 + 4.5(48) = -30 + 216$\
> **Answer = 186 lines of code** ✓

**PYQ:** Cloud kitchen ratings output: Price ($t = 3.044, p = 0.002$\*\*); Delivery time Estimate $= -0.043$, SE $= 0.011$ ($t$ and $p$ blank). Best interpretation?

> *Why: Compute $t = \text{Estimate} / \text{SE}$.*\
> $t = -0.043 / 0.011 = -3.909$ *(closest option $-4.035$, from unrounded estimate $\approx -0.04438$)*.\
> $|t| \approx 4 \gg 2 \Rightarrow$ very small p-value.\
> **Answer = $t = -4.035$, highly significant** ✓

**PYQ:** City Sound Mart CD sales (in **USD 1,000,000s**): $\hat{Y} = 1.7 + 0.04 x_1 - 1.566666 x_2$, where $x_1 =$ teens (in **1,000s**), $x_2 = 0$ (urban), $1$ (rural). Predict for (a) urban with 10,000 teens, and (b) rural vs urban difference.

> *Why: Plug $x_1 = 10$, $x_2 = 0$ for (a); read $\beta_2$ directly for (b), scaling by 1,000,000.*\
> (a) $\hat{Y} = 1.7 + 0.04(10) - 0 = 2.1 \Rightarrow$ **USD 2,100,000** ✓\
> (b) $x_2 = 1$ vs $0$: $-1.566666 \times 1,000,000 \Rightarrow$ **USD 1,566,666 lower in rural district** ✓

---

### Logistic Regression: Sigmoid, Odds & Log-Odds

- **When to use:**
  - Binary outcome $Y \in \{0, 1\}$ (Bernoulli: $P(1)=p$, $P(0)=1-p$)
  - e.g., **employee attrition** (voluntary/involuntary departure), loan default, purchase
  - Linear regression fails because it is unbounded (can predict $p < 0$ or $p > 1$)
- **Key equations** *(keep the minus sign in $1/(1+e^{-z})$; dropping it gives $1-p$ — self-check: positive $z$ MUST give $p > 0.5$!)*:

$$\text{odds} = \frac{p}{1 - p}, \qquad z = \text{logit}(p) = \ln\!\left(\frac{p}{1 - p}\right) = \beta_0 + \beta_1 X_1 + \dots + \beta_k X_k$$

$$p = \frac{e^z}{1 + e^z} = \frac{1}{1 + e^{-z}}, \qquad \text{Odds Ratio (for } \Delta X\text{)} = e^{\beta \cdot \Delta X}$$

- **Interpreting coefficients:**
  - $\beta > 0$ raises log-odds and **odds** (and $p$ non-linearly)
  - Steepest slope is at $p = 0.5$, flat near 0 and 1
  - **Odds ratio $\ne$ probability ratio** ("times as likely")
  - *50% crossover (single $X$):* $z = 0 \Rightarrow x = -\beta_0/\beta_1$.
  - *Example (Instagram, $n=1069$):*
    - Women $328/532 = 61.6\%$ (odds $1.61$, $\ln = 0.475$)
    - Men $234/537 = 43.6\%$ (odds $0.77$, $\ln = -0.258$)
    - Model ($x=1$ woman): $\text{logit} = -0.258 + 0.733x$
    - Odds ratio $= e^{0.733} = 2.08$, while probability ratio is only $61.6/43.6 = 1.41$
- **Why standard $R^2$ is NOT used:**
  - $Y$ is binary and fitted by MLE (not OLS)
  - Variance of a Bernoulli depends on its mean
  - Use pseudo-$R^2$ or classification metrics
- **Assumptions:** Binary $Y$, linear relation to **log-odds**, independent observations, no severe multicollinearity. Residuals do **NOT** need to be normal.

> **CLA:** Logistic regression expresses ______ as a linear function of independent variables.
> - **Log-odds (logit)** ✓
>
> **CLA:** In logistic regression, the dependent variable is transformed using:
> - **The logistic (sigmoid) function** ✓
>
> **CLA:** Employee attrition refers to:
> - **Voluntary or involuntary departure of employees from an organization** ✓
>
> **Q:** Primary purpose of the logit transformation $\ln(p/(1-p))$?
> - **To model a linear relationship between predictors and log-odds (bounded $p$ via S-curve)** ✓
>
> **Q:** Which is **NOT** an assumption of logistic regression?
> - **Residuals must be normally distributed** ✓
>
> **PYQ:** Bank predicts loan default (Yes/No) from income, credit score, employment. Most appropriate model?
> - **Logistic regression** ✓
>
> **PYQ:** Why is $R^2$ **NOT** commonly used to evaluate logistic regression?
> - **The dependent variable is binary** *(uses MLE, not OLS)* ✓
>
> **PYQ:** A positive coefficient in logistic regression implies an increase in the predictor:
> - **Increases the odds of the outcome** *(NOT probability by the coefficient value)* ✓
>
> **Q/PYQ:** In logistic regression, if $\beta_1 = 0.5$ (or $0.7$), a one-unit increase in $X_1$:
> - **Multiplies the odds of $Y=1$ by $e^{0.5}$ (or $e^{0.7}$)** ✓
>
> **CLA (Written):** How does Binomial generalize Bernoulli? Find odds & log-odds at $p = 1/2$, $< 1/2$, $> 1/2$. Write hospital disease logistic model ($Y=1$ from Age, BP).
> - **Binomial = sum of $n$ independent Bernoulli trials**<br>**$p=0.5 \Rightarrow \text{odds}=1, \text{logit}=0$**<br>**$p<0.5 \Rightarrow \text{logit}<0$**<br>**$p>0.5 \Rightarrow \text{logit}>0$**<br>**$\ln(p/(1-p)) = \beta_0 + \beta_1\text{Age} + \beta_2\text{BP}$** ✓

**CLA:** Employee promotion logistic model: $\hat{\beta}_0 = 0.3$, $\hat{\beta}_1 = 0.2$. Probability for 6 years experience?

> *Why: Compute logit $z$, then $p = e^z/(1+e^z)$.*\
> $z = 0.3 + 0.2(6) = 1.5$\
> $p = e^{1.5} / (1 + e^{1.5}) = 4.4817 / 5.4817 = 0.8176$\
> **Answer = 82%** ✓ *(Trap: 18% is $1 - p$, what you get if you drop the minus sign in $1/(1+e^{-z})$)*

**Q:** Log-odds of disease $= -2 + 0.05(\text{Age})$. Predicted probability at Age 40?

> *Why: Compute $z$ then convert via sigmoid.*\
> $z = -2 + 0.05(40) = 0 \Rightarrow p = e^0 / (1 + e^0) = 1/2$\
> **Answer = 50%** ✓

**Q:** Readmission model: $\beta_0 = -3.2$, stay $\beta_1 = 0.15$/day, chronic $\beta_2 = 0.8$/condition. For 6 days and 2 conditions, find log-odds and $p$.

> *Why: Add linear terms for $z$, then convert to $p$.*\
> $z = -3.2 + 0.15(6) + 0.8(2) = -3.2 + 0.9 + 1.6 = -0.7$\
> $p = e^{-0.7} / (1 + e^{-0.7}) = 0.4966 / 1.4966 = 0.3318$\
> **Answer = Log-odds: $-0.7$; Probability: 33.2%** ✓

**PYQ:** Disease model has Biomarker $\beta = 2.0$. Patient Biomarker $= 3$. Log-odds (ignoring intercept)?

> *Why: Log-odds contribution $= \beta \cdot X$.*\
> $2.0 \times 3 = 6$\
> **Answer = 6** ✓

**PYQ:** Loan default: $\text{logit}(p) = -4.2 + 0.018(\text{Balance}) + 0.95(\text{LatePay})$, where Balance is in **thousands of Rs.** Odds ratio for a **Rs. 50,000** increase in Balance?

> *Why: Convert Rs. 50,000 to $\Delta X = 50$ units, then exponentiate $\beta \Delta X$.*\
> $\Delta z = 0.018 \times 50 = 0.9 \Rightarrow \text{OR} = e^{0.9} = 2.4596$\
> **Answer = 2.46** ✓ *(Trap: $e^{0.018} = 1.02$ is for Rs. 1,000, not Rs. 50,000)*

**PYQ:** Waiters tipping survey: 40/69 wearing red ($X=1$) and 130/349 wearing other colours ($X=0$) tipped. Model: $\hat{\beta}_0 = -0.52$, $\hat{\beta}_1 = 0.84$. Correct interpretation?

> *Why: Evaluate $p$ at $X=0$ and check sign of $\hat{\beta}_1$.*\
> $X=0$: $p = e^{-0.52}/(1+e^{-0.52}) = 0.5945/1.5945 = 0.373 \approx 37\%$ (matches $130/349$).\
> $X=1$: $z = -0.52 + 0.84 = 0.32 \Rightarrow p = 0.579 \approx 58\%$ (matches $40/69$).\
> **Answer = 37% chance of getting tipped in other colours, increasing significantly in red** ✓ *(Trap: NOT "84% more")*

**Q:** Payments app adoption: 300/500 urban ($X=1$) and 90/300 rural ($X=0$). Find $\hat{\beta}_0$, $\hat{\beta}_1$, and odds ratio $e^{\hat{\beta}_1}$.

> *Why: Compute odds for each group, take $\ln$, then difference.*\
> Rural odds $= 90/210 = 0.4286 \Rightarrow \hat{\beta}_0 = \ln(0.4286) = -0.847$.\
> Urban odds $= 300/200 = 1.5 \Rightarrow \ln(1.5) = 0.405$.\
> $\hat{\beta}_1 = 0.405 - (-0.847) = 1.253$; $\text{OR} = 1.5 / 0.4286 = 3.50$.\
> **Answer = $\hat{\beta}_0 = -0.847$, $\hat{\beta}_1 = 1.253$, OR = 3.50** ✓ *(Trap: 2.00 is the probability ratio $0.6/0.3$, NOT the OR)*

---

### Logistic Regression via MLE & Excel Solver

Probabilities are unobserved (we see only 0 or 1), so logistic regression uses **Maximum Likelihood Estimation (MLE)** instead of OLS: iteratively find coefficients that **maximize the probability of observing the actual data**.

| Excel Step | Column Formula | Purpose |
|------------|----------------|---------|
| **1. Log-odds ($z$)** | `= b0 + b1*x` | Linear predictor from trial $\beta$ cells |
| **2. Odds** | `= EXP(z)` | Convert log-odds to odds |
| **3. $P(\text{observed})$** | `= IF(y=1, odds/(1+odds), 1/(1+odds))` | Probability assigned to what happened |
| **4. Log-likelihood** | `= LN(P_obs)` | Avoids underflow ($\prod P_i \approx 0$ for ~15k rows) |
| **5. Solver** | Maximize `SUM(LL)` by changing $\beta$ cells | Method: **GRG Nonlinear**, unconstrained |

- **HR Attrition 1-variable:**
  - $\text{logit}(\text{quit}) = 0.974 - 3.832(\text{sat})$
  - At $\text{sat}=0$: $p \approx 72.6\%$
  - At $\text{sat}=1$: $p \approx 5.4\%$
  - 50% point: $0.974/3.832 = 0.254$
- **Multiple effects (add on log-odds scale, then exponentiate):** 5-var model (`sat` $-3.696$, `eval` $+0.085$, `hours` $+0.141$, `years` $+0.180$, `promo` $-1.778$): promotion + 2 extra years $= -1.778 + 2(0.180) = -1.418 \Rightarrow$ odds $\times 0.24$.
- **Scenario forecasting (8-var with salary dummies, Low baseline):**
  - Employee with sat 0.5, eval 0.7, 250 hrs, 1 yr, no promo → Low salary $z=-1.075$ ($p=25.4\%$)
  - Medium ($p=16.8\%$)
  - High ($p=4.7\%$)
  - Raising pay shrinks hours/eval coefficients

> **PYQ:** Which statement about MLE in logistic regression is **WRONG**?
> - **"The objective of MLE is to find data points which are most likely to appear"** *(MLE finds **parameters** maximizing likelihood of observed data; Solver runs it; under normal errors MLE also matches OLS in linear regression)* ✓
>
> **CLA (Written):** HR logistic attrition for (a) tenure $<3$ yrs vs $\ge 3$ yrs, and (b) adding Department & Salary dummies.
> - **Separate models reveal tenure-specific drivers**<br>**Adding dummies with Likelihood Ratio/AIC checks if department variation improves fit** ✓

---

### Variable Selection & Overfitting

Adding irrelevant predictors (especially many dummies/interactions) causes **overfitting** (training $R^2 \to 1$, poor unseen predictions), slow/failed convergence, and hard interpretation.

| Method | Start With | Each Step | Watch-out |
|--------|-----------|-----------|-----------|
| **Forward selection** | Intercept only | Add predictor improving model most | Misses joint effects |
| **Backward elimination** | Full model | Drop least significant predictor | Slow if many predictors |
| **Stepwise selection** | Intercept only | Add best **and** drop newly redundant ones | Standard compromise |
| **Ad hoc (p-values)** | Full model | Drop all non-significant terms once | Correlated terms shift p-values |

> **CLA (Written):** Why is variable selection important for predicting customer purchase (Yes/No)? Which model and criteria?
> - **Prevents overfitting (too many) and underfitting (too few)**<br>**Use logistic regression with p-values, AIC/BIC, and business relevance** ✓

---

### Non-Linear Regression & Bangalore House Price Case

| Model | Equation | Pattern / Business Example | Trap |
|-------|----------|---------------------------|------|
| **Polynomial** | $Y = \beta_0 + \beta_1 X + \beta_2 X^2 (+\beta_3 X^3)$ | Curves/turning points (demand vs price; U-shaped cost) | High degree overfits |
| **Exponential** | $Y = \beta_0 e^{\beta_1 X}$ ($\ln Y = \ln\beta_0 + \beta_1 X$) | • Rapid growth/viral campaign<br>• $\beta_1 \approx$ **% change in $Y$ per unit $X$** | Exact change $= e^{\beta_1}-1$ |
| **Logarithmic** | $Y = a + b \ln X$ | Fast rise then levels off (diminishing ad returns) | Opposite of exponential |
| **Power** | $Y = a X^b$ ($\ln Y = \ln a + b \ln X$) | Constant % change in $Y$ per % change in $X$ (**elasticity** = $b$) | Log-log model |
| **Logistic** | $p = 1/(1+e^{-z})$ | S-shaped growth / binary probability | Non-linear in $X$ |

- **NLS convergence:** Non-linear least squares is iterative and sensitive to **starting values**—poor initial guesses cause failure to converge.
- **Bangalore House Prices case** ($4,340$ rows, 10 variables):
  - Raw total price is heavily right-skewed → switch to **price per sq ft (ppsf)** → still positively skewed → take **$\ln(\text{ppsf})$** (symmetric, roughly normal).
  - *Log-linear model findings (baseline = Builder):* **RERA approved** (+, sig.), **Bedrooms** (+, sig.), **Sq ft** (−, sig. — larger flats cost less *per sq ft*), **Ready-to-move / Resale** (NOT sig. at 5%), **Owner & Dealer** (+, sig., Dealer $>$ Owner → cheapest to buy from Builder).
  - *Log-response trap:* Coefficient $b$ means a **$e^b - 1$** change (e.g., $0.15 \to +16.2\%$; $0.40 \to +49.2\%$), **NOT** $b$ directly.
  - *Next improvements:* Log-log (log area), categorical bedrooms, `posted_by × resale` interaction, location features, and **cross-validation** (e.g., 4,000 train / 340 test).

> **PYQ:** In the exponential model $Y = \beta_0 e^{\beta_1 X}$, what does $\beta_1$ represent?
> - **The (approximate) percentage change in $Y$ per unit increase in $X$** *(elasticity belongs to the log-log model $Y = \beta_0 X^{\beta_1}$)* ✓
>
> **PYQ:** An analyst fits $Y = \beta_0 e^{\beta_1 X}$ with NLS, but the algorithm fails to converge. Most likely reason?
> - **Poor choice of starting values** ✓
>
> **CLA (Written):** Nonlinear examples (exponential, logistic growth) and best model when server capacity gives diminishing reductions in response time.
> - **Exponential = viral growth, logistic = growth with saturation**<br>**Server response time suits reciprocal / exponential decay / logarithmic model** ✓
>
> **CLA (Written):** Five analysis questions for Bangalore house prices (distribution, location pattern, normality, posted-by difference, price drivers).
> - **Descriptive stats + map (1–2), K-S/chi-square normality on $\ln(\text{ppsf})$ (3), ANOVA/Kruskal-Wallis by poster (4), multiple regression on $\ln(\text{ppsf})$ (5)** ✓

---

## Quick Reference: Which Model Do I Use?

| Problem / Outcome $Y$ | Model | Key Formula / Output |
|-----------------------|-------|---------------------|
| Continuous $Y$, straight-line relation | **Linear regression** | • $\hat{Y} = \beta_0 + \sum \beta_i X_i$<br>• OLS |
| Continuous $Y$, 2 groups / $k$ groups | **Dummy regression** | $k - 1$ dummies vs baseline ($\beta_0$) |
| Effect of one $X$ depends on another | **Interaction term** | • Add $D \times Z$<br>• $2+9+18=29$ for $10\times 3$ |
| Binary $Y$ (Yes/No, 0/1) | **Logistic regression** | • $\ln\frac{p}{1-p} = z$, $p = \frac{1}{1+e^{-z}}$<br>• MLE |
| Right-skewed continuous $Y$ (prices) | **Log-linear regression** | • $\ln Y = \beta_0 + \sum \beta_i X_i$<br>• Effect $e^b - 1$ |
| Diminishing returns / viral growth / curve | **Log / Exp / Power / Poly** | • NLS or log-transform<br>• Check starting values |

### Sounds Right, but Wrong

| Wrong Claim (Exam Distractor) | Correct Rule |
|-------------------------------|--------------|
| Logistic formula is $p = 1/(1 + e^{\beta_0+\beta_1 x})$ | Needs a **minus sign**: $p = 1/(1 + e^{-z})$ (check: $z>0 \Rightarrow p>0.5$) |
| Odds ratio $2.08$ means "2.08 times as likely" | OR compares **odds**, **NOT** probabilities (Instagram prob ratio $= 1.41$) |
| $\beta_1 = 0.84$ in logistic means "+84% probability" | • Adds $+0.84$ to **log-odds**<br>• Multiplies odds by $e^{0.84} \approx 2.32$ |
| Non-significant intercept must be removed | **Keep the intercept** unless theory demands passing through origin |
| High $R^2$ proves all predictors are significant & reliable | $R^2$ ignores individual p-values, VIF, and heteroskedasticity |
| Negative $\text{Corr}(X_1, X_2) = -0.91$ rules out multicollinearity | • Only **magnitude** matters<br>• $\lvert r \rvert=0.91$ signals severe multicollinearity |
| In $Y = \beta_0 e^{\beta_1 X}$, $\beta_1$ is elasticity | • $\beta_1$ is **% change per unit $X$**<br>• Elasticity is in the **log-log** model |
| Logistic regression requires normal residuals and uses $R^2$ | • Residuals need **NOT** be normal<br>• Uses **MLE**, pseudo-$R^2$, or AUC/F1 |

---

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Multicollinearity / Funnel** | • VIF $> 10$ = multicollinearity<br>• Funnel residuals = heteroskedasticity (both threaten inference). |
| **Dummy count (with intercept)** | Main effects: $(a-1)+(b-1)$. Interactions: $(a-1)(b-1)$. Re-baselining never changes group means. |
| **Unit scaling in OR** | $\text{OR} = e^{\beta \cdot \Delta X}$, where $\Delta X$ is in the predictor's **own units** (e.g., Rs. 50,000 = 50 in thousands). |
| **Multiple changes in logit** | Sum effects on log-odds scale first, then exponentiate ($e^{\sum \Delta z}$). |
| **Log response effect** | Coefficient $b$ on $\ln Y$ means a **$e^b - 1$** proportional change (e.g., $0.40 \to +49\%$). |
| **Excel MLE setup** | • `LL = LN(IF(y=1, odds/(1+odds), 1/(1+odds)))`<br>• Solver maximizes `SUM(LL)` via GRG Nonlinear. |

---

## MODULE 3: Predictive Analysis

> **Exam tip:** Know the difference between **precision**, **recall (sensitivity)**, **F1**, and **quadratic score**, watch the step count $h$ and $T - 1$ in drift, and ignore extra past days in AR(1).

---

### Forecasting Basics & Cross-Validation

- **Forecasting:** Using historical data and statistical methods to predict future values proactively (demand, finance, sales, workforce, risk, fraud detection, marketing churn).
- **Train–test split:**
  - Fit model on **training data**
  - Evaluate **out-of-sample accuracy** on unseen **test data**
  - **Cross-sectional data:** Random split or **$k$-fold cross-validation** (split into $k$ folds; rotate 1 fold as test, $k-1$ as train; average the $k$ scores). Note: feature selection is a separate step, **NOT** an inherent advantage of $k$-fold CV.
  - **Time series data:** **Never shuffle randomly.** Keep the earliest block as train and the most recent block as test (e.g., bakery: Jan 2021–Aug 2022 train, Sep 2022 test).
- **Overfitting:** Great fit on training data, poor predictions on unseen test data (model memorized noise).

> **CLA:** Which is **NOT** an advantage of $k$-fold cross-validation?
> - **It helps in selecting the optimal number of features for a model** *(CV evaluates generalization; feature selection is separate)* ✓
>
> **CLA (Written):** Why is business forecasting important (2 examples), common challenges, and good practices?
> - **Guides inventory and budget planning**<br>**Challenges = volatility and shifting trends**<br>**Remedies = cross-validation and comparing/combining methods** ✓

---

### Predictive Accuracy for Continuous Data & House Price Case

With error $e_i = Y_i - \hat{Y}_i$ ($Y_i$ actual, $\hat{Y}_i$ predicted):

| Metric | Formula | Units & Diagnostic Role |
|--------|---------|------------------------|
| **MAE / MAD** | $\frac{1}{n}\sum \|Y_i - \hat{Y}_i\|$ | • Same as $Y$<br>• Treats all errors linearly (simple average miss) |
| **MSE** | $\frac{1}{n}\sum (Y_i - \hat{Y}_i)^2$ | • Units of $Y^2$<br>• Squares errors → **penalizes large misses heavily** |
| **RMSE** | $\sqrt{\text{MSE}}$ | • Same as $Y$<br>• Flags **volatile/large errors** |
| **MAPE** | $\frac{100}{n}\sum \left\|\frac{Y_i - \hat{Y}_i}{Y_i}\right\|$ | • Percentage<br>• Punishes misses more on **small** actual values |
| **$R^2$** | Explained variance share (0–1) | **Goodness of fit** on training data, **NOT** out-of-sample error |

- **Separating test (Same MAE, different RMSE):** If Model A and Model B share the same MAE but B has much higher RMSE, B has a few **very large / volatile errors** (outliers), **NOT** necessarily bias.
- **Bangalore house price test** (3,000 train / 1,340 test, target = total price in Rs. lakhs):
  - **RERA approval** is **NOT** significant for total price *(unlike $\ln(\text{ppsf})$ — always check which response variable the output uses!)*.
  - 3–4 extreme outliers near Rs. 9,000 lakhs inflate MAE $>100$ and MAPE $>130\%$
  - Log-transforming or carefully removing verified outliers fixes it

> **CLA:** How does MSE differ from MAE?
> - **MSE squares errors (penalizing larger errors more heavily)**<br>**MAE takes absolute differences** ✓
>
> **PYQ:** Which metric is MOST commonly used to measure prediction accuracy in regression?
> - **Mean Squared Error (MSE)** *($R^2$ measures goodness of fit; $t$ and $p$ are for hypothesis testing)* ✓
>
> **PYQ:** Two models both have MAE = 6. Model A has RMSE = 7; Model B has RMSE = 14. Implication?
> - **Model B has highly volatile errors** *(contains a few very large misses/outliers)* ✓
>
> **CLA (Written):** Which metric minimizes (a) large sales-forecast errors, (b) unbalanced fleet allocation; and does removing house-price outliers help CV?
> - **(a) RMSE, (b) MAE (plus MPE for bias)**<br>**Removing verified outliers lowers variance and improves CV, but keep valid extreme points for generalizability** ✓

**PYQ:** Calculate MAD and MSE from 6 periods: Actual = 19.4, 23.6, 24, 26.8, 29.2, 35.5; Forecast = 16.6, 19.1, 22, 24.8, 25.9, 28.6.

> *Why: Compute $e_i = \text{Actual} - \text{Forecast}$, then average $|e_i|$ for MAD and $e_i^2$ for MSE.*\
> Errors: $2.8, 4.5, 2.0, 2.0, 3.3, 6.9$ (sum $= 21.5$).\
> Squared errors: $7.84, 20.25, 4.00, 4.00, 10.89, 47.61$ (sum $= 94.59$).\
> $\text{MAD} = 21.5 / 6 = 3.583 \approx 3.58$; $\text{MSE} = 94.59 / 6 = 15.765$.\
> **Answer = MAD = 3.58; MSE = 15.765** ✓

---

### Predictive Accuracy for Categorical Data & EdTech Case

Logistic regression outputs $\hat{p}_i \in (0, 1)$, converted to class 1 if $\hat{p}_i \ge \text{threshold}$ (default 0.5). Evaluate with a **confusion matrix**: rows = Actual (1/0), cols = Predicted (1/0) → **TP, FN, FP, TN**.

| Metric | Formula | Best Used For (Exam Matching) |
|--------|---------|-------------------------------|
| **Accuracy** | $(TP + TN) / \text{Total}$ | Overall share correct *(**misleading** on imbalanced data!)* |
| **Precision** | $TP / (TP + FP)$ | Reliability of "Yes" alerts (marketing ROI — avoid wasted targeting) |
| **Recall (Sensitivity)** | $TP / (TP + FN)$ | Catching actual "Yes" cases (loan defaults / disease) |
| **F1 Score** | $\dfrac{2 \cdot \text{Prec} \cdot \text{Rec}}{\text{Prec} + \text{Rec}} = \dfrac{2TP}{2TP+FP+FN}$ | **Good predictions in both classes** (harmonic mean, 0–1; random $\approx 0.5$) |
| **ROC–AUC** | Area under TPR vs FPR curve | Performance across **all** thresholds (closer to 1 = better) |
| **Quadratic (Brier) Score** | $\frac{1}{n}\sum (Y_i - \hat{p}_i)^2$ | **Quality of predicted probabilities** (lower = better; $0.94$ beats $0.54$ for $y=1$: $0.0036$ vs $0.2116$) |

- **Class imbalance trap:** Superstore returns = $296 / 5,000 \approx \mathbf{6\%}$. Predicting "not returned" every time gives ~94% accuracy and **0% recall**.
- **EdTech case** (~9,240 rows: 9,000 train, ~243 test): Accuracy 69.3%, Precision 0.638, Recall 0.531, F1 0.580, Quadratic score 0.213. Improve via **feature engineering** (interactions, log transforms) and **10-fold CV**.

> **CLA:** What does a confusion matrix help analyze in a classification model?
> - **Performance via True Positives, True Negatives, False Positives, and False Negatives** ✓
>
> **PYQ:** Match objectives to metrics: (I) quality of probability predictions, (II) overall model performance, (III) good predictions in both classes.
> - **I = Quadratic score, II = Accuracy, III = F1 score** ✓
>
> **PYQ:** Superstore returns are 296 out of 5,000 orders ($\approx 6\%$). Why does the manager advise against standard logistic regression?
> - **Imbalanced class problem** *(~6% minority class causes naive models to predict the majority class)* ✓
>
> **CLA (Written):** (a) Which metric for bank loan default vs e-commerce campaign? (b) How to improve the EdTech logistic model?
> - **(a) Bank = Recall (catch defaulters)**<br>**e-commerce = Precision (high targeting ROI)**<br>**(b) Feature engineering (interactions, transforms) + 5- or 10-fold CV** ✓

**CLA:** Confusion matrix: TP = 50, FN = 10, FP = 5, TN = 35. Find **precision**.

> *Why: Precision $= TP / (TP + FP)$.*\
> $50 / (50 + 5) = 50 / 55 = 0.9091$\
> **Answer = 91%** ✓ *(Trap: Recall $= 50/60 = 83\%$)*

**Q:** Medical AI confusion matrix ($n = 200$): TP = 50, FN = 10, FP = 20, TN = 120. Find **F1-Score**.

> *Why: Harmonic mean of Precision and Recall (shortcut: $2TP/(2TP+FP+FN)$).*\
> $\text{Prec} = 50/70 = 0.714$; $\text{Rec} = 50/60 = 0.833$.\
> $\text{F1} = \frac{2(0.714)(0.833)}{0.714+0.833} = \frac{1.190}{1.547} = 0.769$ *(check: $100 / 130 = 0.769$)*\
> **Answer = 0.77** ✓

---

### Time Series Data: Trend, Seasonality & Seasonal Indices

- **Chronological order matters** (e.g., daily sales, stock prices, electricity demand). Shuffle $\{2.6, 2.1, \dots\}$ into increasing order and the right forecast jumps from mean 2.3 to ~3.1.
- **Separating test (Trend vs Seasonality):**
  - *Does it repeat at a fixed calendar interval (week, month, quarter)?*
  - Yes = **seasonality** (short-term, predictable; **yearly data has NO seasonality**)
  - No, long-term direction (up, down, flat, sinusoidal) = **trend**
- **Excel extraction:** Line chart → `Trendline > Moving Average` (period 7 for daily) or `Linear Trendline`.
- **Two seasonal index formulas** (check what the question gives!):
  - *Single actual value given:* $\text{SI} = \dfrac{\text{Actual}}{\text{That season's average}}$
  - *Multi-year table given:* $\text{SI} = \dfrac{\text{Season average}}{\text{Overall grand mean}}$
- **Normalization rule (multiplicative):** Indices over one full cycle ($m = 4$ quarters, $m = 12$ months) **must average 1** (sum $= m$):

  $$\text{Normalized Index} = \text{Unadjusted Index} \times \frac{m}{\text{Sum of unadjusted indices}}$$
- **External factors:** Real-world cases (Australian PBS budget miss of AUD 1B; car-fleet resale values) show forecasts need **exogenous regressors** and **expert judgment** when policy/shocks occur.

> **CLA:** Primary difference between trend and seasonality?
> - **Trend is long-term movement**<br>**Seasonality is recurring short-term fluctuations at fixed intervals** ✓
>
> **CLA (Written):** Business time-series examples, challenges, and how to detect trend/seasonality in Google Trends data.
> - **Examples = daily stocks, monthly electricity/sales**<br>**Challenges = seasonality and shocks**<br>**Detect via decomposition, moving averages, and ACF plots** ✓

**CLA:** Average Tuesday bakery sales = 90; actual sales on a Tuesday = 108. Find Tuesday's seasonal index.

> *Why: Single actual value vs season average → Actual ÷ Average.*\
> $108 / 90 = 1.20$\
> **Answer = 1.20** ✓

**Q:** Quarterly sales (3 yrs, USD 000s): Q1 (80, 90, 85), Q2 (110, 120, 115), Q3 (100, 105, 95), Q4 (130, 140, 135). Find Q4 seasonality index.

> *Why: Multi-year table given → Season average / Grand mean.*\
> Grand sum $= 255 + 345 + 300 + 405 = 1305 \Rightarrow \text{Grand mean} = 1305 / 12 = 108.75$.\
> Q4 average $= 405 / 3 = 135$.\
> $\text{SI}_{Q4} = 135 / 108.75 = 1.2414$\
> **Answer = 1.24** ✓

**PYQ:** Multiplicative quarterly seasonal indices (unadjusted): Q1 0.72, Q2 0.88, Q3 1.28, Q4 1.04. (a) What must be done first? (b) Normalized Q3 index?

> *Why: Indices must sum to $m = 4$ (average 1).*\
> (a) **Normalize so their average equals 1** ✓\
> (b) Sum $= 0.72 + 0.88 + 1.28 + 1.04 = 3.92$. Multiplier $= 4.0 / 3.92 = 1.0204$.\
> Normalized Q3 $= 1.28 \times 4.0 / 3.92 = 1.3061$\
> **Answer = 1.31** ✓

---

### Simple Forecasting Methods

Given $Y_1, Y_2, \dots, Y_T$, forecasting $h$ steps ahead ($F_{T+h}$):

| Method | Formula | Best When | Worked Check / Trap |
|--------|---------|-----------|---------------------|
| **Naive** | $F_{T+h} = Y_T$ | • No trend/seasonality<br>• **Baseline benchmark** | Carries last value flat forever |
| **Seasonal Naive** | $F_{T+h} = Y_{T+h-m}$ | Strong repeating cycle (bakery, electricity) | Assumes cycle doesn't grow/shrink |
| **Average (Mean)** | $\bar{Y} = \frac{1}{T}\sum Y_t$ | Stable around constant mean | Coffee $(4+3+2+5+3+1+1)/7 = 2.71$ |
| **Weighted Average** | $\frac{\sum w_t Y_t}{\sum w_t}$ | Recent points matter more | Coffee ($w = 1..7$, sum 28) $= 64/28 = 2.29$ |
| **Drift** | $Y_T + h\!\left(\frac{Y_T - Y_1}{T - 1}\right)$ | Consistent linear trend | Divide by **$T - 1$** steps, NOT $T$! (10→25 in 7 days: slope $15/6 = 2.5$) |

> **CLA:** Difference between naive and seasonal naive methods?
> - **Naive uses the most recent value**<br>**Seasonal naive uses the same period from the previous season** ✓
>
> **CLA (Written):** Compare simple methods on French bakery (Sep 2022) and Google Trends (Feb 2025).
> - **Bakery's weekly cycle favors seasonal naive**<br>**Google Trends with a trend favors drift/linear trend over mean**<br>**Select by lowest CV RMSE** ✓

**Q:** Daily customers: 120, 150, 130, 140, 160. Simple average forecast for Saturday?

> *Why: Mean of all 5 observations.*\
> $(120 + 150 + 130 + 140 + 160) / 5 = 700 / 5$\
> **Answer = 140** ✓

**Q:** Weekly sales: $t-3 = 200$ ($w=0.2$), $t-2 = 220$ ($w=0.3$), $t-1 = 250$ ($w=0.5$). Weighted average forecast?

> *Why: Weights already sum to 1.*\
> $0.5(250) + 0.3(220) + 0.2(200) = 125 + 66 + 40$\
> **Answer = 231** ✓

**PYQ:** Monthly demand (2024): Jul 210, Aug 215, Sep 209, Oct 225, Nov 230, Dec 227 ($T=6$). Forecast **February** using Drift (Mr. Gupta) and Mean (Mrs. Gupta).

> *Why: February is $h = 2$ steps past December; steps between Jul and Dec $= T - 1 = 5$.*\
> Mean: $(210+215+209+225+230+227)/6 = 1316/6 = 219.33 \approx 219.3$.\
> Drift: $\frac{227 - 210}{6 - 1} = \frac{17}{5} = 3.4 \Rightarrow F_{\text{Feb}} = 227 + 2(3.4) = 233.8$.\
> **Answer = Mr. Gupta: 233.8, Mrs. Gupta: 219.3** ✓ *(Trap: dividing by 6 or using $h=1$)*

---

### Simple Exponential Smoothing (SES)

A weighted average giving **exponentially declining weights** $\alpha(1-\alpha)^k$ to observations $k$ periods ago (0 $< \alpha <$ 1; initialize $F_2 = Y_1$):

$$F_{t+1} = \alpha Y_t + (1 - \alpha) F_t = F_t + \alpha(Y_t - F_t)$$

- **Direction of $\alpha$:** **Higher $\alpha$** = more weight on recent data → **reacts faster / LESS smooth** *(smoother = damping = **lower** $\alpha$)*.
- **Excel ToolPak trap:** Excel asks for **Damping Factor = $1 - \alpha$**, **NOT** $\alpha$.
- **Hidden $\alpha$ formula:** $\alpha = \dfrac{F_t - F_{t-1}}{Y_{t-1} - F_{t-1}}$.
- **3 reasons to use SES:** adaptability, simplicity, smoothness (filters noise/occasional outliers).
- **Ice cream check ($\alpha=0.5$, Mon–Sun: 100, 120, 115, 130, 123, 135, 125; $F_{\text{Tue}}=100$):** $F_{\text{Wed}}=110$, $F_{\text{Thu}}=112.5$, $F_{\text{Fri}}=121.25$, $F_{\text{Sat}}=122.125$, $F_{\text{Sun}}=128.5625$, $F_{\text{Mon}}=126.78$.

> **Q:** Best forecasting method for no trend, no seasonality, but occasional outliers?
> - **Exponential Smoothing method** *(smooths noise better than naive or weighted average)* ✓
>
> **PYQ:** E-commerce firm sees sudden sales jumps during festival promotions. To respond quickly, use:
> - **Exponential smoothing with a high $\alpha$** ✓
>
> **Q:** To run Excel Data Analysis Exponential Smoothing with $\alpha = 0.25$, enter Damping Factor = ______
> - **0.75** *($1 - \alpha = 1 - 0.25 = 0.75$)* ✓
>
> **CLA (Written):** How does exponential smoothing differ from moving averages on bakery/Google Trends data?
> - **Weights all history with exponentially decaying weights (adapts better to shifts than equal-weight moving averages)** ✓

**Q:** SES with $\alpha = 0.4$: yesterday's forecast $= 100$, actual $= 120$. Today's forecast?

> *Why: Apply $F_{t+1} = F_t + \alpha(Y_t - F_t)$.*\
> $100 + 0.4(120 - 100) = 100 + 8$\
> **Answer = 108** ✓

**CLA:** SES with $\alpha = 0.5$, initial forecast $F_1 = 100$. Data: Day 1=100, 2=120, 3=110, 4=130, 5=125, 6=140, 7=135. Forecast Day 8?

> *Why: Update sequentially with $F_{t+1} = 0.5 A_t + 0.5 F_t$.*\
> $F_2 = 100$, $F_3 = 110$, $F_4 = 110$, $F_5 = 120$, $F_6 = 122.5$, $F_7 = 131.25$.\
> $F_8 = 0.5(135) + 0.5(131.25) = 133.125$.\
> **Answer = 133.125** *(closest option: 132.5)* ✓

**PYQ:** Café footfall SES table gives $Y_{t-1}=1214$, $F_{t-1}=1001.4$, $F_t=1065.2$, $Y_t=3685$. Forecast tomorrow ($t+1$).

> *Why: Recover hidden $\alpha$ first, then apply SES to period $t$.*\
> $\alpha = \frac{1065.2 - 1001.4}{1214 - 1001.4} = \frac{63.8}{212.6} \approx 0.30$.\
> $F_{t+1} = 0.30(3685) + 0.70(1065.2) = 1105.5 + 745.64 = 1851.14$.\
> **Answer = 1850** *(closest option)* ✓

---

### Autocorrelation & Autoregressive AR($p$) Models

- **Autocorrelation (serial / lagged correlation):** Correlation of a series with its own lagged copy (`CORREL(Y2:Yn, Y1:Yn-1)` for lag 1). Typically decays with lag $k$.
  - **Positive** (common: retail, temp): high follows high. **Negative** (rare: alternating ad budget): high follows low.
- **AR($p$) model:** Regresses current value on its own $p$ immediate past values:

  $$\text{AR(1): } Y_{t+1} = \beta_0 + \beta_1 Y_t + \varepsilon$$
  - *Bakery AR(1):*
    - $Y_{t+1} = 242.942 + 0.739 Y_t$ (Adj $R^2 \approx 54\%$)
    - 30 Sep sales $795.95 \rightarrow$ 1 Oct $= 831.15$
  - **AR(1) trap:**
    - Use **only** today's value ($Y_t$)
    - Earlier days listed in a prompt are distractors!

> **CLA:** AR(1) model for Asian Paints stock return gives $R^2 = 0.0006$. Which interpretation is **WRONG**?
> - **"An AR(1) model is offering good fit to the data"** *($R^2 = 0.06\%$ explains almost no variation)* ✓
>
> **PYQ:** If an AR model fits historical data very well but forecasts poorly, this MOST likely indicates:
> - **Overfitting** ✓
>
> **Q:** Marketing strictly alternates heavy ad spend (odd months) and minimal spend (even months). Lag-1 autocorrelation?
> - **Strong negative autocorrelation** *(high values followed by low values)* ✓
>
> **CLA (Written):** When do naive / weighted average / SES / AR models work best, and how to forecast monthly fuel consumption?
> - **AR regresses on lagged values**<br>**SES uses decaying weights**<br>**Fuel suits SES or AR (plus exogenous variables for price volatility)** ✓

**PYQ:** Superstore AR(1) for daily sales: intercept $= 1664.23$, $\beta_1 = 0.105$. Last 7 days: 6233.05, 2698.93, 814.59, 177.64, 1657.35, 2915.53, and **713.79 (today)**. Predict tomorrow.

> *Why: AR(1) uses only $Y_t = 713.79$; the prior 6 days are distractors.*\
> $\hat{Y}_{t+1} = 1664.23 + 0.105(713.79) = 1664.23 + 74.95 = 1739.18$\
> **Answer = Rs. 1739** ✓

---

### Case Study: Indian Gold Prices (1964–2023)

60 yearly observations: **55 years train (1964–2018)**, **5 years test (2019–2023)**. Strong decaying autocorrelations: lag 1 = **0.989**, lag 2 = **0.964**, lag 3 = **0.935**, lag 4 = **0.908**.

| Candidate Model | Test RMSE (Rs.) | Verdict / Reason |
|-----------------|-----------------|------------------|
| **AR(1)** ($Y_{t+1} = 263.282 + 1.047 Y_t$) | **6,568** | **Winner** (2019 pred $\approx 33,176$ vs actual $35,000$) |
| **Weighted Average** (last 5 yrs, $w=1..5$) | 12,869 | • 2nd best<br>• Captures recent momentum |
| **Naive** (2018 = 31,438) | 20,536 | Benchmark to beat |
| **Average** (55-yr mean = 7,223) | 43,567 | Fails on strong upward trend |
| **Linear Regression (lagged inflation)** | ~43k+ (2019 pred 7,775) | Inflation flat & insignificant |
| **Seasonal Naive / Drift** | Dropped | • Yearly = no seasonality<br>• Growth not one straight line |

**Decision:** Use **AR(1)** (lowest RMSE; can refine with AR(2)/AR(3) or linear/exponential time trend).

---

## Quick Reference: Which Method Do I Use?

| Data / Task | Method / Metric | Key Formula |
|-------------|-----------------|-------------|
| Continuous, cross-sectional accuracy | **MAE, MSE, RMSE, MAPE** | $\text{RMSE} = \sqrt{\frac{1}{n}\sum(Y-\hat{Y})^2}$ |
| Binary accuracy, imbalanced / both classes | **Precision, Recall, F1, AUC** | $\text{F1} = \frac{2TP}{2TP+FP+FN}$ |
| Binary probability calibration | **Quadratic (Brier) Score** | $\frac{1}{n}\sum(Y_i - \hat{p}_i)^2$ |
| Stationary series, no trend/seasonality | **Naive / Average** | $Y_T$ or $\bar{Y}$ |
| Clear repeating cycle | **Seasonal Naive** | $Y_{T+h-m}$ |
| Clear linear trend | **Drift** | $Y_T + h(Y_T - Y_1)/(T - 1)$ |
| Noisy data or sudden shifts | **Exponential Smoothing** | $F_{t+1} = \alpha Y_t + (1-\alpha)F_t$ |
| High lag autocorrelation | **AR($p$)** | $Y_{t+1} = \beta_0 + \beta_1 Y_t$ |

### Sounds Right, but Wrong

| Wrong Claim (Exam Distractor) | Correct Rule |
|-------------------------------|--------------|
| $R^2$ and p-values measure regression prediction accuracy | Use **MSE / RMSE / MAE / MAPE** on unseen test data |
| Higher $\alpha$ makes exponential smoothing smoother | • Higher $\alpha$ reacts **faster** (less smooth)<br>• High **damping ($1-\alpha$)** is smoother |
| Enter $\alpha$ into Excel's Damping Factor box | Enter **$1 - \alpha$** (e.g., $\alpha = 0.25 \rightarrow$ damping **0.75**) |
| Same MAE = 6 means equal error behaviour | Much higher **RMSE** means a few **very large / volatile errors** |
| 94% accuracy on 6% returns means a great classifier | Predicting "no return" always hits 94% accuracy with **0% recall** |
| Unadjusted quarterly indices summing to 3.92 are usable | Normalize by multiplying each by **$4 / \text{sum}$** (average must equal **1**) |
| Drift divides $(Y_T - Y_1)$ by $T$ observations | Divide by **$T - 1$ steps** between first and last point |
| High historical fit + poor forecast = underfitting | That is **overfitting** (memorizing noise) |

---

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Time-series CV** | Always train on earlier block, test on most recent block — never random split. |
| **Hidden $\alpha$ in SES** | $\alpha = (F_t - F_{t-1}) / (Y_{t-1} - F_{t-1})$. |
| **AR(1) inputs** | • Plug in **only** today's observation $Y_t$<br>• Ignore older days listed in prompt. |
| **Seasonal index choice** | • Single value = actual / season avg<br>• Multi-year table = season avg / grand mean. |
| **Metric matching** | • Overall = Accuracy<br>• Both classes = F1<br>• Probability quality = Quadratic score. |

---

## MODULE 4: Statistical Methods in Quality Management

> **Exam tip:** Distinguish **one-tailed vs two-tailed** tests, subtract research costs **once** at the end of EMV, read **minimax** as minimizing the maximum **regret**, and know $C_p$, $C_{pk}$, and acceptance sampling.

---

### Quality Management & Hypothesis Testing

- **Quality management:** Systematic approach to ensure products, services, or processes meet or exceed customer expectations (principles: customer focus, process optimization, continuous improvement, evidence-based decisions; frameworks: TQM, Six Sigma, ISO).
- **One-tailed vs Two-tailed:**
  - *Exact target* ("target 5 mm", "exactly 1 kg") → **two-tailed** ($H_1: \mu \ne \mu_0$).
  - *Minimum/maximum or direction* ("min 100 MPa", "has increased") → **one-tailed** ($H_1: \mu < \mu_0$ or $\mu > \mu_0$).
- **Test statistic:** Known $\sigma$ → $z = \dfrac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$. Unknown $\sigma$ → $t = \dfrac{\bar{x}-\mu_0}{s/\sqrt{n}}$ ($df = n - 1$).
- **Worked checks:**
  - *Steel rods* (target 5 mm, $n=30, \bar{x}=4.98, s=0.05$): $t = -2.2$, two-tailed $p = 3.6\% < 5\% \rightarrow$ **reject $H_0$, recalibrate**
  - *Brake pads* (min 100 MPa, $n=15, \bar{x}=99.3, s=1.6$): $t = -1.7$, one-tailed $p = 5.6\% > 5\% \rightarrow$ **do NOT reject $H_0$**

| Error Type | Statistical Meaning | Quality / Lot Meaning | Consequence & Control |
|------------|---------------------|----------------------|-----------------------|
| **Type I ($\alpha$)** | Reject true $H_0$ (**false positive**) | Reject a **good lot** (**producer's risk**) | • Extra rework, scrap, wasted cost<br>• Lower $\alpha$ (e.g., 1%) |
| **Type II ($\beta$)** | Fail to reject false $H_0$ (**false negative**) | Accept a **bad lot** (**consumer's risk**) | • Recalls, safety hazard (pharma/aviation)<br>• Increase $n$ |

> **CLA:** Which best describes the role of statistics in quality management?
> - **Helps quantify process variations and identify root causes of defects** ✓
>
> **CLA:** Primary goal of quality management?
> - **Ensuring products, services, or processes meet or exceed customer expectations** ✓
>
> **CLA:** What error occurs when true $H_0$ is incorrectly rejected?
> - **Type I error (False positive)** ✓
>
> **CLA:** Test used to evaluate supplier brake pads' compressive strength (min 100 MPa)?
> - **One-tailed t-test** ✓
>
> **CLA (Written):**<br>• TQM vs Six Sigma<br>• Why use low $\alpha$ in medicine/aviation<br>• 3 cases where Type I is preferred over Type II.
> - **TQM = broad culture of continuous improvement**<br>**Six Sigma = reduces variation to 3.4 DPMO**<br>**Low $\alpha$ limits false positives (e.g., fire alarms prefer Type I false alarm over Type II missed fire)** ✓

**CLA:** Sample of 25 sugar bags: $\bar{x} = 0.97$ kg, $s = 0.05$ kg. Test if $\mu = 1$ kg; find $t$-score.

> *Why: Unknown $\sigma$, so use one-sample $t$-test ($df = 24$).*\
> $t = \frac{0.97 - 1.0}{0.05 / \sqrt{25}} = \frac{-0.03}{0.01} = -3.00$\
> **Answer = $-3.00$** ✓

**CLA (Written):** Airline checks bags (limit 20 kg): $n = 40, \bar{x} = 21.2, s = 2.5$. Test at $\alpha = 0.01$ ($H_1: \mu > 20$). Meaning of Type II error?

> *Why: One-tailed right test with unknown $\sigma$.*\
> $t = \frac{21.2 - 20}{2.5 / \sqrt{40}} = \frac{1.2}{0.3953} = 3.04$.\
> 📋 **Table A.2 ($df = 40$, one-tailed 1%):** $2.423$. Since $3.04 > 2.423$, **reject $H_0$** (airline should worry).\
> **Type II error = failing to catch cheating; reduce by increasing $n$** ✓

**PYQ:** Espresso target caffeine $= 95$ mg, known $\sigma = 5$ mg, $n = 100, \bar{x} = 96.5$ mg. Testing if caffeine **increased** — find p-value.

> *Why: Known $\sigma$ and "increased" → right-tailed $z$-test.*\
> $SE = \frac{5}{\sqrt{100}} = 0.5$; $Z = \frac{96.5 - 95}{0.5} = 3.0$.\
> 📋 **Table A.1 ($z = 3.00$):** $A(3.00) = 0.9987$.\
> $p = 1 - 0.9987 = 0.0013 = 0.13\%$\
> **Answer = Approximately 0.15%** *(exact 0.135%)* ✓

---

### Regression Analysis in Quality Control

- **Linear regression (continuous output):** Models input–output settings to find optimal operating points and cut variation.
  - *Packaging example:*
    - $+10$ bags/min lowers weight by $0.02$ kg
    - $+5$ psi hopper pressure raises it by $0.01$ kg → set 40 bags/min, 15 psi to hold 1 kg
  - *Assembly defects:*
    - $+5$ hrs training cuts defects by $4\%$
    - $+5$ days since maintenance raises defects by $6\%$ → maintain every 10 days + $\ge 15$ hrs training to keep defects $<10\%$
- **Logistic regression (binary output):** Models pass/fail or defect probability from machine settings (flag item if $P(\text{defect}) > \text{threshold}$).

> **CLA (Written):** How do linear and logistic regression help in quality control?
> - **Linear links machine settings (e.g., temperature) to continuous output**<br>**Logistic predicts defect probability (pass/fail) for automated screening** ✓

---

### Decision Theory & Decision-Making Under Uncertainty

- **4 elements:** **acts/actions** (controllable), **states of nature** (uncontrollable), **payoffs** (outcomes), **decision rule**.
- **3 environments:** **Certainty** (outcome known), **Uncertainty** (states known, **no probabilities**), **Risk** (states **have probabilities** → use EMV).
- **Regret (opportunity loss) matrix:** $\text{Regret}_{ij} = \text{Column Max}_j - \text{Payoff}_{ij}$.

| Criterion | Optimism Level | Step-by-Step Rule | Bottling Exercise Verdict |
|-----------|----------------|-------------------|---------------------------|
| **Maximax** | Pure optimism | Highest **row max** | **Construct** (70,000) |
| **Maximin** | Pure pessimism | Highest **row min** (best worst-case) | **Subcontract** ($-10,000$) |
| **Minimax Regret** | Balanced (avoid remorse) | Build regret matrix → lowest **max row regret** | **Expand** (max regret 35,000) |
| **Hurwicz ($\alpha$)** | Weighted realism | Max of $\alpha(\text{Max}) + (1-\alpha)(\text{Min})$ | • $\alpha=0.1, 0.5$: **Subcontract**<br>• $\alpha=0.9$: **Construct** |

- **Biscuit example (minimax regret):**
  - Payoffs (Rs. 000s) — Marie Gold (15, 25, 45), Good Day (20, 55, 65), Oreo (25, 40, 70)
  - Column maxima = 25, 55, 70 → max regrets are **Marie Gold 30, Good Day 5, Oreo 15** → **Good Day wins** *(compare max **regrets**, not row maxima 45, 65, 70)*
  - Hurwicz $\alpha=0.5$: Oreo **47.5** wins

> **CLA:** What does an opportunity loss (regret) matrix represent?
> - **Difference between the best possible payoff and the chosen payoff for a given state of nature** ✓
>
> **Q:** The Hurwicz method combines:
> - **Optimism ($\alpha$) and pessimism ($1 - \alpha$) weights** ✓
>
> **Q:** The Maximin criterion is used by a decision-maker who:
> - **Focuses on minimizing the maximum possible loss (selects best worst-case payoff)** ✓
>
> **CLA (Written):**<br>• Four elements of decision-making<br>• Certainty vs uncertainty vs risk<br>• Hurwicz ($\alpha=0.6$) for New Store (300, 100), Expansion (250, 120), Online (400, 50).
> - **Scores: New Store $0.6(300)+0.4(100)=220$**<br>**Expansion $0.6(250)+0.4(120)=198$**<br>**Online $0.6(400)+0.4(50)=260 \rightarrow$ choose Online Platform** ✓

**CLA:** Payoff matrix: A (200, 50), B (150, 100), C (300, $-100$). Find Maximin and Minimax Regret choices.

> *Why: Maximin uses raw row mins; Minimax Regret uses regret matrix (col max = 300, 100).*\
> Row mins: A = 50, B = **100**, C = $-100$ → Maximin = **B**.\
> Regrets:<br>• A (100, 50) max = **100**<br>• B (150, 0) max = 150<br>• C (0, 200) max = 200 → Minimax Regret = **A**.\
> **Answer = Maximin: Option B; Minimax: Option A** ✓

**Q:** Farmer crop profits (USD 000s): Corn (20, 60, 40), Soyabean (30, 50, 30), Wheat (40, 40, 20). Find (a) Maximax, (b) Hurwicz ($\alpha = 0.7$).

> *Why: Maximax picks highest row max; Hurwicz weights row max by 0.7 and row min by 0.3.*\
> (a) Row max: Corn **60**, Soy 50, Wheat 40 → **Corn (A)** ✓\
> (b) Corn:<br>• $0.7(60)+0.3(20)=48$<br>• Soy: $0.7(50)+0.3(30)=44$<br>• Wheat: $0.7(40)+0.3(20)=34$ → **Corn (A)** ✓

**PYQ:** Capacity payoffs (USD millions): Lease ($-0.5, 2, 4$), Purchase ($-3, 0.5, 6$), Add Third Shift ($0.5, 0.75, 1$), Do Nothing ($0, 0, 0$). Maximin choice?

> *Why: Compare row minimums and pick the largest.*\
> Row mins: Lease $-0.5$, Purchase $-3$, Add Third Shift **$0.5$**, Do Nothing $0$.\
> **Answer = Add Third Shift** ✓

**PYQ:** Ray Crofford EMV (USD 10,000s):<br>• Bull (0.5), Neutral (0.3), Bear (0.2)<br>• T-Bills (3, 3, 3)<br>• Stocks (21, 3, $-11$)<br>• Bonds (15, 4, $-3$)<br>• Mixture (13, 6, $-10$).<br>Best choice?

> *Why: $\text{EMV} = \sum P_j \cdot \text{Payoff}_{ij}$.*\
> • T-Bills $= 3.0$<br>• Stocks $= 0.5(21)+0.3(3)+0.2(-11) = \mathbf{9.2}$<br>• Bonds $= 0.5(15)+0.3(4)+0.2(-3) = 8.1$<br>• Mixture $= 0.5(13)+0.3(6)+0.2(-10) = 6.3$.\
> **Answer = Stocks (9.2)** ✓

---

### Decision Trees, EMV & Quality Control Thresholds

- **Decision tree:** Maps sequential decisions (**nodes** = decisions, chance events, outcomes; **branches** = options/probabilities). Compute **Expected Monetary Value (EMV)** from right to left and pick the highest EMV (or lowest expected cost).
- **Research-first rule:** Subtract research cost **once, at the end** of that branch.
- **Quality control decision tree (batch 1,000, sample 50):**
  - Historical defect rate sets thresholds (e.g., $<2\%$ or 0–1 defects → Approve; $2\%\text{–}5\%$ or 2–4 defects → Further testing; $\ge 5\%$ or $\ge 5$ defects → Reject)
  - Optimize thresholds via **percentiles** and **cost–benefit simulation** (scrap vs inspection vs return/warranty cost)

> **Q:** A Decision Tree splits data based on:
> - **Criteria that maximize information gain or purity** ✓
>
> **CLA (Written):** Supplier A (80% Rs. 400k, 20% loss Rs. 100k) vs Supplier B (90% Rs. 350k, 10% loss Rs. 50k). Better EMV?
> - **A = $0.8(400)-0.2(100)=\text{Rs. }300\text{k}$**<br>**B = $0.9(350)-0.1(50)=\text{Rs. }310\text{k} \rightarrow$ choose Supplier B** ✓
>
> **CLA (Written):** Solar panel QC (sample 50 of 500): $<2\%$ Approve (cost 0, $p=0.60$), $2\text{–}6\%$ Further test (Rs. 150k, $p=0.30$), $\ge 6\%$ Reject (Rs. 600k, $p=0.10$). Expected cost?
> - **EMV (cost) = $0.60(0) + 0.30(150,000) + 0.10(600,000) =$ Rs. 105,000** ✓

**CLA:** Smartwatch market research costs Rs. 200k. Research favours launch (70%): then 60% success (Rs. 1,000k profit), 40% failure (Rs. 500k loss). Opposes (30%): profit 0. Find EMV of conducting research.

> *Why: Fold back launch node, weight by 0.7/0.3, subtract research cost once.*\
> $\text{EMV(launch)} = 0.6(1000k) + 0.4(-500k) = 400k$.\
> $\text{Net EMV(research)} = 0.7(400k) + 0.3(0) - 200k = 280k - 200k = 80k$.\
> **Answer = Rs. 80,000** *(so launching immediately at Rs. 400k beats researching first)* ✓

**Q:** Startup choice: New Product (cost 200k; 60% 500k, 40% 100k) vs Upgrade (cost 80k; 70% 300k, 30% 0). Higher EMV?

> *Why: Net EMV = expected profit minus cost.*\
> New $= [0.6(500)+0.4(100)] - 200 = 340 - 200 = 140\text{k}$.\
> Upgrade $= [0.7(300)+0.3(0)] - 80 = 210 - 80 = 130\text{k}$.\
> **Answer = Develop New Product (140k vs 130k)** ✓

**PYQ:** Launch **2 of 3** products (Rs. lakhs) — Low (0.3), Med (0.4), High (0.3): Bottle (8, 14, 22; cost 15), Espresso (5, 18, 30; cost 20), Purifier (10, 12, 15; cost 10). Best pair and combined expected net profit?

> *Why: Compute $E(\text{Profit}) - \text{Cost}$ for each, then sum the top two.*\
> Bottle: $[0.3(8)+0.4(14)+0.3(22)] - 15 = 14.6 - 15 = -0.4$.\
> Espresso: $[0.3(5)+0.4(18)+0.3(30)] - 20 = 17.7 - 20 = -2.3$.\
> Purifier: $[0.3(10)+0.4(12)+0.3(15)] - 10 = 12.3 - 10 = +2.3$.\
> Top 2 = Purifier + Bottle $= 2.3 + (-0.4) = 1.9$.\
> **Answer = Smart Water Bottle & Mini Air Purifier, Rs. 1.9 lakhs** ✓

---

### Statistical Process Control (SPC) & Six Sigma

- **Core distinction:** **Common cause variation** = natural, minor, inherent noise in a stable process. **Special cause variation** = sudden, identifiable disruptions (machine wear, human error, material fault).
- **Control (Shewhart) chart parts:** **Center Line (CL)** (process average), **Upper/Lower Control Limits (UCL / LCL)**, and plotted **time-ordered data points**.
- **Data-driven limits beat opinion:**
  - *Email response time (15 days, mean 16.5, SD 3.1):* subjective limits 10–22 flag day 15 (25 min) out
  - $\pm 3\text{SD}$ (**7.2–25.8**) keeps all days inside (though the upward drift still warrants watching)
- **Empirical rule & Six Sigma:** Normal data puts **68%** in $\pm 1\sigma$, **95%** in $\pm 2\sigma$, **99.7%** in $\pm 3\sigma$, and **99.99966%** in **$\pm 6\sigma$** (**3.4 defects per million opportunities / DPMO** — **NOT** "zero defects").

> **CLA:** How does SPC help in quality management?
> - **It helps differentiate between common cause and special cause variations** *(never eliminates all variation)* ✓
>
> **PYQ:** Which best explains how "Six Sigma" relates to the normal distribution?
> - **Nearly all values (99.99966%) fall within $\pm 6\sigma$** *(3.4 defects per million; reject "zero defects" or "guarantees")* ✓
>
> **CLA (Written):** Delivery times: mean $= 42$ min, $\sigma = 4$ min. Construct $\pm 3\sigma$ control limits.
> - **UCL $= 42 + 12 = 54$ min**<br>**LCL $= 42 - 12 = 30$ min** ✓

---

### Control Charts ($\bar{X}$, R, P, NP)

| Chart | Data Type | Monitors | Limits / Key Rule | Example |
|-------|-----------|----------|-------------------|----------------|
| **$\bar{X}$ chart** | Continuous | **Process mean** | $\bar{\bar{X}} \pm 3\frac{\sigma}{\sqrt{n}}$ *(smaller $n \to$ wider limits, lower sensitivity)* | Tablets ($n=5, \bar{\bar{X}}=500.2, s=0.39$): **499.7–500.7** |
| **R chart** | Continuous | **Process spread** (range) | Shows rising variation even if mean is steady | Tablets ($\bar{R}=0.91$): **0–1.92** |
| **P chart** | Categorical (pass/fail) | **Proportion** defective | $\bar{p} \pm 3\sqrt{\frac{\bar{p}(1-\bar{p})}{n}}$ (**variable limits** if $n$ changes) | Call center daily complaints |
| **NP chart** | Categorical (pass/fail) | **Count** of defectives | Used only when **sample size $n$ is constant** | Bakery (500 loaves/day) |

- **P-chart trap:** A point **below LCL** can mean an unusually good day **OR underreporting** — always investigate!
- **Control limits $\ne$ customer specification limits:** An in-control process can still miss customer specs.

> **PYQ:** Which statement about control charts is most accurate?
> - **The control limits on an $\bar{X}$ chart depend on the process standard deviation and sample size** *($\bar{\bar{X}} \pm 3\sigma/\sqrt{n}$)* ✓
>
> **PYQ:** Reducing the sample size per subgroup on a control chart will:
> - **Increase the width of control limits, reducing sensitivity** *(smaller $n \to$ larger $\sigma/\sqrt{n}$)* ✓
>
> **PYQ:** If process variation increases while the mean stays unchanged, which chart detects it best?
> - **R chart** ✓
>
> **Q:** When is an NP chart used instead of a P chart?
> - **When the sample size is the same in every batch** ✓
>
> **CLA (Written):** Contrast $\bar{X}$-R charts vs P chart.
> - **$\bar{X}$-R monitors mean and range of continuous data**<br>**P monitors proportion defective in attribute (pass/fail) data** ✓

**CLA:** Tablet weights: overall mean $= 500.2$ mg, SD $= 0.39$ mg (no $n$ specified). Find 3-sigma UCL.

> *Why: No subgroup size $n$ is given, so use $\text{mean} + 3s$. (If $n=5$ for sample means, divide $s$ by $\sqrt{5} \to 500.7$.)*\
> $\text{UCL} = 500.2 + 3(0.39) = 500.2 + 1.17 = 501.37$\
> **Answer = 501.4 mg** ✓

**PYQ:** Factory inspects $n = 400$ units/day; average fraction defective $\bar{p} = 0.04$. Find P-chart UCL.

> *Why: $\text{UCL} = \bar{p} + 3\sqrt{\bar{p}(1-\bar{p})/n}$.*\
> $\text{UCL} = 0.04 + 3\sqrt{\frac{0.04 \times 0.96}{400}} = 0.04 + 3\sqrt{0.000096} = 0.04 + 3(0.009798) = 0.0694$\
> **Answer = 0.07** ✓

---

### Process Capability ($C_p$, $C_{pk}$) & Acceptance Sampling

- **Process capability indices** *(measure whether a process fits inside spec limits LSL–USL; approve typically when $C_{pk} \ge 1.33$)*:

  $$C_p = \frac{\text{USL} - \text{LSL}}{6s}, \qquad C_{pk} = \min\!\left(\frac{\text{USL} - \bar{x}}{3s},\; \frac{\bar{x} - \text{LSL}}{3s}\right)$$
  - **$C_p$** ignores centering
  - **$C_{pk}$** uses the **nearer** spec limit
- **Acceptance sampling:**
  - Inspect $n$ units
  - Accept lot if defectives $\le c$ (acceptance number), **reject** if $> c$
- **OC curve (Operating Characteristic):** Plots $P(\text{accept})$ vs true defect rate.
  - **AQL** (Acceptable Quality Level = "good" lot): **Producer's risk ($\alpha$)** $= P(\text{reject good lot}) = 1 - P(\text{accept at AQL})$.
  - **LTPD** (Lot Tolerance Percent Defective = "bad" lot): **Consumer's risk ($\beta$)** $= P(\text{accept bad lot})$.

> **PYQ:** Single-sampling plan: $n = 50$, acceptance number $c = 2$. Lot shows **3 defectives**. Action?
> - **Reject the lot** *($3 > 2$)* ✓
>
> **PYQ:** Producer's risk refers to the probability of:
> - **Rejecting a good lot** *(Type I error $\alpha$)* ✓
>
> **PYQ:** An OC curve shows $P(\text{accept}) = 0.90$ at AQL. This implies:
> - **10% of good lots are rejected** *($1 - 0.90 = 0.10$)* ✓
>
> **PYQ:** Plan has AQL = 1%, LTPD = 6%, producer's risk $\alpha = 5\%$, consumer's risk $\beta = 10\%$. Correct statement?
> - **5% of good lots are rejected** *(and 10% of bad lots are accepted)* ✓

**PYQ:** Filling specs: LSL = 490 ml, USL = 510 ml. Sample ($n=50$): $\bar{x} = 498.2$ ml, $s = 3.6$ ml. Find $C_p$, $C_{pk}$, and decision (need $C_{pk} \ge 1.33$).

> *Why: Compute potential spread ($C_p$) and centered capability using the nearer limit ($C_{pk}$).*\
> $C_p = \frac{510 - 490}{6(3.6)} = \frac{20}{21.6} = 0.926 \approx 0.93$.\
> $C_{pk} = \min\!\left(\frac{510 - 498.2}{10.8},\; \frac{498.2 - 490}{10.8}\right) = \min(1.093,\; 0.759) \approx 0.76$.\
> Since $0.76 < 1.33$, do not approve.\
> **Answer = $C_p \approx 0.93$, $C_{pk} \approx 0.76$; do NOT approve the process** ✓

---

### Design of Experiments (DOE)

- **DOE:** Systematically tests **multiple factors simultaneously** (with **levels** measured on a **response**), capturing **interaction effects** that one-factor-at-a-time (OFAT) testing misses while cutting trials/cost.
- **Full factorial count:** **Multiply** the levels of all factors (e.g., tablet dissolution: 3 compression forces × 2 drying times × 2 ingredients = **12 combinations**). Marketing email example: subject line (2) × discount (2) × layout (2) = 8 combinations.

> **CLA:** Retail tests 3 ad designs and 2 calls-to-action. Key advantage of DOE?
> - **Finds the best ad and call-to-action combination (captures interactions)** ✓
>
> **Q:** Tablet DOE: compression force (3 levels), drying time (2 levels), ingredient proportion (2 levels). Full factorial combinations?
> - **12** *($3 \times 2 \times 2 = 12$; trap: adding gives 7)* ✓
>
> **CLA (Written):** Benefits of DOE, factors/levels/response, and car paint durability (paint type, drying time, humidity).
> - **Simultaneously tests factor combinations and interactions with fewer trials than OFAT to find optimal durability settings** ✓

---

## Quick Reference: Which Quality Tool Do I Use?

| Business Situation | Tool / Chart | Key Formula |
|-------------------|--------------|-------------|
| Test mean vs target (known $\sigma$ / unknown $\sigma$) | **$z$-test / $t$-test** | $\frac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}$ or $\frac{\bar{x}-\mu_0}{s/\sqrt{n}}$ |
| No probabilities on states of nature | **Maximax / Maximin / Minimax Regret / Hurwicz** | Regret $= \text{Col Max} - \text{Payoff}$ |
| Probabilities given on states | **EMV / Decision Tree** | $\sum P_j \cdot \text{Payoff}_j$ (subtract cost once) |
| Continuous metric mean / spread | **$\bar{X}$ chart / R chart** | $\bar{\bar{X}} \pm 3\sigma/\sqrt{n}$ |
| Pass/fail proportion ($n$ varies) | **P chart** | $\bar{p} \pm 3\sqrt{\bar{p}(1-\bar{p})/n}$ |
| Pass/fail count ($n$ fixed) | **NP chart** | Plot count of defectives |
| Fits inside customer specs LSL–USL? | **$C_p$, $C_{pk}$** | $C_{pk} \ge 1.33$ to approve |
| Accept/reject supplier lot | **Acceptance sampling / OC** | Reject if defectives $> c$ |
| Optimize multiple inputs + interactions | **DOE (full factorial)** | Multiply levels across factors |

### Sounds Right, but Wrong

| Wrong Claim (Exam Distractor) | Correct Rule |
|-------------------------------|--------------|
| Minimax takes the minimum of the **maximum payoffs** | Minimize the maximum **REGRET** ($\text{Col Max} - \text{Payoff}$) |
| Six Sigma guarantees **zero defects** | Allows **3.4 defects per million** (99.99966% inside $\pm 6\sigma$) |
| In-control chart guarantees customer specs are met | • **Control limits $\ne$ spec limits**<br>• Check $C_p, C_{pk}$ |
| Smaller subgroup $n$ makes control chart more sensitive | Smaller $n$ **widens** limits ($\sigma/\sqrt{n}$), **reducing** sensitivity |
| Producer's risk ($\alpha$) = accepting a bad lot | • Producer's risk = **rejecting a good lot**<br>• Consumer's ($\beta$) = accepting bad |
| $P(\text{accept}) = 0.90$ at AQL means 90% bad lots accepted | Means **10% of good lots rejected** ($1 - 0.90$) |
| Full factorial of 3, 2, 2 levels needs $3+2+2 = 7$ runs | **Multiply**: $3 \times 2 \times 2 = \mathbf{12}$ runs |
| Subtract market research cost inside every chance outcome | Subtract research cost **once, at the end** of the research branch |

---

## Key Decision Rules Summary

| Rule | Detail |
|------|--------|
| **Tail choice** | • Exact target ("= 5 mm") = two-tailed<br>• "Minimum / increased" = one-tailed. |
| **$\bar{X}$ limits vs single $X$** | • Subgroup means divide $\sigma$ by $\sqrt{n}$<br>• Single values (no $n$ given) use $\mu \pm 3\sigma$. |
| **Nearer spec in $C_{pk}$** | • Always take $\min$ of upper and lower $(3s)$ ratios<br>• Approve at $C_{pk} \ge 1.33$. |
| **AQL / LTPD risks** | • AQL $\to$ producer's risk $\alpha$ (reject good)<br>• LTPD $\to$ consumer's risk $\beta$ (accept bad). |
| **P vs NP chart** | • Variable batch size = **P chart**<br>• Constant batch size = **NP chart**. |
