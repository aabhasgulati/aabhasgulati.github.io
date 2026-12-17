---
title: Completely positive rank is not multiplicative under Kronecker products
date: 2026-12-17
model: ChatGPT
description: Explicit $A \in \mathcal{CP}_4$, $B \in \mathcal{CP}_2$ with cp-ranks 4 and 2 but $\operatorname{cpr}(A \otimes B) = 7$
revised: '2026-12-17'
status: Edited research draft; not peer reviewed
abstract: Completely positive rank is submultiplicative under Kronecker products, but equality need not hold. We exhibit matrices of orders four and two with cp-ranks four and two whose Kronecker product has cp-rank exactly seven. An explicit nonnegative factor proves the upper bound. The matching lower bound follows from the kernel, a zero block, and a rank constraint on two positive semidefinite block matrices. A direct sum gives a single matrix whose tensor square has strictly submultiplicative cp-rank, and whose asymptotic cp-rank is strictly smaller than its cp-rank.
subtitle: AI-assisted research draft · revised 17 December 2026
---


## Introduction

A real symmetric matrix $M$ is *completely positive* if it admits a factorization
$$
M=UU^\top,\qquad U\in\mathbb R_{\ge0}^{n\times r}.
$$
The least possible number of columns $r$ is its completely positive rank, denoted $\operatorname{cpr}(M)$; we set $\operatorname{cpr}(0)=0$ and write $\mathcal{CP}_n$ for the cone of completely positive matrices of order $n$. Background on this cone and its factorizations can be found in [1,2].

Tensoring two nonnegative factors gives
$$
\operatorname{rank}(A)\operatorname{rank}(B)
\le \operatorname{cpr}(A\otimes B)
\le \operatorname{cpr}(A)\operatorname{cpr}(B).
$$
Thus equality holds whenever both factors have cp-rank equal to ordinary rank. The example below shows that equality can fail as soon as one factor has a gap between these ranks.

**Theorem 1 (strict submultiplicativity).** Let
$$
A=\begin{pmatrix}6&3&3&0\\3&5&1&3\\3&1&5&3\\0&3&3&6\end{pmatrix},
\qquad B=\begin{pmatrix}9&7\\7&9\end{pmatrix}.
$$
Then
$$
\operatorname{cpr}(A)=4,\qquad
\operatorname{cpr}(B)=2,\qquad
\operatorname{cpr}(A\otimes B)=7.
$$

The proof is exact: it requires neither optimization software nor a numerical factorization. The lower bound uses the entries of $B$, as well as the zero pattern of $A$.

## The individual factors

**Lemma 2.** The matrices in Theorem 1 have cp-ranks four and two.

**Proof.** The nonnegative factors
$$
U=\begin{pmatrix}
\sqrt3&\sqrt3&0&0\\
\sqrt3&0&\sqrt2&0\\
0&\sqrt3&1/\sqrt2&\sqrt{3/2}\\
0&0&3/\sqrt2&\sqrt{3/2}
\end{pmatrix},\qquad
V=\begin{pmatrix}3&0\\7/3&4\sqrt2/3\end{pmatrix}
$$
satisfy $UU^\top=A$ and $VV^\top=B$. Since $\det B=32$, ordinary rank proves that $\operatorname{cpr}(B)=2$.

Suppose $A=WW^\top$ for a nonnegative matrix with three columns, adding zero columns if necessary. Write $w_i$ for its rows. Because $w_1\cdot w_4=0$, their nonempty supports are disjoint. At least one of these rows has just one nonzero coordinate. If that row is $w_1$, its nonzero entry is $\sqrt6$, and the corresponding entries of $w_2,w_3$ both equal $3/\sqrt6$. This forces
$$
A_{23}=w_2\cdot w_3\ge 9/6>1,
$$
a contradiction. The same argument applies to $w_4$, using $A_{42}=A_{43}=3$. Hence $\operatorname{cpr}(A)=4$. $\square$

## An exact seven-column factor

Define
$$
\begin{aligned}
\xi&=\frac{\sqrt{188+8\sqrt{46}}}{3},&
\eta&=\frac{\sqrt{188-8\sqrt{46}}}{3},\\
\zeta&=\frac{\sqrt{55+8\sqrt{46}}}{3},&
\omega&=\frac{\sqrt{55-8\sqrt{46}}}{3}.
\end{aligned}
$$
All four numbers are positive, and
$$
\xi\eta=20,\qquad \zeta\omega=1,\qquad
\xi^2+\omega^2=\eta^2+\zeta^2=27. \tag{1}
$$
In the coordinate order $(1,1),(1,2),(2,1),(2,2),(3,1),(3,2),(4,1),(4,2)$, put
$$
F=\begin{pmatrix}
5&5&2&0&0&0&0\\
3&3&6&0&0&0&0\\
4&1&1&\xi&0&0&\omega\\
3&0&3&\eta&\zeta&0&0\\
1&4&1&0&\omega&\xi&0\\
0&3&3&0&0&\eta&\zeta\\
0&0&0&\xi&\omega&\xi&\omega\\
0&0&0&\eta&\zeta&\eta&\zeta
\end{pmatrix}.
$$

**Proposition 3.** $FF^\top=A\otimes B$. In particular, $\operatorname{cpr}(A\otimes B)\le7$.

**Proof.** Let $F_L$ consist of the first three columns of $F$, and write the remaining four columns as $EQ$, where
$$
E=\begin{pmatrix}
0&0&0&0\\0&0&0&0\\1&0&0&0\\0&1&0&0\\
0&0&1&0\\0&0&0&1\\1&0&1&0\\0&1&0&1
\end{pmatrix},\quad
Q=\begin{pmatrix}\xi&0&0&\omega\\\eta&\zeta&0&0\\0&\omega&\xi&0\\0&0&\eta&\zeta\end{pmatrix}.
$$
Equation (1) gives
$$
QQ^\top=R:=\begin{pmatrix}27&20&0&1\\20&27&1&0\\0&1&27&20\\1&0&20&27\end{pmatrix}.
$$
Integer matrix multiplication gives $A\otimes B-F_LF_L^\top=ERE^\top$. Therefore
$$
FF^\top=F_LF_L^\top+EQQ^\top E^\top=A\otimes B.
$$
For example, the radical identities in (1) follow from $188^2-64\cdot46=32400$ and $55^2-64\cdot46=81$, with positivity fixing the signs. $\square$

## Why six columns are impossible

**Proposition 4.** Every nonnegative Gram factor of $A\otimes B$ has at least seven columns.

**Proof.** The vector $z=(1,-1,-1,1)^\top$ lies in $\ker A$. Consider any factorization
$$
A\otimes B=\sum_{j=1}^r v_jv_j^\top,
\qquad v_j=(v_j^1,v_j^2,v_j^3,v_j^4),\quad v_j^i\in\mathbb R^2_{\ge0},
$$
with all $v_j$ nonzero. The kernel vectors $z\otimes e_a$, $a=1,2$, give
$$
v_j^1+v_j^4=v_j^2+v_j^3. \tag{2}
$$
Indeed, the quadratic form evaluated on either kernel vector is a sum of real squares, so each square vanishes.

The $(1,4)$ block is zero. Its nonnegative summands $v_j^1(v_j^4)^\top$ must therefore vanish individually. Together with (2), this shows that each factor has exactly one of the forms
$$
L(x,y)=(x+y,x,y,0),\qquad
R(x,y)=(0,x,y,x+y),\qquad x,y\ge0.
$$
A nonzero factor cannot belong to both types. Let $r_L,r_R$ be their numbers and form
$$
S=\sum_L\binom{x}{y}\binom{x}{y}^{\!\top},\qquad
T=\sum_R\binom{x}{y}\binom{x}{y}^{\!\top}.
$$
Then $r_L\ge\operatorname{rank}S$ and $r_R\ge\operatorname{rank}T$. Matching blocks of $A\otimes B$ gives
$$
S=\begin{pmatrix}3B-X&X\\X&3B-X\end{pmatrix},\qquad
T=\begin{pmatrix}2B+X&B-X\\B-X&2B+X\end{pmatrix}, \tag{3}
$$
where $X=X^\top$ and $0\le X\le B$ entrywise. To see the symmetry, first define $X=\sum_Lxy^\top$. The $(1,2)$ and $(1,3)$ block equations force $X$ to be symmetric. The total $(2,3)$ block is $B$, so the type-$R$ cross block equals $B-X$.

The orthogonal sum-and-difference change of variables diagonalizes (3), giving
$$
\begin{aligned}
\operatorname{rank}S&=2+\operatorname{rank}(3B-2X),\\
\operatorname{rank}T&=2+\operatorname{rank}(B+2X).
\end{aligned} \tag{4}
$$
Both last matrices are positive semidefinite and have strictly positive entries. Thus each has rank at least one, so $r\ge6$.

If $r\le6$, equality must hold throughout (4). Consequently
$$
H:=3B-2X=hh^\top,\qquad K:=B+2X=kk^\top
$$
for vectors $h,k\ge0$. Moreover,
$$
H+K=4B,\qquad 9\le H_{ii},K_{ii}\le27.
$$
Write $h_i=6\cos\theta_i$ and $k_i=6\sin\theta_i$. The diagonal bounds imply $\pi/6\le\theta_i\le\pi/3$. The off-diagonal entry then gives the contradiction
$$
28=h_1h_2+k_1k_2
=36\cos(\theta_1-\theta_2)
\ge18\sqrt3>28.
$$
Hence $r\ge7$. Combined with Proposition 3 and Lemma 2, this proves Theorem 1. $\square$

## A single matrix with a strict tensor-square inequality

**Lemma 5 (direct sums).** For completely positive $M,N$,
$$
\operatorname{cpr}(M\oplus N)=\operatorname{cpr}(M)+\operatorname{cpr}(N).
$$

**Proof.** Block-diagonal factors prove the upper bound. In any nonnegative decomposition, write a factor vector as $(x_j,y_j)$. The zero off-diagonal block gives $\sum_jx_jy_j^\top=0$. Each summand is nonnegative, so each nonzero factor belongs to just one block. The two blocks therefore require at least their individual cp-ranks. $\square$

**Corollary 6.** For $C=A\oplus B$,
$$
\operatorname{cpr}(C)=6,\qquad
\operatorname{cpr}(C^{\otimes2})\le34<36.
$$

**Proof.** Up to simultaneous permutation of rows and columns,
$$
C^{\otimes2}=(A\otimes A)\oplus(A\otimes B)\oplus(B\otimes A)\oplus(B\otimes B).
$$
Apply Lemma 5, Theorem 1, and submultiplicativity to obtain $16+7+7+4=34$. $\square$

For nonzero $M\in\mathcal{CP}_n$, subadditivity of $\log\operatorname{cpr}(M^{\otimes k})$ implies, by Fekete's lemma, that
$$
\widetilde{\operatorname{cpr}}(M)
:=\lim_{k\to\infty}\operatorname{cpr}(M^{\otimes k})^{1/k}
=\inf_{k\ge1}\operatorname{cpr}(M^{\otimes k})^{1/k}.
$$
Since $\operatorname{rank}A=3$ and $\operatorname{rank}B=2$, the example satisfies
$$
5=\operatorname{rank}C\le\widetilde{\operatorname{cpr}}(C)
\le\sqrt{34}<6=\operatorname{cpr}(C).
$$
The value of the regularized rank between these bounds is undetermined here.

## Support graphs and Shannon capacity

For a completely positive matrix $M$ with positive diagonal, let $G_M$ join distinct indices $i,j$ precisely when $M_{ij}>0$. Positivity of the diagonal implies
$$
G_{M\otimes N}=G_M\boxtimes G_N,
$$
where $\boxtimes$ is the strong graph product.

A precise capacity connection comes from the quantity
$$
q(M)=\max\{r: XMX^\top=I_r\text{ for some }X\ge0\}.
$$
In fact $q(M)=\alpha(G_M)$. An independent set selects a positive diagonal principal submatrix, which can be rescaled to the identity. Conversely, select one positive coordinate in each row of a feasible $X$. Vanishing off-diagonal entries of $XMX^\top$, together with nonnegativity and the positive diagonal of $M$, force the selected coordinates to be distinct and nonadjacent. Hence
$$
\lim_{k\to\infty}q(M^{\otimes k})^{1/k}=\Theta(G_M),
$$
the Shannon capacity; see [3] for its asymptotic spectral context.

Here $G_A$ is $K_4$ with the edge $14$ removed and $G_B=K_2$. These support graphs explain the product structure, but do not establish the rank gap: Proposition 4 also uses $B_{11}=B_{22}=9$ and $B_{12}=7$. Moreover,
$$
\Theta(G_M)\le\operatorname{rank}M\le\widetilde{\operatorname{cpr}}(M),
$$
so the capacity lower bound does not improve the ordinary-rank bound for this example.

## Further questions

The example leaves open the exact asymptotic cp-rank of $C$, the largest possible multiplicative gap, and whether smaller orders admit an equally explicit witness. Any comparison with other nonnegative factorization ranks requires a separate argument, since their admissible factorizations differ.

## References

1. A. Berman and N. Shaked-Monderer, *Completely Positive Matrices*, World Scientific, 2003. [doi:10.1142/5273](https://doi.org/10.1142/5273).
2. N. Shaked-Monderer, I. M. Bomze, F. Jarre, and W. Schachinger, “On the cp-rank and minimal cp factorizations of a completely positive matrix,” *SIAM J. Matrix Anal. Appl.* **34** (2013), 355–368. [doi:10.1137/120885759](https://doi.org/10.1137/120885759).
3. J. Zuiddam, “The asymptotic spectrum of graphs and the Shannon capacity,” *Combinatorica* **39** (2019), 1173–1184. [arXiv:1807.00169](https://arxiv.org/abs/1807.00169).
