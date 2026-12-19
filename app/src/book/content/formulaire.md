# 1 | Statistique descriptive
Fréquences et cumulés :: $f_i = \dfrac{n_i}n, \quad F_i^+ + F_{i+1}^- = 1$
Moyenne (classes de centres $c_i$) :: $\bar x = \dfrac1n\sum n_ic_i$
Variance (classes) :: $V = \dfrac1n\sum n_ic_i^2 - \bar x^2$
Écart-type et coefficient de variation :: $\sigma = \sqrt V, \quad CV = \dfrac\sigma{\bar x}$
Médiane, quartiles (interpolation) :: $Q_p = x_i + a_i\,\dfrac{p - F(x_i)}{F(x_{i+1}) - F(x_i)}$
Mode (classes) :: $M_o = x_i + a_i\,\dfrac{n_i - n_{i-1}}{(n_i - n_{i-1}) + (n_i - n_{i+1})}$
Histogramme à amplitudes inégales :: $n_i^c = n_i\,\dfrac{a_0}{a_i}$
# 2 | Espérance et variance
Espérance :: $E(X) = \sum x_ip_i \quad\text{ou}\quad E(X) = \displaystyle\int xf(x)\,dx$
Formule de Koenig :: $V(X) = E(X^2) - [E(X)]^2$
Règles de calcul :: $E(aX+b) = aE(X)+b, \quad V(aX+b) = a^2V(X)$
Somme (indépendantes pour la variance) :: $E(X+Y) = E(X)+E(Y), \quad V(X+Y) = V(X)+V(Y)$
Moyenne d'échantillon :: $E(\bar X) = \mu, \quad V(\bar X) = \dfrac{\sigma^2}n$
# 2 | Lois usuelles
Bernoulli, binomiale (E, V) :: $\mathcal B(p) : p,\ pq \qquad \mathcal B(n,p) : np,\ npq$
Géométrique ($k \ge 1$) et Poisson (E, V) :: $\mathcal G(p) : \dfrac1p,\ \dfrac q{p^2} \qquad \mathcal P(\lambda) : \lambda,\ \lambda$
Binomiale : probabilité :: $P(X = k) = C_n^k\,p^kq^{n-k}$
Poisson : probabilité :: $P(X = k) = e^{-\lambda}\,\dfrac{\lambda^k}{k!}$
Uniforme et exponentielle (E, V) :: $\mathcal U[a,b] : \dfrac{a+b}2,\ \dfrac{(b-a)^2}{12} \qquad \mathcal E(\alpha) : \dfrac1\alpha,\ \dfrac1{\alpha^2}$
Exponentielle : survie :: $P(X > t) = e^{-\alpha t}$
Normale : centrer-réduire :: $Z = \dfrac{X-\mu}\sigma \sim \mathcal N(0 ; 1), \quad \Phi(-z) = 1 - \Phi(z)$
Quantiles à connaître :: $z_{0,95} = 1,645 \quad z_{0,975} = 1,96 \quad z_{0,995} = 2,576$
# 3 | Lois d'échantillonnage (population normale)
Moyenne :: $\dfrac{\bar X-\mu}{\sigma/\sqrt n} \sim \mathcal N(0 ; 1), \quad \dfrac{\bar X-\mu}{S^*/\sqrt n} \sim t(n-1)$
Variance :: $\dfrac{(n-1)S^{*2}}{\sigma^2} = \dfrac{nS_n^2}{\sigma^2} \sim \chi^2(n-1)$
Rapport de deux variances :: $\dfrac{S_1^{*2}/\sigma_1^2}{S_2^{*2}/\sigma_2^2} \sim F(n_1-1, n_2-1)$
Lien entre les deux variances :: $S^{*2} = \dfrac n{n-1}S_n^2, \quad E(S^{*2}) = \sigma^2, \quad E(S_n^2) = \dfrac{n-1}n\sigma^2$
# 3 | Estimation ponctuelle
Biais et erreur quadratique moyenne :: $b(\hat\theta) = E(\hat\theta) - \theta, \quad EQM = V(\hat\theta) + b^2$
Convergence (condition suffisante) :: $E(\hat\theta_n) \to \theta \ \text{ et }\ V(\hat\theta_n) \to 0$
Méthode des moments :: $E(X) = \bar X \ \Rightarrow\ \text{résoudre en } \theta$
Maximum de vraisemblance :: $\ell(\theta) = \sum\ln f(x_i;\theta), \quad \ell'(\theta) = 0, \quad \ell''(\theta) < 0$
Exhaustivité (factorisation) :: $L(x;\theta) = g\big(T(x),\theta\big)\,h(x)$
Information de Fisher :: $I(\theta) = -E\!\left[\dfrac{\partial^2\ln f(X;\theta)}{\partial\theta^2}\right], \quad I_n(\theta) = nI(\theta)$
Borne de Cramér-Rao :: $BCR = \dfrac1{I_n(\theta)}$
Efficacité :: $\text{efficace} \iff \text{sans biais et } V(\hat\theta) = BCR$
# 4 | Intervalles de confiance (niveau 1 − α)
$\mu$, $\sigma$ connu :: $\bar x \pm z_{1-\alpha/2}\,\dfrac\sigma{\sqrt n}$
$\mu$, $\sigma$ inconnu (Student) :: $\bar x \pm t_{n-1;\,1-\alpha/2}\,\dfrac{s^*}{\sqrt n}$
Proportion ($n \ge 30$, $nF \ge 5$, $n(1-F) \ge 5$) :: $F \pm z_{1-\alpha/2}\sqrt{\dfrac{F(1-F)}n}$
Variance :: $\left[\dfrac{(n-1)s^{*2}}{\chi^2_{n-1;\,1-\alpha/2}}\ ;\ \dfrac{(n-1)s^{*2}}{\chi^2_{n-1;\,\alpha/2}}\right]$
Taille minimale (marge $E$, arrondir vers le haut) :: $n \ge \left(\dfrac{z_{1-\alpha/2}\,\sigma}E\right)^2, \quad n \ge \dfrac{z_{1-\alpha/2}^2\,p(1-p)}{E^2}$
$\mu_1 - \mu_2$, $\sigma$ connus :: $(\bar x_1 - \bar x_2) \pm z_{1-\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}$
$\mu_1 - \mu_2$, $\sigma_1 = \sigma_2$ inconnus :: $(\bar x_1 - \bar x_2) \pm t_{n_1+n_2-2;\,1-\alpha/2}\;s_p\sqrt{\dfrac1{n_1} + \dfrac1{n_2}}$
Variance groupée :: $s_p^2 = \dfrac{(n_1-1)s_1^{*2} + (n_2-1)s_2^{*2}}{n_1+n_2-2}$
$p_1 - p_2$ :: $(F_1 - F_2) \pm z_{1-\alpha/2}\sqrt{\dfrac{F_1(1-F_1)}{n_1} + \dfrac{F_2(1-F_2)}{n_2}}$
$\sigma_1^2/\sigma_2^2$, borne inférieure :: $\dfrac{s_1^{*2}}{s_2^{*2}} \cdot \dfrac1{F_{n_1-1,\,n_2-1;\,1-\alpha/2}}$
$\sigma_1^2/\sigma_2^2$, borne supérieure :: $\dfrac{s_1^{*2}}{s_2^{*2}} \cdot F_{n_2-1,\,n_1-1;\,1-\alpha/2}$
# 5 | Tests d'hypothèses
Moyenne :: $Z = \dfrac{\bar X-\mu_0}{\sigma/\sqrt n}, \quad T = \dfrac{\bar X-\mu_0}{S^*/\sqrt n} \sim t(n-1)$
Proportion :: $Z = \dfrac{F-p_0}{\sqrt{p_0(1-p_0)/n}}$
Variance :: $\chi^2 = \dfrac{(n-1)S^{*2}}{\sigma_0^2} \sim \chi^2(n-1)$
Khi-deux (conditions : $E \ge 5$) :: $\chi^2 = \sum\dfrac{(O-E)^2}E$
Indépendance et adéquation :: $E_{ij} = \dfrac{L_iC_j}n, \quad \nu = (l-1)(c-1) \qquad \nu = k-1-r$
Décision :: $\text{rejet de } H_0 \iff \text{statistique} \in \text{région critique} \iff \text{p-value} < \alpha$
