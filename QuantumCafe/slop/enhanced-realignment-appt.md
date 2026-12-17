---
title: Enhanced realignment cannot detect absolutely PPT states in $d \times d$
date: 2026-12-17
description: Every absolutely PPT state on $\mathbb{C}^d \otimes \mathbb{C}^d$ has purity at most $2/(d(d+1))$, and below that purity the enhanced realignment criterion detects nothing.
revised: '2026-12-17'
abstract: We show that in dimension $d \times d$ with $d \ge 3$ every absolutely PPT state has purity at most $2/(d(d+1))$, and that every bipartite state with purity at most $2/(d(d+1))$ satisfies the enhanced realignment criterion of Zhang, Zhang, Zhang and Guo. Consequently the enhanced realignment criterion, and with it the realignment (CCNR) criterion, detects no entanglement anywhere on the unitary orbit of an absolutely PPT state. The purity threshold is attained by the isotropic state at its separability threshold and is therefore optimal. The result covers the version of the first level of the moment relaxation of separability that uses the moment matrix and the purity constraint. It does not cover the full first level with Kronecker-product constraints, nor unequal local dimensions; we state both as open problems and report numerical evidence for the former.
---


## Introduction

A bipartite state $\rho$ on $\mathbb{C}^m\otimes\mathbb{C}^n$ is *absolutely separable* if $U\rho U^\dagger$ is separable for every unitary $U$ on $\mathbb{C}^m\otimes\mathbb{C}^n$, and *absolutely PPT* (APPT) if $U\rho U^\dagger$ has positive partial transpose for every such $U$. Both properties depend only on the spectrum of $\rho$. The set of APPT states is described by finitely many linear matrix inequalities on the spectrum [3]. Absolutely separable states are APPT, and the two sets coincide when $m=2$. Whether they coincide for $m,n\ge3$ is open.

One way to approach this question is to ask which separability criteria can detect entanglement in an APPT state. Arunachalam, Johnston and Russo [2] showed that several criteria cannot, among them the realignment (CCNR) criterion: every APPT state satisfies $\lVert R(\rho)\rVert_1\le1$. Here we prove the corresponding statement for the strictly stronger enhanced realignment criterion [1], in the case of equal local dimensions. The proof is short and goes through the purity of the state. It does not use entanglement witnesses.

## Setting and notation

Let $A=B=\mathbb{C}^d$. We write $\lVert\cdot\rVert_1$, $\lVert\cdot\rVert_2$ and $\lVert\cdot\rVert_\infty$ for the trace norm, the Hilbert–Schmidt norm and the operator norm. The swap operator on $\mathbb{C}^d\otimes\mathbb{C}^d$ is $F$, and $|\Phi\rangle=d^{-1/2}\sum_i|ii\rangle$ is the normalized maximally entangled state. The partial transpose on the second factor is denoted by $\Gamma$, and $|\Phi\rangle\langle\Phi|^\Gamma=F/d$.

For $X$ on $\mathbb{C}^d$ let $|X\rangle\!\rangle=\sum_{ij}X_{ij}|i\rangle|j\rangle$. The realignment is the linear map $R$ defined on matrix units by
$$
R\big(|a\rangle\langle b|\otimes|c\rangle\langle d|\big)=|a\rangle|b\rangle\,\langle c|\langle d|,
$$
so that $R(X\otimes Y)=|X\rangle\!\rangle\langle\!\langle\bar Y|$. The map $R$ only rearranges matrix entries, hence $\lVert R(Z)\rVert_2=\lVert Z\rVert_2$ for all $Z$.

For a state $\rho$ on $A\otimes B$ with marginals $\rho_A=\operatorname{tr}_B\rho$ and $\rho_B=\operatorname{tr}_A\rho$, the enhanced realignment criterion [1], which we abbreviate ZZZG, states that every separable $\rho$ satisfies
$$
\big\lVert R(\rho-\rho_A\otimes\rho_B)\big\rVert_1\le\sqrt{\big(1-\operatorname{tr}\rho_A^2\big)\big(1-\operatorname{tr}\rho_B^2\big)}. \tag{1}
$$
Inequality (1) implies the CCNR criterion $\lVert R(\rho)\rVert_1\le1$: by the triangle inequality and $\lVert R(\rho_A\otimes\rho_B)\rVert_1=\lVert\rho_A\rVert_2\lVert\rho_B\rVert_2$, with $a=\operatorname{tr}\rho_A^2$ and $b=\operatorname{tr}\rho_B^2$,
$$
\lVert R(\rho)\rVert_1\le\sqrt{(1-a)(1-b)}+\sqrt{ab}\le1.
$$

## Main result

**Theorem 1.** Let $d\ge3$ and let $\rho$ be a state on $\mathbb{C}^d\otimes\mathbb{C}^d$.

1. If $\rho$ is absolutely PPT, then $\operatorname{tr}\rho^2\le\dfrac{2}{d(d+1)}$.
2. If $\operatorname{tr}\rho^2\le\dfrac{2}{d(d+1)}$, then $\rho$ satisfies the enhanced realignment criterion (1).

Since the purity is invariant under unitary conjugation, we obtain:

**Corollary 2.** Let $d\ge3$ and let $\rho$ on $\mathbb{C}^d\otimes\mathbb{C}^d$ be absolutely PPT. Then $U\rho U^\dagger$ satisfies the enhanced realignment criterion and the CCNR criterion for every unitary $U$ on $\mathbb{C}^d\otimes\mathbb{C}^d$.

Part 2 of Theorem 1 does not use $d\ge3$ and also holds for $d=2$.

## Proof of part 1: absolutely PPT states have small purity

Let $\lambda_1\ge\lambda_2\ge\dots\ge\lambda_{d^2}\ge0$ be the eigenvalues of $\rho$ and put $k=d(d-1)/2$, so that $d^2=2k+d$.

**Lemma 3.** If $\rho$ on $\mathbb{C}^d\otimes\mathbb{C}^d$ is absolutely PPT, then $T:=\lambda_1+\dots+\lambda_k\le\tfrac12$.

**Proof.** The operator $F/d=|\Phi\rangle\langle\Phi|^\Gamma$ has eigenvalue $-1/d$ on the antisymmetric subspace, of dimension $k$, and $+1/d$ on the symmetric subspace, of dimension $k+d$. For every unitary $U$,
$$
\operatorname{tr}\big(\rho\,U(F/d)U^\dagger\big)=\langle\Phi|\big(U^\dagger\rho U\big)^\Gamma|\Phi\rangle\ge0,
$$
because $U^\dagger\rho U$ is PPT. Choose $U$ such that it maps the antisymmetric subspace onto the span of eigenvectors of $\rho$ belonging to $\lambda_1,\dots,\lambda_k$. Then the left-hand side equals $\big((1-T)-T\big)/d$. $\square$

**Proposition 4.** Let $d\ge3$ and let $\lambda_1\ge\dots\ge\lambda_{d^2}\ge0$ sum to one with $\lambda_1+\dots+\lambda_k\le\tfrac12$. Then $\sum_i\lambda_i^2\le2/(d(d+1))$.

**Proof.** Put $\mu=\lambda_k$. The $k+d$ smallest eigenvalues are at most $\mu$ and sum to $1-T$, so $\sum_{i>k}\lambda_i^2\le\mu(1-T)$. The $k$ largest eigenvalues are at least $\mu$ and sum to $T$. The sum of squares is convex, so on the polytope $\{\lambda_i\ge\mu,\ \sum_{i\le k}\lambda_i=T\}$ it is maximal at a vertex, where $k-1$ of them equal $\mu$. Hence
$$
\sum_i\lambda_i^2\;\le\;G(T,\mu):=\big(T-(k-1)\mu\big)^2+(k-1)\mu^2+\mu(1-T). \tag{2}
$$
The constraints $k\mu\le T$, $(k+d)\mu\ge1-T$ and $T\le\tfrac12$ confine $(T,\mu)$ to the triangle
$$
\Delta=\Big\{(T,\mu):\ \frac{1-T}{k+d}\le\mu\le\frac{T}{k},\ T\le\tfrac12\Big\}
$$
with vertices
$$
v_1=\Big(\tfrac12,\tfrac{1}{2(k+d)}\Big),\qquad v_2=\Big(\tfrac12,\tfrac{1}{2k}\Big),\qquad v_3=\Big(\tfrac{k}{d^2},\tfrac{1}{d^2}\Big).
$$
We maximize the quadratic $G$ over $\Delta$. Its Hessian is $\begin{pmatrix}2&-(2k-1)\\-(2k-1)&2k(k-1)\end{pmatrix}$, with determinant $4k(k-1)-(2k-1)^2=-1<0$, so $G$ has no local maximum in the interior of $\Delta$. On the edge $T=\tfrac12$, $G$ is convex in $\mu$. On the edge $T=k\mu$ we have $G=\mu$, which is linear. On the edge $T=1-(k+d)\mu$ the second derivative of $G$ along the edge is $2(k+d)^2+2(2k-1)(k+d)+2k(k-1)>0$. Therefore the maximum of $G$ over $\Delta$ is attained at a vertex.

At $v_1$ we have $T-(k-1)\mu=\frac{d+1}{2(k+d)}=\frac1d$, using $k+d=d(d+1)/2$, and
$$
G(v_1)=\frac{(d+1)^2+(k-1)+(k+d)}{4(k+d)^2}=\frac{2d(d+1)}{d^2(d+1)^2}=\frac{2}{d(d+1)}.
$$
At $v_2$ we have $T-(k-1)\mu=\frac{1}{2k}$ and $G(v_2)=\frac{1}{2k}=\frac{1}{d(d-1)}$. At $v_3$ all eigenvalues are equal and $G(v_3)=1/d^2$. Since $\frac{1}{d(d-1)}\le\frac{2}{d(d+1)}$ exactly when $d\ge3$, the maximum is $G(v_1)=2/(d(d+1))$. $\square$

Part 1 of Theorem 1 follows from Lemma 3 and Proposition 4.

## Proof of part 2: small purity implies enhanced realignment

Let $p=\operatorname{tr}\rho^2$ and write
$$
x=1-\frac1d,\qquad s=\sqrt{d^2-1}.
$$
We shall use $s\,x=\frac{(d-1)\sqrt{d^2-1}}{d}\le d-1$ and $\frac{s^2}{d}-x=d-1$.

**Step 1: decomposition.** Let $\Delta_A=\rho_A-\mathbf 1/d$ and $\Delta_B=\rho_B-\mathbf 1/d$, and set $\alpha=\lVert\Delta_A\rVert_2^2$, $\beta=\lVert\Delta_B\rVert_2^2$. Then $\operatorname{tr}\rho_A^2=\frac1d+\alpha$ and $\operatorname{tr}\rho_B^2=\frac1d+\beta$. Decompose
$$
\rho=\frac{\mathbf 1}{d^2}+\Delta_A\otimes\frac{\mathbf 1}{d}+\frac{\mathbf 1}{d}\otimes\Delta_B+T_c, \tag{3}
$$
where $T_c$ is defined by this equation. Both partial traces of $T_c$ vanish. The four terms in (3) are mutually orthogonal in the Hilbert–Schmidt inner product, hence
$$
\tau^2:=\lVert T_c\rVert_2^2=p-\frac{1}{d^2}-\frac{\alpha+\beta}{d}. \tag{4}
$$

**Step 2: the left-hand side.** Expanding $\rho_A\otimes\rho_B=(\mathbf 1/d+\Delta_A)\otimes(\mathbf 1/d+\Delta_B)$ and subtracting from (3) gives
$$
D:=\rho-\rho_A\otimes\rho_B=T_c-\Delta_A\otimes\Delta_B,\qquad\text{so}\qquad\lVert D\rVert_2\le\tau+\sqrt{\alpha\beta}.
$$
Both partial traces of $D$ vanish. Therefore $R(D)$ annihilates $|\mathbf 1\rangle\!\rangle$ from the left and from the right, and its rank is at most $d^2-1$. It follows that
$$
\lVert R(D)\rVert_1\le s\,\lVert R(D)\rVert_2=s\,\lVert D\rVert_2\le s\big(\tau+\sqrt{\alpha\beta}\big). \tag{5}
$$

**Step 3: the right-hand side.** The right-hand side of (1) equals $\sqrt{(x-\alpha)(x-\beta)}$. Define
$$
B:=\sqrt{(x-\alpha)(x-\beta)}-s\sqrt{\alpha\beta}.
$$
By (5) it suffices to show $B\ge0$ and $s^2\tau^2\le B^2$.

The hypothesis $p\le2/(d(d+1))$ is equivalent to $s^2\big(p-1/d^2\big)\le x^2$, because
$$
(d^2-1)\Big(\frac{2}{d(d+1)}-\frac{1}{d^2}\Big)=\frac{(d-1)^2}{d^2}.
$$
With (4) this gives $s^2\tau^2\le x^2-s^2(\alpha+\beta)/d$. Since $\tau^2\ge0$, we also get
$$
\alpha+\beta\le d\Big(p-\frac{1}{d^2}\Big)\le\frac{d\,x^2}{s^2}=\frac{x}{d+1}, \tag{6}
$$
so in particular $\alpha,\beta\le x$.

*$B\ge0$.* By (6), $(x-\alpha)(x-\beta)\ge x^2-x(\alpha+\beta)\ge x^2\frac{d}{d+1}$, while $s^2\alpha\beta\le s^2(\alpha+\beta)^2/4\le x^2\frac{d-1}{4(d+1)}$. Hence $(x-\alpha)(x-\beta)\ge s^2\alpha\beta$.

*$s^2\tau^2\le B^2$.* Expanding $B^2$ and using $1+s^2=d^2$,
$$
\begin{aligned}
B^2-s^2\tau^2&\ge x^2-x(\alpha+\beta)+d^2\alpha\beta-2s\sqrt{\alpha\beta(x-\alpha)(x-\beta)}-x^2+\frac{s^2}{d}(\alpha+\beta)\\
&=(d-1)(\alpha+\beta)+d^2\alpha\beta-2s\sqrt{\alpha\beta(x-\alpha)(x-\beta)}\\
&\ge(d-1)(\alpha+\beta)-2(d-1)\sqrt{\alpha\beta}=(d-1)\big(\sqrt\alpha-\sqrt\beta\big)^2\ge0.
\end{aligned}
$$
The last line drops $d^2\alpha\beta\ge0$ and uses $\sqrt{(x-\alpha)(x-\beta)}\le x$ together with $s\,x\le d-1$.

Combining, $\lVert R(D)\rVert_1\le s\tau+s\sqrt{\alpha\beta}\le B+s\sqrt{\alpha\beta}=\sqrt{(1-\operatorname{tr}\rho_A^2)(1-\operatorname{tr}\rho_B^2)}$. This proves part 2 of Theorem 1. $\square$

## Remarks

**Remark 5 (Optimality of the purity threshold).** The isotropic state $\rho_q=(1-q)\,\mathbf 1/d^2+q|\Phi\rangle\langle\Phi|$ has purity $\frac{1}{d^2}+q^2\frac{d^2-1}{d^2}$. At $q=1/(d+1)$, its separability threshold, the purity equals $2/(d(d+1))$. For $q>1/(d+1)$ the state is entangled and is detected by the realignment criterion. Hence no larger purity threshold implies (1), or even the CCNR criterion.

**Remark 6 (Part 1 is not tight).** Part 1 uses a single necessary condition for APPT, Lemma 3. The bound of Proposition 4 is attained on the larger set of spectra with $T\le\frac12$, by the spectrum $\big(\frac1d,\frac{1}{d(d+1)},\dots,\frac{1}{d(d+1)}\big)$, which is that of the isotropic state above. On the APPT set itself the maximal purity is smaller: for $d=3$ we find numerically about $0.1405$, compared with $2/(d(d+1))=1/6$.

**Remark 7 (Separable ball).** States with $\operatorname{tr}\rho^2\le1/(d^2-1)$ are separable [4]. The threshold in Theorem 1 is larger by the factor $2(d-1)/d$. The theorem thus concerns a strictly larger ball around the maximally mixed state, which contains entangled states, none of which is visible to enhanced realignment.

**Remark 8 (Relation to the first level of the moment relaxation).** In the moment relaxation of separability one introduces operators $X_A$ on $A\otimes A'$ and $X_B$ on $B\otimes B'$ as candidates for $\mathbb E[P\otimes P]$ and $\mathbb E[Q\otimes Q]$ of a random pure product state $P\otimes Q$ with mean $\rho$, in the spirit of the moment relaxations of Henrion and Lasserre [5] and of Doherty, Parrilo and Spedalieri [6]. We call the following conditions the *first level*: swap symmetry of $X_A$ and $X_B$, the marginal conditions $\operatorname{tr}_{A'}X_A=\rho_A$ and $\operatorname{tr}_{B'}X_B=\rho_B$, the purity conditions $\operatorname{tr}(FX_A)=\operatorname{tr}(FX_B)=1$, and positivity of the moment matrix
$$
\begin{pmatrix}
1&\langle\!\langle\rho_A|&\langle\!\langle\rho_B|\\
|\rho_A\rangle\!\rangle&R(X_A^\Gamma)&R(\rho^\Gamma)\\
|\rho_B\rangle\!\rangle&R(\rho^\Gamma)^\dagger&R(X_B^\Gamma)
\end{pmatrix}\succeq0.
$$
These conditions imply (1) by a Schur complement and the inequality $\lVert D\rVert_1\le\sqrt{\operatorname{tr}C_A\operatorname{tr}C_B}$ for a positive semidefinite block matrix $\begin{pmatrix}C_A&D\\D^\dagger&C_B\end{pmatrix}$. Conversely, if (1) holds, the singular value decomposition of the centered block $R(D^\Gamma)$, which is real in a Hermitian operator basis, yields positive semidefinite covariance blocks of the required traces that annihilate $|\mathbf 1\rangle\!\rangle$, and these define admissible $X_A$ and $X_B$. So this version of the first level is equivalent to (1), and Corollary 2 applies to it. We have not written out the converse direction in full detail.

## Numerical checks

Table 1 lists the numerical checks we ran; all agree with Theorem 1. Computations used Python with NumPy, SciPy and CVXPY with the Clarabel solver.

| Check | Setting | Outcome |
|---|---|---|
| Maximal purity over spectra with $\lambda_1+\dots+\lambda_k\le\frac12$ | Vertex enumeration, $d=3,4,5,8,20$ | Equals $2/(d(d+1))$ to six digits |
| Slack in (1), minimized over the unitary orbit | $3\times3$, three spectra of purity exactly $\frac16$, L-BFGS from six random starts each | Minimum between $0$ and $7\times10^{-7}$, never negative |
| Detection just above the threshold | $3\times3$ isotropic state, $q=0.26$, purity $0.171$ | (1) violated, slack $-0.027$ |
| Full first level with Kronecker-product constraints on APPT orbits | $3\times3$, 35 spectra on the boundary of the APPT set, see-saw over unitaries | No violation found |

: Numerical checks. The last row concerns Problem 1, not Theorem 1.

For the last row, each boundary spectrum $\lambda$ was also scaled away from the uniform spectrum $u$ as $u+t(\lambda-u)$, where $t=1$ is the boundary of the APPT set. The moment conditions of the full first level first detected a state on the orbit at $t\approx1.27$ or later; for 16 of the 35 spectra no detection occurred up to the largest admissible $t$. The see-saw is a local search, so these numbers are evidence and not a proof.

## Open problems

**Problem 1.** Add to the conditions of Remark 8 the constraints $X_A\succeq0$, $X_A^\Gamma\succeq0$, $X_B\succeq0$, $X_B^\Gamma\succeq0$ and $\rho^\Gamma\succeq0$, which hold for the true moments because $P\otimes P$, $P\otimes P^T$ and $P\otimes Q^T$ are positive semidefinite. Can the resulting full first level detect an absolutely PPT state?

A detection would exhibit an APPT state that is not absolutely separable and so settle the question whether the two sets coincide for $d\ge3$. The numerics of Table 1 found none in $3\times3$. A proof that no detection is possible seems to need more than norm estimates. The natural choice that depends only on the marginal,
$$
X_A=\frac{\mathbf 1+F}{d(d+1)}+\frac{(\Delta_A\otimes\mathbf 1+\mathbf 1\otimes\Delta_A)(\mathbf 1+F)}{d+2},
$$
has the correct marginal and is supported on the symmetric subspace, but with this choice the moment matrix fails to be positive on APPT orbits in $3\times3$, with minimal eigenvalue between $-0.01$ and $-0.06$. The semidefinite program is feasible at the same states, so a feasible $X_A$ has to be adapted to the correlations of $\rho$. With the additional constraints, the moment condition is a relaxed covariance matrix criterion in which pure-state ensembles for $\rho_A$ are replaced by PPT operators on the symmetric subspace.

**Problem 2.** Extend Theorem 1 to $\mathbb{C}^m\otimes\mathbb{C}^n$ with $m<n$.

The same route gives the purity threshold $(m+n)/(mn(m+1))$ when both marginals are maximally mixed. For general marginals the last step of the proof fails as written, because the coefficients of $\alpha$ and $\beta$ are no longer equal, and a sharper estimate is needed.

We have not found Theorem 1 or the purity threshold $2/(d(d+1))$ for the enhanced realignment criterion in the literature, but our search was not exhaustive.

## References

1. C.-J. Zhang, Y.-S. Zhang, S. Zhang and G.-C. Guo, “Entanglement detection beyond the computable cross-norm or realignment criterion,” *Phys. Rev. A* **77**, 060301(R) (2008).
2. S. Arunachalam, N. Johnston and V. Russo, “Is absolute separability determined by the partial transpose?,” *Quantum Inf. Comput.* **15**, 694–720 (2015). [arXiv:1405.5853](https://arxiv.org/abs/1405.5853).
3. R. Hildebrand, “Positive partial transpose from spectra,” *Phys. Rev. A* **76**, 052325 (2007).
4. L. Gurvits and H. Barnum, “Largest separable balls around the maximally mixed bipartite quantum state,” *Phys. Rev. A* **66**, 062311 (2002).
5. D. Henrion and J.-B. Lasserre, “Convergent relaxations of polynomial matrix inequalities and static output feedback,” *IEEE Trans. Autom. Control* **51**, 192–202 (2006).
6. A. C. Doherty, P. A. Parrilo and F. M. Spedalieri, “Complete family of separability criteria,” *Phys. Rev. A* **69**, 022308 (2004).
