---
title: Copositive $3 \times 3 \times 3$ tensors are not a spectrahedral shadow
date: 2026-10-03
description: The cone of copositive ternary cubics has no semidefinite lift, via an infinitesimal degeneration over the Puiseux field.
revised: '2026-12-17'
status: Edited research draft; not peer reviewed
abstract: The cone of homogeneous ternary cubics nonnegative on the nonnegative orthant has no finite semidefinite lift. We prove this using an explicit one-parameter family of copositive cubics. Over the real Puiseux field, every even-power substitution of the family fails to be a sum of squares. The obstruction follows from valuations and divisibility along an irreducible hypersurface. The criterion of Bodirsky, Kummer, and Thom then implies nonrepresentability. Over the real numbers, each fixed exponent fails on a sufficiently small positive parameter interval.
subtitle: AI-assisted research draft · revised 17 December 2026
---


## Introduction and main result

A symmetric order-three tensor on $\mathbb R^3$ is identified with a homogeneous cubic in three variables. It is *copositive* when the cubic is nonnegative on the nonnegative orthant. We study its ten-dimensional coefficient cone
$$
\mathcal C_{3,3}=\{f\in\mathbb R[X,Y,Z]_3:f(X,Y,Z)\ge0\text{ for }X,Y,Z\ge0\}.
$$
Here the subscript denotes homogeneous degree three. A *spectrahedral shadow* is a linear image of a set defined by a finite linear matrix inequality. Thus the absence of such a representation rules out every finite semidefinite lift, regardless of auxiliary dimension.

**Theorem 1.** The cone $\mathcal C_{3,3}$ is not a spectrahedral shadow. There is no integer $r\ge1$ such that $f(x^{2r},y^{2r},z^{2r})$ is a sum of squares for every $f\in\mathcal C_{3,3}$.

The proof uses the following consequence of [1, Theorem 3.15 and Remark 3.16]. If $S$ is a finite monomial support and its full cone of globally nonnegative polynomials is a spectrahedral shadow, then, over every real closed field $R$, each polynomial in that cone becomes a sum of squares after some common-variable power substitution. The exponent may initially depend on the polynomial. Consequently, a single polynomial over a real closed field that obstructs every exponent disproves representability.

Take $S_3=\{(a,b,c)\in\mathbb N^3:a+b+c=3\}$. The linear map
$$
f(X,Y,Z)\longmapsto f(x^2,y^2,z^2)
$$
identifies $\mathcal C_{3,3}$ with the full nonnegative cone supported in $2S_3$. We will construct the required obstruction over the real Puiseux field. This is stronger than testing finitely many powers, and does not require a fixed ordinary real cubic to fail at all powers.

## An explicit copositive degeneration

Put $L=2X-Y-Z$ and define
$$
\begin{aligned}
F_t={}&4XL^2+2tL\bigl(4X^2-4XY-(Y-Z)^2\bigr)\\
&-t^2(Y-Z)\bigl(12X^2-12XZ-5Y^2+2YZ+3Z^2\bigr)\\
&+t^3(4+t)Y(Y-Z)^2.
\end{aligned} \tag{1}
$$
Writing $F_t=F_0+tF_1+O(t^2)$ gives
$$
F_0=4XL^2,\qquad
F_1=2L\bigl(4X^2-4XY-(Y-Z)^2\bigr).
$$
Both vanish on $L=0$, whereas
$$
F_0(0,Y,Z)=0,\qquad F_1(0,Y,Z)=2(Y-Z)^2(Y+Z). \tag{2}
$$

**Lemma 2.** Over any ordered field, $F_t$ is nonnegative on the nonnegative orthant whenever $t\ge0$.

**Proof.** Direct expansion gives $\nabla F_t(1,1,1)=0$ and
$$
\begin{aligned}
F_t(0,Y,Z)&=t(Y-Z)^2\bigl[Y(t^3+4t^2+5t+2)+Z(3t+2)\bigr],\\
F_t(X,0,Z)&=(2X-Z)^2\bigl[4(1+t)X+t(2+3t)Z\bigr],\\
F_t(X,Y,0)&=(2X-(1+t)Y)^2\bigl[4(1+t)X+t(2+t)Y\bigr].
\end{aligned} \tag{3}
$$
Thus the cubic is nonnegative on the boundary of the orthant. Euler's identity also gives $F_t(1,1,1)=0$.

Rescale any nonzero orthant point into the simplex $\Delta=\{u\ge0:u_1+u_2+u_3=3\}$. A line through $v=(1,1,1)$ meets $\Delta$ in a segment parametrized by $a\le s\le b$ with $a<0<b$. Since both the value and the directional derivative vanish at $v$, the cubic along the line is $s^2(A+Bs)$. The endpoint values imply $A+Ba\ge0$ and $A+Bb\ge0$. Every intermediate value of the affine factor is a convex combination of these values, so the cubic is nonnegative throughout the segment. This proves nonnegativity on $\Delta$, and homogeneity proves it on the orthant. Every step uses only ordered-field operations. $\square$

For $t>0$, the boundary zeros include $(0,1,1)$, $(1,0,2)$, and $((1+t)/2,1,0)$. At $t=0$, the entire orthant slice $L=0$ consists of zeros. The proof exploits this change in the zero set.

## Valuations and divisibility

Let
$$
K=\bigcup_{N\ge1}\mathbb R((t^{1/N}))
$$
be the field of real formal Puiseux series, ordered by the first nonzero coefficient. It is real closed by the Newton–Puiseux theorem [2]. The series $t$ is positive and infinitesimal. For a series $a$, let $\operatorname{ord}(a)$ denote its lowest exponent, with $\operatorname{ord}(0)=+\infty$. For a polynomial over $K$, use the minimum order of its finitely many coefficients.

For finite sums of scalar or polynomial squares,
$$
\operatorname{ord}\left(\sum_j a_j^2\right)=2\min_j\operatorname{ord}(a_j). \tag{4}
$$
Indeed, the coefficient at the lowest possible order is a nonzero sum of squares over $\mathbb R$, respectively over $\mathbb R[x,y,z]$. Such a sum cannot cancel.

**Lemma 3.** For every integer $m\ge1$, the polynomial
$$
H_m=2x^m-y^m-z^m
$$
is irreducible over $\mathbb C$. If $m$ is even and a real polynomial $q$ vanishes on all real zeros of $H_m$, then $H_m$ divides $q$.

**Proof.** Choose $\zeta\in\mathbb C$ with $\zeta^m=-1$. The prime $y-\zeta z$ divides $y^m+z^m$ exactly once. Eisenstein's criterion in $\mathbb C[y,z][x]$, followed by Gauss's lemma, proves irreducibility.

Divide $q=H_mA+B$ with $\deg_xB<m$. If $B\ne0$, irreducibility gives coprimality in $\mathbb R(y,z)[x]$. Clearing denominators in a Bézout identity yields
$$
UH_m+VB=D(y,z),\qquad D\in\mathbb R[y,z]\setminus\{0\}.
$$
For each real $y,z>0$, take $x=((y^m+z^m)/2)^{1/m}>0$. At this point $H_m=q=B=0$, hence $D(y,z)=0$ on an open set. This is impossible for a nonzero polynomial. Therefore $B=0$. $\square$

## Failure of every even power over the Puiseux field

**Proposition 4.** For each integer $r\ge1$,
$$
F_t(x^{2r},y^{2r},z^{2r})\notin\operatorname{SOS}(K[x,y,z]).
$$

**Proof.** Fix $m=2r$, write $H=H_m$, and set $G_t=F_t(x^m,y^m,z^m)$. Equation (1) implies
$$
G_t=4x^mH^2+tHA_m+O(t^2)
$$
for a real polynomial $A_m$. Suppose $G_t=\sum_jQ_j^2$ over $K$. With a common denominator for the finitely many series coefficients, expand
$$
Q_j=\sum_{\alpha\in(1/N)\mathbb Z}t^\alpha q_{j,\alpha}(x,y,z).
$$
The exponents are bounded below. No boundedness of the roots as $t\to0$ is assumed.

At any real point $P$ with $H(P)=0$, we have $\operatorname{ord}G_t(P)\ge2$. Equation (4) gives $\operatorname{ord}Q_j(P)\ge1$, so $q_{j,\alpha}(P)=0$ for every $\alpha<1$. Lemma 3 therefore implies
$$
H\mid q_{j,\alpha}\qquad(\alpha<1). \tag{5}
$$
On the other hand, restrict to $x=0$. By (2),
$$
G_t(0,y,z)=tE(y,z)+O(t^2),\qquad
E=2(y^m-z^m)^2(y^m+z^m)\ne0.
$$
The polynomial order is exactly one. Equation (4) gives $\operatorname{ord}Q_j(0,y,z)\ge1/2$. Comparing the coefficient of $t$ gives
$$
E=\sum_jq_{j,1/2}(0,y,z)^2. \tag{6}
$$
Enlarge the common exponent denominator if needed; a missing coefficient contributes zero. There are no contributions from smaller exponents on this plane.

By (5), every root on the right of (6) is divisible by $H(0,y,z)=-(y^m+z^m)$. Thus $(y^m+z^m)^2$ divides $E$. But $y^m+z^m$ and $y^m-z^m$ are coprime: a common divisor would divide both $2y^m$ and $2z^m$. The polynomial $E$ has only one factor $y^m+z^m$, a contradiction. $\square$

## Nonrepresentability and real parameter intervals

**Proof of Theorem 1.** Lemma 2 shows that $F_t$ is copositive over $K$. Hence $p(x,y,z)=F_t(x^2,y^2,z^2)$ belongs to the nonnegative cone with support $2S_3$ over that real closed field. Proposition 4 excludes an SOS representation of $p(x^d,y^d,z^d)$ for every integer $d\ge1$. The necessary condition in [1, Theorem 3.15] therefore fails, and $\mathcal C_{3,3}$ is not a spectrahedral shadow.

If a uniform real exponent $r$ worked for all copositive cubics, a positive semidefinite Gram matrix for $f(x^{2r},y^{2r},z^{2r})$, with linear coefficient matching, would give a finite semidefinite lift of $\mathcal C_{3,3}$. This contradicts the preceding conclusion. $\square$

**Corollary 5.** For every integer $r\ge1$, there exists $\delta_r>0$ such that
$$
0<t<\delta_r\quad\Longrightarrow\quad
F_t(x^{2r},y^{2r},z^{2r})\notin\operatorname{SOS}(\mathbb R[x,y,z]).
$$

**Proof.** For fixed $r$, SOS membership is a first-order condition in $t$: use a Gram matrix on the degree-$3r$ monomials, impose positive semidefiniteness by principal minors, and match coefficients. Homogeneous roots suffice because lowest- and highest-degree squares cannot cancel. The set of positive SOS parameters is therefore semialgebraic.

If it accumulated at zero, its one-dimensional semialgebraic structure would give an interval $(0,\delta)$ of SOS parameters. Real-closed-field transfer would make the same assertion true over $K$. Its infinitesimal $t$ belongs to that interval, contradicting Proposition 4. $\square$

**Corollary 6.** The cone of copositive homogeneous cubics in $n$ variables is not a spectrahedral shadow for every $n\ge3$.

**Proof.** The section of cubics depending only on the first three variables is $\mathcal C_{3,3}$. Linear sections preserve spectrahedral-shadow representability. $\square$

The same conclusion holds for nonsymmetric order-three tensors: copositivity depends only on symmetrization, and the symmetric tensors form a linear section.

## Scope of the obstruction

The real-parameter conclusion has quantifiers $\forall r\,\exists\delta_r\,\forall t\in(0,\delta_r)$. No explicit bound on $\delta_r$ is obtained. The argument does not assert the existence of one positive real parameter that defeats every exponent. In particular, it does not decide whether each individual real copositive cubic eventually becomes SOS under some even-power substitution.

There is also no conflict with semidefinite descriptions of special faces. Each $F_t$ has a stationary zero at $(1,1,1)$. For cubics with this prescribed zero, orthant nonnegativity reduces, by the line argument in Lemma 2, to nonnegativity of the three binary edge cubics. Those edge conditions have finite semidefinite representations. The BKT criterion concerns the full cone with a specified monomial support; it does not impose the same power-substitution representation on every face.

## References

1. M. Bodirsky, M. Kummer, and A. Thom, “Spectrahedral shadows and completely positive maps on real closed fields,” *J. Eur. Math. Soc.* **28** (2026), 2233–2259. Theorem 3.15 and Remarks 3.16–3.17. [doi:10.4171/JEMS/1509](https://doi.org/10.4171/JEMS/1509).
2. S. Basu, R. Pollack, and M.-F. Roy, *Algorithms in Real Algebraic Geometry*, second edition, Springer, 2006. Theorem 2.91.
