---
title: Bosonic PPT states with asymptotically maximal Schmidt number
date: 2026-09-26
description: A symmetric-subspace adaptation of the Johnston–Lovitz method gives bosonic PPT states on $\mathbb{C}^d \otimes \mathbb{C}^d$ with Schmidt number $d - 2\sqrt{d} + O(1)$
revised: '2026-12-17'
status: Edited research draft; not peer reviewed
abstract: We adapt the perturbative construction of Johnston and Lovitz to states supported on the symmetric subspace of two identical local systems. In equal local dimension, their low-rank reference state is already separable and bosonic. Restricting the perturbation to complex symmetric coefficient matrices replaces the ordinary determinantal variety by its symmetric counterpart. The resulting states are PPT and have Schmidt number at least $d-\lfloor(\sqrt{16d-7}-1)/2\rfloor=d-2\sqrt d+O(1)$. Their Schmidt number divided by local dimension therefore tends to one. The construction and the support argument are explicit; the spectral input is quoted from Johnston and Lovitz.
subtitle: AI-assisted research draft · revised 17 December 2026
---


## Introduction

The Schmidt number of a bipartite state is the least integer $r$ for which it can be decomposed into pure states of Schmidt rank at most $r$. It equals one precisely for separable states [4]. A state can have positive partial transpose (PPT) and still have large Schmidt number. Johnston and Lovitz [1] construct PPT states on $\mathbb C^d\otimes\mathbb C^d$ with Schmidt number at least $d-\lfloor\sqrt{2d-1}\rfloor$.

We ask whether asymptotically maximal Schmidt number remains possible under the bosonic support constraint. Let $F$ be the swap, $P_+=(I+F)/2$, and write $\Gamma=\operatorname{id}\otimes T$. A state is *bosonic* when $P_+\rho P_+=\rho$, equivalently when its support is contained in $\operatorname{Sym}^2(\mathbb C^d)$.

**Theorem 1.** For every integer $d\ge3$ there exists a state $\rho_d$ such that
$$
\rho_d\succeq0,\qquad\operatorname{Tr}\rho_d=1,\qquad
\rho_d^\Gamma\succeq0,\qquad P_+\rho_dP_+=\rho_d,
$$
and
$$
\operatorname{SN}(\rho_d)\ge
B_d:=d-\left\lfloor\frac{\sqrt{16d-7}-1}{2}\right\rfloor.
$$
In particular, $B_d=d-2\sqrt d+O(1)$ and $\operatorname{SN}(\rho_d)/d\to1$.

The proof uses the reference state and partial-transpose gap from [1]. The adaptation consists of observing its bosonic support in equal dimension, choosing a symmetric perturbation, and counting the codimension of symmetric low-rank matrices. This attribution separates the borrowed perturbation mechanism from the symmetric-subspace argument.

## A separable bosonic reference state

For $s\ge0$, let $V_s:\mathbb C^{s+1}\to\operatorname{Sym}^s(\mathbb C^2)$ be the Dicke isometry
$$
V_s|j\rangle=\binom{s}{j}^{-1/2}
\sum_{\substack{x\in\{0,1\}^s\\|x|=j}}|x\rangle,
\qquad j=0,\ldots,s,
$$
and put $P_s=V_sV_s^*$. Specializing [1, Lemma 4] to equal dimensions gives
$$
\sigma_d=\frac{1}{2d-1}
(V_{d-1}^*\otimes V_{d-1}^*)P_{2d-2}(V_{d-1}\otimes V_{d-1}). \tag{1}
$$
The quoted spectral input is
$$
\operatorname{rank}\sigma_d=2d-1,\qquad
\lambda_{\min}(\sigma_d^\Gamma)=
C_d:=\frac{1}{(2d-1)\binom{2d-2}{d-1}}>0. \tag{2}
$$
The partial-transpose spectrum underlying (2) is computed in [2].

**Proposition 2.** $\sigma_d$ is separable and bosonic.

**Proof.** The normalized symmetric projector has the Haar representation
$$
\frac{P_{2d-2}}{2d-1}
=\int |u\rangle\langle u|^{\otimes(2d-2)}\,d\mu(u),
$$
where $\mu$ is Haar probability measure on unit vectors of $\mathbb C^2$. Set $x(u)=V_{d-1}^*u^{\otimes(d-1)}$. Substitution in (1) gives
$$
\sigma_d=\int |x(u),x(u)\rangle\langle x(u),x(u)|\,d\mu(u).
$$
Every integrand is a product projector supported on the symmetric subspace. $\square$

Let $L_d=\operatorname{im}\sigma_d$. It has dimension $2d-1$ and a basis with algebraic entries. Here and below, algebraic means algebraic over $\mathbb Q$; it does not mean rational.

## Symmetric low-rank geometry

Identify $\psi=\sum_{i,j}M_{ij}|i,j\rangle$ with its coefficient matrix $M$. Then $\operatorname{SR}(\psi)=\operatorname{rank}M$, and $\psi$ is symmetric exactly when $M=M^\top$. The ambient space of symmetric matrices has dimension $N_d=d(d+1)/2$.

**Lemma 3.** For $0\le r\le d$, the variety
$$
D_r^{\mathrm{sym}}=\{M\in\operatorname{Sym}_d(\mathbb C):\operatorname{rank}M\le r\}
$$
has dimension $r(2d-r+1)/2$ and codimension $(d-r)(d-r+1)/2$.

**Proof.** On the rank-$r$ chart with an invertible principal block, write
$$
M=\begin{pmatrix}A&B\\B^\top&C\end{pmatrix},\qquad
C=B^\top A^{-1}B.
$$
The symmetric block $A$ contributes $r(r+1)/2$ parameters and $B$ contributes $r(d-r)$. These charts cover the rank-$r$ stratum after choosing the principal indices. Alternatively, every complex symmetric rank-$r$ matrix has a factorization $WW^\top$ with $W$ of full column rank, which also shows that this stratum is dense in the rank-at-most-$r$ variety. The dimension is their sum, and subtraction from $N_d$ gives the codimension. $\square$

Consider the Zariski closure
$$
Z_{d,r}=\overline{L_d+D_r^{\mathrm{sym}}}^{\mathrm{Zar}}.
$$
The addition map is polynomial, so
$$
\dim Z_{d,r}\le2d-1+\frac{r(2d-r+1)}2.
$$
It is therefore a proper subset of the symmetric ambient space whenever
$$
\frac{(d-r)(d-r+1)}2>2d-1. \tag{3}
$$

**Lemma 4.** Assume (3), and choose a unit symmetric vector $g\notin Z_{d,r}$. If $w\in L_d$ and $\operatorname{SR}(w+zg)\le r$, then $z=0$.

**Proof.** If $z\ne0$, then $g=(w+zg)/z-w/z$ belongs to $D_r^{\mathrm{sym}}+L_d$, a contradiction. In particular $g\notin L_d$. $\square$

## An explicit generic perturbation

A generic symmetric vector suffices for existence. An explicit choice follows the algebraic-independence construction in [1, Lemma 5]. Put $N=d(d+1)/2$ and $\theta=2^{1/N}$. Enumerate the upper-triangular entries by $q=0,\ldots,N-1$ and assign
$$
(G_d)_{ij}=\exp(\theta^q),\qquad (G_d)_{ji}=(G_d)_{ij}.
$$
These $N$ upper-triangular entries are algebraically independent over $\overline{\mathbb Q}$. Indeed, Eisenstein's criterion makes $x^N-2$ irreducible, so $1,\theta,\ldots,\theta^{N-1}$ are rationally independent. Distinct monomials in the exponentials become exponentials of distinct algebraic numbers. The Lindemann–Weierstrass theorem makes any nontrivial algebraic linear combination of those exponentials nonzero.

Because $L_d$ has an algebraic basis and $D_r^{\mathrm{sym}}$ is defined by minors with integer coefficients, $Z_{d,r}$ is defined over $\overline{\mathbb Q}$. Algebraic independence places $G_d$ outside this proper variety. Since $Z_{d,r}$ is a cone, normalization preserves that exclusion. Thus we may choose
$$
g_d=\frac{\operatorname{vec}(G_d)}{\|G_d\|_F}.
$$
The same argument applied to the determinant shows that $g_d$ itself has Schmidt rank $d$.

## The PPT perturbation and its Schmidt number

Define
$$
p_d=\frac{2C_d}{1+2C_d},\qquad
\rho_{d,p}=(1-p)\sigma_d+p|g_d\rangle\langle g_d|,
\qquad0<p\le p_d. \tag{4}
$$
The state is normalized, positive semidefinite, and bosonic.

**Lemma 5.** For every unit bipartite vector $g$,
$$
\lambda_{\min}\bigl((|g\rangle\langle g|)^\Gamma\bigr)\ge-\tfrac12.
$$

**Proof.** If $s_i$ are its Schmidt coefficients, the negative eigenvalues are $-s_is_j$, $i\ne j$. The bound follows from $2s_is_j\le s_i^2+s_j^2\le1$. $\square$

Combining this estimate with (2) gives
$$
\lambda_{\min}(\rho_{d,p}^\Gamma)\ge(1-p)C_d-p/2\ge0.
$$
It remains to show that the small perturbation forces high Schmidt number.

**Proposition 6.** Under condition (3), $\operatorname{SN}(\rho_{d,p})>r$.

**Proof.** Since both coefficients in (4) are positive,
$$
\operatorname{supp}\rho_{d,p}=\operatorname{span}(L_d,g_d).
$$
If $\rho_{d,p}=\sum_j a_j|x_j\rangle\langle x_j|$ with $a_j>0$ and $\operatorname{SR}(x_j)\le r$, every $x_j$ belongs to this support. Lemma 4 then forces every $x_j$ to belong to $L_d$. Their projectors cannot have a support containing $g_d\notin L_d$, a contradiction. $\square$

**Proof of Theorem 1.** Write $q=d-r$. Condition (3) becomes $q(q+1)>4d-2$. Its least nonnegative integer solution is
$$
q_d=\left\lfloor\frac{\sqrt{16d-7}-1}{2}\right\rfloor+1.
$$
For $d\ge4$, $0\le d-q_d\le d$; Proposition 6 with $r=d-q_d$ yields $\operatorname{SN}(\rho_{d,p})\ge r+1=B_d$. For $d=3$, the stated bound is $B_3=1$ and any separable bosonic state proves it. This treats the small-dimensional endpoint without introducing a negative rank parameter. Finally, $B_d=d-2\sqrt d+O(1)$, while every state has Schmidt number at most $d$. $\square$

## Size of the bound and limitations

Some certified values are

| $d$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|
| $B_d$ | 1 | 2 | 2 | 3 | 3 | 4 | 5 | 6 | 8 | 9 |

The first certified Schmidt number above two occurs at $d=7$. The estimate is sufficient; it does not determine the exact Schmidt number of the constructed states. Relative to the unrestricted deficit $\sqrt{2d}+O(1)$ in [1], symmetry changes the certified square-root constant while preserving the limiting ratio one.

The perturbation weight is small. Central-binomial asymptotics give
$$
C_d=\Theta(4^{-d}d^{-1/2}),\qquad p_d\sim2C_d.
$$
Thus the construction is an exact existence proof with poor numerical conditioning. A structured perturbation and a larger PPT weight would make concrete examples more useful.

The support argument supplies no simple analytic Schmidt-number witness. Cone separation guarantees such a witness, but finding it explicitly is a separate problem. Sharper incidence geometry might also improve the dimension estimate for $L_d+D_r^{\mathrm{sym}}$. No optimality claim for the $2\sqrt d$ deficit or literature-priority claim is made here.

## References

1. N. Johnston and B. Lovitz, “PPT states of almost maximal Schmidt number,” preprint, 2026. Lemmas 4–5 and the perturbative construction. [arXiv:2609.11849](https://arxiv.org/abs/2609.11849).
2. J. Louvet, E. Serrano-Ensastiga, T. Bastin, and J. Martin, “Nonequivalence between absolute separability and positive partial transposition in the symmetric subspace,” *Phys. Rev. A* **111** (2025), 042418. [arXiv:2411.16461](https://arxiv.org/abs/2411.16461).
3. T. S. Cubitt, A. Montanaro, and A. Winter, “On the dimension of subspaces with bounded Schmidt rank,” *J. Math. Phys.* **49** (2008), 022107. [arXiv:0706.0705](https://arxiv.org/abs/0706.0705).
4. B. M. Terhal and P. Horodecki, “Schmidt number for density matrices,” *Phys. Rev. A* **61** (2000), 040301(R). [arXiv:quant-ph/9911117](https://arxiv.org/abs/quant-ph/9911117).
