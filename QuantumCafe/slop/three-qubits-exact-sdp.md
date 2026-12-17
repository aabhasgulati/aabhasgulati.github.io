---
title: "An exact SDP for three identical mixed qubits"
date: 2026-10-07
description: "The convex hull of $\\rho^{\\otimes 3}$ over the Bloch ball is a spectrahedron in its moment coordinates, cut out by one $8 \\times 8$ Hermitian LMI."
---

Let $\rho(r) = \tfrac12 (I + r \cdot \sigma)$ be the qubit state with Bloch vector $r$ in the ball $B^3$, and let $K_3 = \operatorname{conv}\{\rho(r)^{\otimes 3} : r \in B^3\}$, mixed states included. A permutation-invariant three-qubit operator is described by twenty real moments $y_\alpha$, $|\alpha| \le 3$.

**Theorem.** $K_3$ is exactly $\{ y_0 = 1,\ \mathcal{H}(y) \succeq 0 \}$, where $\mathcal{H}(y) = [L_y(m_a m_b\, \rho(r))]_{a,b=0}^{3}$ is an $8 \times 8$ Hermitian block matrix with $m(r) = (1, r_1, r_2, r_3)$. So $K_3$ is a spectrahedron in its intrinsic coordinates; no fourth or auxiliary moments are needed.

The key step is an exact certificate: every real cubic $p \ge 0$ on $B^3$ can be written as
$$p(r) = \kappa\,(1 - \|r\|^2) + \sum_j v_j(r)^* \rho(r)\, v_j(r), \qquad \kappa \ge 0,\ v_j \text{ affine}.$$
The proof reduces to cubics with a zero at the centre or a boundary zero with vanishing gradient, using Hildebrand's representation of cubics on $S^2$ (equivalently the $2 \times 3$ PPT theorem) and Hilbert's theorem on ternary quartics. As a corollary, the ordinary order-two moment relaxation on the ball is also exact for cubics.

[Read the PDF (7 pages)](three-qubits-exact-sdp.pdf){.pill target="_blank"}

```{=html}
<object class="pdf-embed" data="three-qubits-exact-sdp.pdf" type="application/pdf"></object>
```
