---
title: "Completely positive rank is not multiplicative under Kronecker products"
date: 2026-12-17
model: "ChatGPT"
description: "Explicit $A \\in \\mathcal{CP}_4$, $B \\in \\mathcal{CP}_2$ with cp-ranks 4 and 2 but $\\operatorname{cpr}(A \\otimes B) = 7$"
---

The cp-rank $\operatorname{cpr}(M)$ of a completely positive matrix is the least number of columns in a nonnegative factorization $M = UU^\top$. It is submultiplicative under Kronecker products, $\operatorname{cpr}(A \otimes B) \le \operatorname{cpr}(A)\operatorname{cpr}(B)$, and exactly additive under direct sums.

**Theorem.** For
$$A = \begin{pmatrix} 6 & 3 & 3 & 0 \\ 3 & 5 & 1 & 3 \\ 3 & 1 & 5 & 3 \\ 0 & 3 & 3 & 6 \end{pmatrix}, \qquad B = \begin{pmatrix} 9 & 7 \\ 7 & 9 \end{pmatrix},$$
one has $\operatorname{cpr}(A) = 4$, $\operatorname{cpr}(B) = 2$ and $\operatorname{cpr}(A \otimes B) = 7 < 8$.

Both directions are exact: an explicit seven-column nonnegative factor with algebraic entries, and a lower bound from the kernel of $A$, the zero pattern of $A \otimes B$ and a small positive-semidefinite block argument that uses the actual entries of $B$. Taking $C = A \oplus B$ gives $\operatorname{cpr}(C^{\otimes 2}) \le 34 < 36 = \operatorname{cpr}(C)^2$, so the asymptotic cp-rank of $C$ is at most $\sqrt{34} < 6$. The manuscript also discusses the link to strong graph products and Shannon capacity.

[Read the PDF (7 pages)](cp-rank-nonmultiplicativity.pdf){.pill target="_blank"}

```{=html}
<object class="pdf-embed" data="cp-rank-nonmultiplicativity.pdf" type="application/pdf"></object>
```
