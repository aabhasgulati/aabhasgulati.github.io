---
title: An exact SDP for three identical mixed qubits
date: 2026-10-07
description: The convex hull of $\rho^{\otimes 3}$ over the Bloch ball is a spectrahedron in its moment coordinates, cut out by one $8 \times 8$ Hermitian LMI.
revised: '2026-12-17'
status: Edited research draft; not peer reviewed
abstract: We give an exact semidefinite description of the convex hull of three identical copies of an arbitrary mixed qubit state. In the twenty moment coordinates of degree at most three on the Bloch ball, the body is described by normalization and one $8\times8$ Hermitian linear matrix inequality. The proof establishes a degree-bounded certificate for every cubic nonnegative on the ball, using Hildebrand's representation on the two-sphere and Hilbert's theorem on ternary quartics. It also shows that the ordinary order-two moment relaxation is exact for cubic objectives on the three-dimensional ball.
subtitle: AI-assisted research draft · revised 17 December 2026
---


## Introduction and the matrix moment criterion

For $r\in\mathbb R^3$, write
$$
\rho(r)=\frac{I+r\cdot\sigma}{2}
=\frac12\begin{pmatrix}1+r_3&r_1-ir_2\\r_1+ir_2&1-r_3\end{pmatrix},
\qquad B^3=\{r:\|r\|\le1\},
$$
where $\sigma_1,\sigma_2,\sigma_3$ are the Pauli matrices. We study
$$
K_3=\operatorname{conv}\{\rho(r)^{\otimes3}:r\in B^3\}.
$$
The full ball is used, so the generating qubit states may be mixed.

A permutation-invariant Hermitian operator on three qubits has twenty real Pauli coefficients. These identify it linearly with moments $y_\alpha$, $|\alpha|\le3$, where $\alpha\in\mathbb N^3$. For example, degree-one, degree-two, and degree-three moments are expectations of Pauli operators on one, two, and three distinct tensor factors. Repeated Pauli indices still refer to distinct factors. Trace normalization is $y_0=1$.

Let $L_y(r^\alpha)=y_\alpha$ and extend $L_y$ complex-linearly. Set
$$
m(r)=(1,r_1,r_2,r_3)^\top,\qquad g(r)=1-\|r\|^2,
$$
and define the Hermitian block matrix
$$
\mathcal H(y)=\bigl[L_y(m_am_b\rho(r))\bigr]_{a,b=0}^3. \tag{1}
$$
Each block has size two and involves only moments through degree three.

**Theorem 1.** In these coordinates,
$$
K_3=\{y:y_0=1,\ \mathcal H(y)\succeq0\}.
$$
Thus $K_3$ is a spectrahedron in its intrinsic coordinates. No fourth moments or auxiliary moments are needed. Realification gives an equivalent $16\times16$ real symmetric LMI.

The polynomial certificate behind this statement is the following.

**Theorem 2.** Every real polynomial $p$ of degree at most three, nonnegative on $B^3$, has a representation
$$
p(r)=\kappa g(r)+\sum_jv_j(r)^*\rho(r)v_j(r),
\qquad \kappa\ge0,\quad v_j:\mathbb R^3\to\mathbb C^2\text{ affine}. \tag{2}
$$

The converse is immediate because $g\ge0$ and $\rho\succeq0$ on the ball. We prove (2) by treating polynomials with an interior zero and those with a boundary zero of vanishing gradient.

## A zero at the centre

We use this factorized form of Hildebrand's sphere representation [1, Corollary 3.4 and Theorem 4.1]: a cubic nonnegative on $S^2$, pulled back by $r_i=u^*\sigma_i u$ with $u\in\mathbb C^2$ unit, is a sum of squared moduli of holomorphic homogeneous binary cubics and of polynomials of bidegree $(2,1)$ in $(u,\bar u)$. This follows by factoring the positive semidefinite matrices of sizes four and six in that representation; its separability input is the $2\times3$ PPT theorem [2].

Every holomorphic binary cubic factors into three linear forms over $\mathbb C$. Conjugating one of those factors preserves its squared modulus and changes its bidegree to $(2,1)$. Thus all roots may be taken of that bidegree.

**Lemma 3.** If $p=p_2+p_3\ge0$ on the ball, with $p_i$ homogeneous of degree $i$, then
$$
p=\sum_jv_j^*\rho v_j
$$
with $v_j$ complex linear and without a constant term.

**Proof.** Apply the sphere representation. The space of bidegree-$(2,1)$ binary polynomials has complex dimension six and is spanned by
$$
(u^*\sigma_i u)u_a,\qquad i=1,2,3,\quad a=1,2.
$$
For example, writing $u=(a,b)^\top$, the products with $r_1,r_2$ span $a^2\bar b,ab\bar a,ab\bar b,b^2\bar a$; the products with $r_3$ supply $a^2\bar a,b^2\bar b$. Each root is therefore $v_j(r)^*u$ for a linear two-vector $v_j$. Since $uu^*=\rho(r)$ on the sphere, the squared modulus is $v_j^*\rho v_j$.

Both sides have only homogeneous parts of degrees two and three. Their equality on the sphere implies equality of the even and odd parts separately, and homogeneity extends each identity to all $r$. $\square$

A nonnegative polynomial vanishing at the centre has zero constant and linear terms, so Lemma 3 covers that case.

## Moving an interior zero

**Lemma 4.** If $p\ge0$ on $B^3$ and $p(r_0)=0$ for $\|r_0\|<1$, then $p=\sum_jv_j^*\rho v_j$ with affine $v_j$.

**Proof.** Homogenize $p$ to the cubic $F(s,r)=s^3p(r/s)$. It is nonnegative on the Lorentz cone $s\ge\|r\|$, identified with positive semidefinite Hermitian matrices by
$$
R(s,r)=\frac{sI+r\cdot\sigma}{2}.
$$
Choose $V=(I+r_0\cdot\sigma)^{1/2}$, so $V(I/2)V^*=R(1,r_0)$. Congruence by $V$ induces a real linear Lorentz-cone automorphism $\Phi$ taking $(1,0)$ to $(1,r_0)$. The polynomial $F'=F\circ\Phi$ has a zero at the interior point $(1,0)$, hence zero gradient there. Its $s^3$ and $s^2r_i$ terms vanish, leaving
$$
F'(s,r)=sp_2(r)+p_3(r).
$$
Lemma 3 and homogenization give $F'=\sum_jw_j(r)^*R(s,r)w_j(r)$ with linear $w_j$. For $(s',r')=\Phi^{-1}(s,r)$,
$$
R(s',r')=V^{-1}R(s,r)V^{-*}.
$$
Substitute to obtain
$$
F(s,r)=\sum_j\bigl(V^{-*}w_j(r')\bigr)^*R(s,r)\bigl(V^{-*}w_j(r')\bigr).
$$
The vectors are linear in $(s,r)$, and become affine on setting $s=1$. $\square$

The congruence preserves the degree of the matrix certificate. No additional linear multiplier has to be divided out.

## A tangent-plane factorization

**Lemma 5.** Let $Q(X,Y,U)$ be a nonnegative homogeneous quadratic and $F(X,Y,U)$ a nonnegative homogeneous quartic satisfying
$$
F(X,Y,0)=(X^2+Y^2)Q(X,Y,0).
$$
With $Z=X+iY$, there exist complex linear forms $L_j,D_j$ such that
$$
F=\sum_j|ZL_j+UD_j|^2,\qquad Q=\sum_j|L_j|^2. \tag{3}
$$

**Proof.** Hilbert's ternary-quartic theorem gives $F=\sum_k f_k^2$ with real homogeneous quadratic roots. On $U=0$, write the vector of roots as $AX^2+BXY+CY^2$. Comparing coefficients in the plane identity gives
$$
A\cdot B=C\cdot B,\qquad \|B\|^2=\|A-C\|^2.
$$
Thus $\alpha=(A-C)/2$ and $\beta=B/2$ are orthogonal with equal norm. Put $\gamma=(A+C)/2$. An orthogonal change of roots, after padding with zeros, makes $\alpha=he_1$, $\beta=he_2$ if $h>0$. Combining the first two roots into $f_1+if_2$, its plane restriction becomes
$$
hZ^2+(\gamma_1+i\gamma_2)|Z|^2,
$$
which is divisible by $Z$. The remaining plane roots are $\gamma_k|Z|^2$, also divisible by $Z$. If $h=0$, all roots have this latter form. Combining real squares into complex squared moduli preserves their sum.

Consequently $F=\sum_j|\widetilde f_j|^2$ with
$$
\widetilde f_j=ZL_j^0(X,Y)+UD_j^0(X,Y,U).
$$
Cancelling $|Z|^2$ on the plane gives $\sum_j|L_j^0|^2=Q(X,Y,0)$. Positivity of $Q$ extends this Gram representation: there are constants $a_j$, with additional zero roots allowed, such that $Q=\sum_j|L_j^0+Ua_j|^2$.

Explicitly, identify real and imaginary parts of the $L_j^0$ with a real matrix $T$. Write $Q=v^\top T^\top Tv+2Ub^\top v+cU^2$, $v=(X,Y)^\top$. Positivity gives $b\in\operatorname{range}T^\top$ and a solution $T^\top a=b$ with $\|a\|^2\le c$. An extra zero component supplies equality. Finally set $L_j=L_j^0+Ua_j$ and $D_j=D_j^0-Za_j$, proving (3). $\square$

## A boundary zero with vanishing gradient

**Lemma 6.** If $p\ge0$ on $B^3$ and both $p$ and its full gradient vanish at a boundary point, then $p=\sum_jv_j^*\rho v_j$ with affine $v_j$.

**Proof.** Rotate the zero to the north pole. Set $X=r_1$, $Y=r_2$, $U=1-r_3$, so
$$
g=2U-X^2-Y^2-U^2.
$$
The zero value and gradient give $p=Q+C$ with $Q,C$ homogeneous of degrees two and three in $(X,Y,U)$. For a direction with $U>0$, small positive multiples lie in the ball, so $Q\ge0$ in that half-space. Evenness and continuity give $Q\ge0$ everywhere.

The homogeneous quartic
$$
F=(X^2+Y^2+U^2)Q+2UC
$$
is also nonnegative. For $w=(X,Y,U)$ with $U>0$, its nonzero sphere intersection is $tw$ with $t=2U/\|w\|^2$. The inequality $p(tw)\ge0$ gives $F(w)\ge0$. Evenness and continuity cover the other directions. Moreover, $F(X,Y,0)=(X^2+Y^2)Q(X,Y,0)$.

Apply Lemma 5. Since $2Up=F+gQ$,
$$
2Up=\sum_j\bigl(|ZL_j+UD_j|^2+g|L_j|^2\bigr).
$$
Using $|Z|^2+g=U(2-U)$, expansion and polynomial cancellation give
$$
p=\frac12\sum_j\bigl((2-U)|L_j|^2+2\operatorname{Re}(ZL_j\overline{D_j})+U|D_j|^2\bigr).
$$
Equivalently,
$$
p=\sum_j\binom{L_j}{D_j}^{\!*}
\frac12\begin{pmatrix}2-U&\bar Z\\Z&U\end{pmatrix}
\binom{L_j}{D_j}.
$$
The middle matrix is $\rho(r)$, and the linear forms in $(X,Y,U)$ are affine in $r$. Proper Bloch rotations are implemented by unitary congruences, which preserve this certificate. All cancellations were polynomial identities, so the formula also holds at $U=0$. $\square$

## Exhausting the nonnegative cubic cone

**Proof of Theorem 2.** Define
$$
\kappa=\inf_{\|r\|<1}\frac{p(r)}{g(r)},\qquad q=p-\kappa g.
$$
We have $0\le\kappa\le p(0)$ and $q\ge0$ on the closed ball. There are interior points $r_k$ with $q(r_k)/g(r_k)\to0$. Pass to a subsequence with $r_k\to r_0$.

If $r_0$ is interior, then $q(r_0)=0$ and Lemma 4 applies. If $r_0$ lies on the boundary, continuity forces $q(r_0)=0$. Its tangential gradient vanishes, and its inward radial derivative is nonnegative. Suppose this derivative were $a=-\nabla q(r_0)\cdot r_0>0$. Uniformly for sphere points $n$ near $r_0$ and small $t>0$, continuity of the derivative and $q(n)\ge0$ give
$$
q((1-t)n)\ge(a/2)t,\qquad g((1-t)n)=2t-t^2\le2t.
$$
The ratio would be at least $a/4$, contradicting the chosen sequence. Thus the full gradient vanishes and Lemma 6 applies. In either case $q=\sum_jv_j^*\rho v_j$. Adding $\kappa g$ proves (2), including lower-degree and zero polynomials. $\square$

## Exactness of the moment test

**Proof of Theorem 1.** A probability measure on the ball gives $\mathcal H(y)\succeq0$, since the generating matrices $m(r)m(r)^\top\otimes\rho(r)$ are positive semidefinite.

Conversely, the matrix condition implies $L_y(g)\ge0$ by the identity
$$
g(r)=4\operatorname{Tr}\bigl((I-\rho(r))\rho(r)(I-\rho(r))\bigr). \tag{4}
$$
Indeed, $\rho(I-\rho)=gI/4$ and $\operatorname{Tr}(I-\rho)=1$. The columns of $2(I-\rho)$ express the right side as two affine-vector terms $v^*\rho v$. For any affine $v$ with coefficient vector $c\in\mathbb C^8$, equation (1) gives
$$
L_y(v^*\rho v)=c^*\mathcal H(y)c\ge0.
$$
Theorem 2 therefore makes $L_y$ nonnegative on every cubic nonnegative on the ball.

The normalized degree-three moment body is the convex hull of the compact set $(r^\alpha)_{|\alpha|\le3}$, $r\in B^3$, hence is compact. If $y_0=1$ lay outside it, separation would supply a cubic $p\ge0$ on the ball with $L_y(p)<0$. This is impossible. A finite atomic representing probability measure exists by Carathéodory's theorem, and produces the required convex combination of $\rho(r)^{\otimes3}$. $\square$

**Corollary 7.** Every cubic nonnegative on $B^3$ has a real SOS certificate
$$
p=\sigma_0+g\sigma_1,\qquad\deg\sigma_0\le4,\quad\deg\sigma_1\le2.
$$
Consequently, the ordinary order-two moment relaxation is exact for every cubic objective on $B^3$.

**Proof.** The identity $\rho-\rho^2=gI/4$ converts (2) into
$$
p=\sum_j\|\rho v_j\|^2+g\left(\kappa+\frac14\sum_j\|v_j\|^2\right).
$$
Real and imaginary parts turn squared complex moduli into real sums of squares, with the displayed degree bounds. For optimization, apply this certificate to the objective minus its minimum; a point attaining that minimum gives the reverse inequality. $\square$

## Scope

The result concerns three identical mixed qubits. Permutation invariance of an operator is different from support in the bosonic subspace; the coordinate argument uses the former. The external inputs are Hildebrand's sphere representation and Hilbert's ternary-quartic theorem. The remaining coordinate changes, factorizations, and degree estimates are supplied above. The proof does not give a comparable LMI for four or more copies.

## References

1. R. Hildebrand, “Semi-definite representations for sets of cubics on the 2-sphere,” *J. Optim. Theory Appl.* **195** (2022), 666–675. Corollary 3.4 and Theorem 4.1. [arXiv:2103.13270](https://arxiv.org/abs/2103.13270).
2. M. Horodecki, P. Horodecki, and R. Horodecki, “Separability of mixed states: necessary and sufficient conditions,” *Phys. Lett. A* **223** (1996), 1–8. [arXiv:quant-ph/9605038](https://arxiv.org/abs/quant-ph/9605038).
3. D. Hilbert, “Ueber die Darstellung definiter Formen als Summe von Formenquadraten,” *Math. Ann.* **32** (1888), 342–350. [doi:10.1007/BF01443605](https://doi.org/10.1007/BF01443605).
