---
title: "PCP$_3$ and PCP$_4$ have no finite SDP lift"
date: 2026-10-05
description: "The cone of pairwise completely positive matrix pairs is not a spectrahedral shadow for any $n \\ge 3$"
---

A pair $(A, B)$ is pairwise completely positive if it is a conic sum of pairs $\big((|u_i|^2 |v_j|^2)_{i,j},\ zz^*\big)$ with $z = u \odot v$, $u, v \in \mathbb{C}^n$. These pairs describe the separable states with conjugate local diagonal unitary invariance.

**Theorem.** The cone $\mathrm{PCP}_n$ is not a spectrahedral shadow for any $n \ge 3$; in particular $\mathrm{PCP}_3$ and $\mathrm{PCP}_4$ have no finite SDP lift. Already the real section $\{(A, B) \in \mathrm{PCP}_n : B \text{ real}\}$ is not a spectrahedral shadow.

The real section is dual to a full cone of nonnegative biquadratic forms, so the Bodirsky–Kummer–Thom criterion applies. The proof gives an explicit Choi-type family $p_t$ of nonnegative forms such that, for each power $d$, $p_t(x^d, y^d)$ fails to be a sum of squares for all small $t > 0$. The argument is entirely over $\mathbb{R}$: limits of hypothetical SOS roots have rigid normal derivatives, which force a degree-$d$ polynomial correction $\lambda$ that cannot satisfy three edge identities at once.

[Read the PDF (7 pages)](pcp-no-sdp-lift.pdf){.pill target="_blank"}

```{=html}
<object class="pdf-embed" data="pcp-no-sdp-lift.pdf" type="application/pdf"></object>
```
