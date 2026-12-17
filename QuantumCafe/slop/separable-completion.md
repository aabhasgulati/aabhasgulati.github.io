---
title: Completion problems for separable quantum states
date: 2026-11-22
model: Claude
description: When does partial data, all of whose fully specified pieces are separable, always have a separable completion?
revised: '2026-12-17'
status: Edited research draft; not peer reviewed
abstract: 'We study three completion problems for separable quantum states: extending reduced states on overlapping sets of parties, completing principal compressions on rectangles of a product basis, and completing pairwise completely positive pairs in the diagonal-unitary-invariant sector. For reduced states, universal extension is possible exactly for acyclic marginal hypergraphs whose repeated parties are classical. For rectangular compressions, we prove exact criteria for two rectangles, linear families, and strong-product graph patterns, together with a general constructive sufficient condition. For pairwise completely positive pairs, the completable graphs are exactly the block graphs; the PPT analogue instead requires chordality. The general rectangle characterization remains a conjecture.'
subtitle: AI-assisted research draft · revised 17 December 2026
---


## Introduction and organization

Classical matrix completion asks when every locally admissible partial matrix has a global completion in a specified cone. Positive semidefinite completion is governed by chordal graphs [1], while completely positive completion is governed by block graphs [2]. For separable quantum states, the answer depends on what the partial data represent.

Navascués, Baccari, and Acín [7] study the entanglement marginal problem through convergent semidefinite hierarchies. Here the question is structural: which patterns allow every locally consistent admissible datum to extend? The witness formulation also connects with sparse positive semidefinite decompositions [8].

This paper distinguishes three settings. Reduced states are related by partial trace; rectangular principal compressions are related by restriction to local coordinate subspaces; diagonal-unitary-invariant states are represented by a pair of matrices. These operations produce different completion problems and different graph criteria.

The main results are as follows.

| Data | Exact criterion for universal completion |
|---|---|
| Reduced states with classical and quantum parties | Acyclic hypergraph; each quantum party appears at most once |
| Two rectangular compressions | Disjoint; one shared cell; or an allowed one-dimensional overlap |
| Rectangles sharing at most one cell pairwise | Forests in both row and column incidence graphs, plus the box condition |
| Strong-product graph pattern | Both factors cluster graphs; or one edgeless and the other chordal |
| Pairwise completely positive pairs | Block graphs |
| PPT pairs in the same invariant sector | Chordal graphs |

For arbitrary rectangle families, an explicit gluing order gives a sufficient condition. Necessity remains open. Numerical evidence reported in the source notes is not used as a proof of that conjecture.

## Conventions

All spaces are finite-dimensional and complex unless stated otherwise. States are positive semidefinite and may be unnormalized; trace-one normalization is imposed only when needed. The separable cone is
$$
\operatorname{SEP}_{m,n}
=\operatorname{cone}\{(x\otimes y)(x\otimes y)^*:x\in\mathbb C^m,y\in\mathbb C^n\}.
$$
A *cell* is an index $(i,k)$ of the product basis. A *rectangle* is $R=I\times J$, with both factors nonempty. It is *thin* if one factor is a singleton. For a state $\rho$, $\rho[R]$ denotes its principal compression to $\mathbb C^I\otimes\mathbb C^J$. On a thin rectangle, separability is simply positive semidefiniteness.

We use that rectangular compression, zero-padding, partial trace, and local dephasing preserve separability. We also use the range property: if $\rho=\sum_cv_cv_c^*$, then every $v_c$ lies in $\operatorname{ran}\rho$. It follows by evaluating the identity on $\ker\rho$.

A hypergraph is *reduced* if no edge contains another, *conformal* if every clique of its primal graph lies in an edge, and *acyclic* if it is conformal with chordal primal graph. Equivalently, it admits a running-intersection order: each new edge meets the union of earlier edges inside a single earlier edge [4]. A *block graph* is a chordal graph whose maximal cliques meet pairwise in at most one vertex. A *cluster graph* is a disjoint union of cliques.

## Reduced states: classical separators are necessary

Let $V=C\sqcup Q$ be a set of parties, each of dimension at least two, with a chosen basis. Parties in $C$ are required to be classical, meaning that the states are unchanged by local dephasing in those bases. Let $\mathcal H$ be a reduced hypergraph on $V$. A locally consistent family $(\rho_e)_{e\in\mathcal H}$ has equal reduced states on every overlap, including equal traces.

**Theorem 1.** The following statements are equivalent:

1. Every locally consistent family has a global state extension.
2. Every such family of fully separable states has a fully separable extension.
3. Every such family of fully separable states has a state extension.
4. $\mathcal H$ is acyclic and every quantum party belongs to at most one edge.

**Proof.** Assume condition 4 and choose a running-intersection order. Every separator $S$ consists of classical parties. If a previously constructed state and the next marginal have decompositions
$$
\tau=\sum_b|b\rangle\langle b|\otimes\alpha_b,\qquad
\rho=\sum_b|b\rangle\langle b|\otimes\gamma_b,
\quad\operatorname{Tr}\alpha_b=\operatorname{Tr}\gamma_b=\pi(b),
$$
then
$$
\widehat\tau=\sum_{\pi(b)>0}\pi(b)^{-1}|b\rangle\langle b|
\otimes\alpha_b\otimes\gamma_b \tag{1}
$$
has both required reductions. Zero-weight blocks vanish. Induction constructs the extension. Conditioning on classical coordinates preserves full separability, so (1) also constructs a fully separable extension when all data are fully separable. The common zero-trace case gives the zero state.

Conversely, universal extension even for diagonal states requires acyclicity by the classical marginal theorem of Vorob'ev [3,4]. Suppose the hypergraph is acyclic but a quantum party $B$ lies in two distinct edges $e,f$. There are $a\in e\setminus f$ and $c\in f\setminus e$ not adjacent in the primal graph: otherwise $e\cup f$ would be a clique contained in an edge, contradicting reducedness and conformality.

On qubit subspaces define
$$
\omega_{aB}=\tfrac12(|00\rangle\langle00|+|11\rangle\langle11|),
$$
$$
\omega_{Bc}=\tfrac12(|+\rangle\langle+|\otimes|0\rangle\langle0|
+|-\rangle\langle-|\otimes|1\rangle\langle1|).
$$
Both are separable and have $B$ marginal $I/2$. They have no common state extension. Indeed, the first reduction forces support on $\operatorname{span}\{|00\rangle,|11\rangle\}$ on $aB$. Tracing out $a$ would make the $Bc$ reduction block diagonal in the computational basis of $B$, whereas the displayed $\omega_{Bc}$ has off-diagonal block $Z/4\ne0$.

No hyperedge contains both $a,c$. Assign to every edge the corresponding reduction of these consistent pair and singleton data on $\{a,B,c\}$, tensoring pure zero states on other parties. This gives a locally consistent fully separable family, classical except possibly at $B$, with no extension. Thus statement 3 forces condition 4. The remaining implications are immediate. $\square$

When every party is quantum, universal extension therefore requires disjoint hyperedges. The counterexamples have no positive extension at all, so the same criterion holds for classes between fully separable states and all states, including PPT states.

## Rectangular compressions and three gluing lemmas

A *rectangle family* $\mathcal R$ is a finite collection of rectangles, none containing another. Its partial data consist of $\sigma_R\in\operatorname{SEP}(R)$ agreeing on all nonempty intersections. The family is *completable* if every such datum has $\rho\in\operatorname{SEP}_{m,n}$ with $\rho[R]=\sigma_R$.

Cells outside all rectangles have unspecified diagonal entries. This convention matters: completing an L-shaped family may require a positive diagonal at the missing corner.

**Lemma 2 (restriction).** Completability passes to a subgrid after replacing the restricted rectangles by their nonempty inclusion-maximal members.

**Proof.** Extend data from the subgrid to each original rectangle by zero-padding its specified restriction. Consistency makes this independent of the containing maximal restricted rectangle. Restrict any completion back to the subgrid. $\square$

**Lemma 3 (gluing).** Let $B=P\times Q$, $R=I\times J$, and suppose $\rho'\in\operatorname{SEP}(B)$ and $\sigma\in\operatorname{SEP}(R)$ agree on $O=B\cap R$. They have a common separable extension if:

1. $O$ is empty;
2. $O$ is one cell;
3. $O$ lies in a line containing all of $B$ or all of $R$.

**Proof.** For empty overlap, add the zero-padded states. For a single cell $(i,k)$, write
$$
\rho'=\sum_a(x_a\otimes y_a)(x_a\otimes y_a)^*,\qquad
\sigma=\sum_b(u_b\otimes z_b)(u_b\otimes z_b)^*.
$$
Let $\alpha$ be their common diagonal value at that cell. If $\alpha=0$, zero-padding and adding again works. Otherwise define vectors on the unions of the local index sets by
$$
x_{ab}(j)=\begin{cases}u_b(i)x_a(j),&j\in P,\\x_a(i)u_b(j),&j\in I,\end{cases}
$$
$$
y_{ab}(\ell)=\begin{cases}z_b(k)y_a(\ell),&\ell\in Q,\\y_a(k)z_b(\ell),&\ell\in J.\end{cases}
$$
The prescriptions agree on the overlaps. The state
$$
\rho=\alpha^{-1}\sum_{a,b}(x_{ab}\otimes y_{ab})(x_{ab}\otimes y_{ab})^* \tag{2}
$$
restricts to $\rho'$ and $\sigma$, because the squared overlap coefficients sum to $\alpha$ on both sides.

For the line case, suppose $R=\{i\}\times J$. The $i$th diagonal block $T=\sum_a|x_a(i)|^2y_ay_a^*$ of $\rho'$ agrees with the PSD matrix $\sigma$ on $Q\cap J$. Two overlapping PSD blocks have a common PSD extension $G$ by [1]. Relative to new columns and old columns, it has the form
$$
G=\begin{pmatrix}LTL^*+N&LT\\TL^*&T\end{pmatrix},\qquad N\succeq0.
$$
This follows from the Schur-complement range condition, including singular $T$. Replace each $y_a$ by $\widehat y_a=(Ly_a,y_a)$ and add $e_ie_i^*\otimes(N\oplus0)$. The resulting separable state has the two required restrictions. The other orientations follow by symmetry. $\square$

Let $\Gamma(\mathcal R)$ be the intersection graph of rectangles. For a collection $\mathcal K$, put
$$
\operatorname{box}(\mathcal K)=
\left(\bigcup_{R\in\mathcal K}I_R\right)\times
\left(\bigcup_{R\in\mathcal K}J_R\right).
$$

**Lemma 4 (rigidity).** Suppose $\Gamma(\mathcal K)$ is connected and its data are consistent rank-one product projectors $(p_R\otimes q_R)(p_R\otimes q_R)^*$ with no zero local entries. In any separable completion, each product summand is either zero on every rectangle or nonzero on every rectangle, with local restrictions proportional to $p_R,q_R$. At least one summand has the second property. Consequently the completion has positive diagonal throughout $\operatorname{box}(\mathcal K)$.

**Proof.** The range property forces each restricted product vector into the corresponding one-dimensional product span. If it is nonzero on one rectangle, it is nonzero at every cell there, hence on each intersecting rectangle. Connectivity propagates this property. A nonzero datum requires such a summand, whose two local vectors have no zeros on the unions of rows and columns. $\square$

**Theorem 5 (component reduction).** A family is completable exactly when every connected component is completable and the following *box condition* holds: the box of one component contains no cell of a rectangle in another component.

**Proof.** To force the box condition, assign all-ones product projectors on one component and zero data on all others. Lemma 4 forces positive diagonal on its box. Necessity for individual components follows by extending their data by zero. Conversely, complete each component inside its box, zero-pad, and add. The box condition prevents any summand from changing another component's specified data. $\square$

## Two obstructions and the two-rectangle theorem

Write $X=\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$ and $Z=\operatorname{diag}(1,-1)$.

**Proposition 6 (path times edge).** The two rectangles $\{1,2\}\times\{1,2\}$ and $\{2,3\}\times\{1,2\}$ are not universally completable, even for PPT completions.

**Proof.** Prescribe, in row-block form,
$$
\sigma_1=\tfrac12\begin{pmatrix}I&Z\\Z&I\end{pmatrix},\qquad
\sigma_2=\tfrac12\begin{pmatrix}I&X\\X&I\end{pmatrix}.
$$
Both are separable by using the eigenvectors of $Z$ and $X$, respectively. A PSD completion has form
$$
\tfrac12\begin{pmatrix}I&Z&C\\Z&I&X\\C^*&X&I\end{pmatrix}.
$$
The Schur complement of the middle block is $\tfrac12\bigl(\begin{smallmatrix}0&C-ZX\\C^*-XZ&0\end{smallmatrix}\bigr)$, so positivity forces $C=ZX$. The resulting matrix is PSD, since it is the Gram matrix of the blocks $Z,I,X$. Partial transpose changes $C$ to $XZ$, yielding the same Schur complement with nonzero off-diagonal block $XZ-ZX$. Hence the unique PSD completion is not PPT. $\square$

**Proposition 7 (cross).** The rectangles $R_1=\{1,2\}\times\{1,2,3\}$ and $R_2=\{1,2,3\}\times\{1,2\}$ are not universally separably completable.

**Proof.** For $a=0,1,2$, put
$$
t_a=(\cos(a\pi/3),\sin(a\pi/3))^\top,\qquad
 t'_a=(-\sin(a\pi/3),\cos(a\pi/3))^\top.
$$
The six directions are pairwise nonparallel, and
$$
\sum_a(t_at_a^\top)^{\otimes2}=\sum_a(t'_a(t'_a)^\top)^{\otimes2}.
$$
Let $y_a=(t_a,\eta_a)$, $u_a=(t'_a,\eta_a)$ with $(\eta_0,\eta_1,\eta_2)=(1,0,0)$. Both triples are linearly independent. The states
$$
\sigma_1=\sum_a t_at_a^\top\otimes y_ay_a^\top,\qquad
\sigma_2=\sum_a u_au_a^\top\otimes t'_a(t'_a)^\top
$$
agree on the central $2\times2$ rectangle.

The only product vectors in $\operatorname{ran}\sigma_1$ are multiples of $t_a\otimes y_a$. Indeed, a linear combination has coefficient matrix $[t_0\ t_1\ t_2]\operatorname{diag}(c)[y_0\ y_1\ y_2]^\top$, whose rank is one only when exactly one $c_a$ is nonzero. The analogous statement holds for $\sigma_2$. Any product summand of a completion that is nonzero on the overlap would therefore restrict both to a multiple of $t_a\otimes t_a$ and to a multiple of $t'_b\otimes t'_b$. This is impossible. All summands would vanish on a nonzero overlap datum. $\square$

**Theorem 8 (two rectangles).** Two nonnested rectangles are completable exactly in the three cases of Lemma 3.

**Proof.** Sufficiency is Lemma 3. For necessity, if the overlap is one row with at least two columns and neither rectangle is thin in that row, choose one private row from each rectangle and two overlap columns. Restriction gives Proposition 6. The transposed case is identical. If the overlap has at least two rows and two columns, private rows on both sides, or private columns on both sides, again give Proposition 6. Otherwise nonnesting supplies a private row on one side and a private column on the other; two common rows and columns then give the cross of Proposition 7. Lemma 2 transfers each obstruction. $\square$

## Linear families and product patterns

A rectangle family is *linear* if any two rectangles share at most one cell. For a component $\mathcal K$, let $\operatorname{Inc}_X(\mathcal K)$ be the bipartite graph between its rows and rectangles, with $i\sim R$ when $i\in I_R$. Define $\operatorname{Inc}_Y$ using columns.

**Theorem 9 (linear families).** A linear family is completable exactly when the box condition holds and both incidence graphs of each component are forests.

**Proof.** By Theorem 5, treat one component. If its row incidence graph has a cycle $i_1,R_1,i_2,R_2,\ldots,i_r,R_r,i_1$, assign rank-one data with all local entries equal to one except $p_{R_1}(i_1)=-1$. Single-cell overlaps still have common diagonal one. Lemma 4 would supply a product vector satisfying all local ratios, but
$$
\prod_{j=1}^r\frac{x(i_j)}{x(i_{j+1})}
=\prod_{j=1}^r\frac{p_{R_j}(i_j)}{p_{R_j}(i_{j+1})}=-1,
$$
whereas the left side telescopes to one. The column case is the same.

Conversely, order the rectangles so that each prefix is connected. If a new rectangle meets an earlier one at $(i,k)$, it can have no second row in the earlier bounding box: a path through earlier rectangles would join the two rows in the row incidence graph, and the new rectangle would close a cycle. The column argument is identical. Its intersection with the earlier box is therefore exactly $(i,k)$. Repeated use of Lemma 3 constructs a completion. $\square$

For graphs $G_A,G_B$, the maximal cliques of the strong product $G_A\boxtimes G_B$ are products of maximal cliques. Use these rectangles as the specified family.

**Theorem 10 (product patterns).** Universal separable completion holds exactly when both factors are cluster graphs, or one factor is edgeless and the other chordal. The same criterion holds for universal PPT completion.

**Proof.** For two cluster graphs the specified rectangles are disjoint Cartesian blocks, so their direct sum completes the data. If $G_A$ is edgeless and $G_B$ chordal, complete each row's partial PSD matrix by [1], obtaining $\sum_ie_ie_i^*\otimes G_i$.

If one graph has an induced three-vertex path and the other an edge, restriction gives Proposition 6. Thus, whenever both graphs have edges, both must be cluster graphs. If one is edgeless, a nonchordal other factor gives a PSD obstruction within one row. The same data obstruct PPT completion; in the admissible cases the constructions preserve the relevant cone. $\square$

In particular, for blocks of size $n\ge2$ specified by a graph $G$ on the first subsystem, the criterion is that $G$ be a cluster graph. For $n=1$, it is chordality. For $N$ parties the product-pattern criterion becomes: all graphs are cluster graphs, or all but one are edgeless and the remaining graph is chordal. The proof uses the same constructions and restricts unused parties to one basis coordinate.

## General gluing orders and their limitation

A *gluing order* $R_1,\ldots,R_p$ has the following property. For each new rectangle let $B_{t-1}=\operatorname{box}(R_1,\ldots,R_{t-1})$ and $O_t=R_t\cap B_{t-1}$. Either $O_t$ is empty, or it is contained in an earlier rectangle and is one of the allowed overlaps of Lemma 3 between $R_t$ and $B_{t-1}$.

**Theorem 11.** If the box condition holds and each component has a gluing order, the family is completable.

**Proof.** Inductively complete the first $t-1$ rectangles on $B_{t-1}$. Containment of $O_t$ in one earlier rectangle guarantees agreement there with the next datum. Lemma 3 extends the completion. Finally use Theorem 5. $\square$

**Conjecture 12.** The sufficient condition in Theorem 11 is necessary for every rectangle family.

The conjecture follows from the preceding theorems for two rectangles, linear families, and product patterns. For families in a single line, it reduces to acyclicity of the hypergraph of specified PSD blocks. Sufficiency follows from a running-intersection order and PSD gluing. A chordless cycle gives the usual PSD obstruction. If conformality fails, restrict to a minimal clique $W$ not contained in any edge. All proper subsets are covered, and the matrix $(|W|-1/2)I-\mathbf1\mathbf1^\top$ has PSD proper principal submatrices but is not PSD.

Pairwise gluing conditions alone are insufficient, even with an acyclic row-column hypergraph.

**Proposition 13.** On $[3]\times[4]$, the family
$$
R_0=\{1\}\times\{1,2,3,4\},\quad
R_1=\{1,2\}\times\{1,2\},\quad
R_2=\{1,3\}\times\{3,4\}
$$
is not completable, although every two-member subfamily is completable.

**Proof.** Prescribe
$$
\begin{aligned}
\sigma_1&=e_1e_1^*\otimes f_1f_1^*+(e_1+e_2)(e_1+e_2)^*\otimes f_2f_2^*,\\
\sigma_2&=e_1e_1^*\otimes f_3f_3^*+(e_1+e_3)(e_1+e_3)^*\otimes f_4f_4^*,
\end{aligned}
$$
and on the thin rectangle prescribe
$$
\sigma_0=\begin{pmatrix}I&H\\H^*&I\end{pmatrix},\qquad
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
$$
These are consistent separable data; $\sigma_0\succeq0$ because $H$ is unitary. In a hypothetical completion $\sum_c(x_c\otimes y_c)(x_c\otimes y_c)^*$, the range restrictions on $R_1,R_2$ imply that, for terms with $x_c(1)\ne0$, each pair $(y_c(1),y_c(2))$ and $(y_c(3),y_c(4))$ has at most one nonzero entry. Put $w_c=|x_c(1)|^2$.

For $i,j\in\{1,2\}$ let $T_{ij}$ collect terms nonzero at both $i$ and $2+j$, and put $a_{ij}=\sum_{T_{ij}}w_c|y_c(i)|^2$, $b_{ij}=\sum_{T_{ij}}w_c|y_c(2+j)|^2$. The sets $T_{ij}$ are disjoint, $\sum_ja_{ij}\le1$, and $\sum_ib_{ij}\le1$. Cauchy–Schwarz gives
$$
|H_{ij}|\le\sqrt{a_{ij}b_{ij}}\le(a_{ij}+b_{ij})/2.
$$
Summing yields $2\sqrt2=\sum_{ij}|H_{ij}|\le2$, a contradiction. Pairwise completability follows from Lemma 3: the two thick rectangles are disjoint and each meets the thin one in an allowed line overlap. $\square$

If a family covers the entire grid and is completable, the box condition forces each component's covered cells to equal its box; these boxes partition the grid. Single-rectangle components and acyclic components in one line are sufficient. Under Conjecture 12 they would be the only possibilities: the last step of a gluing order covering a box can introduce no uncovered opposite corner, forcing a multi-rectangle component to lie in a line.

## Diagonal-unitary-invariant states

For $A\ge0$ entrywise and Hermitian $B$ with equal diagonal, define
$$
\rho_{A,B}=\sum_{i,j}A_{ij}|ij\rangle\langle ij|
+\sum_{i\ne j}B_{ij}|ii\rangle\langle jj|.
$$
These states are invariant under conjugate local diagonal unitaries. They are PSD exactly when $B\succeq0$, PPT exactly when also $A_{ij}A_{ji}\ge|B_{ij}|^2$, and separable exactly when $(A,B)$ is pairwise completely positive [5,6]:
$$
A=\sum_c|v_c|^2(|w_c|^2)^\top,\qquad
B=\sum_c(v_c\odot w_c)(v_c\odot w_c)^*.
$$
A graph-partial pair specifies $A_{ii}=B_{ii}$ and $A_{ij},A_{ji},B_{ij}$ on edges. Local admissibility is required on all cliques.

**Theorem 14.** The universally PCP-completable graphs are exactly the block graphs. The universally PPT-completable graphs are exactly the chordal graphs.

**Proof.** For a block graph, use the rectangles $K\times K$ over maximal cliques. Their intersections are single diagonal cells, their incidence graphs are forests, and component boxes are disjoint. Theorem 9 constructs a separable completion. Averaging over conjugate local diagonal unitaries fixes every specified block and returns a PCP completion.

For necessity, a nonchordal graph contains an induced chordless cycle. Set $A=1$ on specified entries, $B_{ii}=1$, and $B_{ij}=1$ on cycle edges except one with $B_{ij}=-1$. Each edge pair is PCP, but $B$ has no PSD completion. A chordal non-block graph contains an induced diamond. On the diamond with missing edge $14$, prescribe
$$
A=\begin{pmatrix}1&1&1/2&?\\1&1&2&2\\2&2&1&1\\?&1/2&1&1\end{pmatrix},\qquad
B=\begin{pmatrix}1&1&1&?\\1&1&1&1\\1&1&1&1\\?&1&1&1\end{pmatrix}. \tag{3}
$$
On clique $123$, $A=a(1/a)^\top+\tfrac32E_{23}$ with $a=(1,1,2)$; on clique $234$, the formula is $a'(1/a')^\top+\tfrac32E_{21}$ with $a'=(2,1,1)$. The reciprocal is entrywise and the matrix units use each displayed clique's local order. Each pair is PCP: the first term uses $v=\sqrt a,w=1/\sqrt a$, and the extra off-diagonal coordinate term has $B=0$.

Any PSD completion of $B$ is $\mathbf1\mathbf1^\top$, since its unit Gram vectors agree along every edge. In a PCP completion, the nonzero product vectors $z_c=v_c\odot w_c$ therefore equal $\lambda_c\mathbf1$, with $\sum_c|\lambda_c|^2=1$. Put $a_c=|v_c|^2$. For the terms with $\lambda_c\ne0$,
$$
\widetilde A_{ij}\ge\mathbb E[a_c(i)/a_c(j)],
$$
where the probabilities are $|\lambda_c|^2$. Since $A_{12}=A_{21}=1$, the inequality $r+1/r\ge2$ forces $a_c(1)=a_c(2)$ almost surely. Similarly $a_c(3)=a_c(4)$. But $A_{13}=A_{42}=1/2$ would give $\mathbb E[r]\le1/2$ and $\mathbb E[1/r]\le1/2$, contradicting their product being at least one. This proves the PCP obstruction. Necessity passes from induced subgraphs by zero-padding.

For PPT sufficiency on a chordal graph, complete $B$ by [1] and set $\widetilde A_{ij}=|\widetilde B_{ij}|$ on nonedges. The cycle obstruction proves necessity. $\square$

The diamond in (3) does have a PPT completion: take $B=\mathbf1\mathbf1^\top$ and $A_{14}=A_{41}=1$. Thus its obstruction distinguishes separable from PPT completion.

## Sparse witnesses and duality

Let $\operatorname{BP}(R)=\operatorname{SEP}(R)^*$ be the block-positive cone. For a rectangle family let $E(\mathcal R)=\bigcup_RR\times R$ be the specified matrix positions.

**Proposition 15.** If $\mathcal R$ is completable, every block-positive matrix supported on $E(\mathcal R)$ is a sum of block-positive matrices supported on the individual rectangles. If the rectangles cover the grid, the converse holds.

**Proof.** Let $\pi$ restrict to specified positions, $C=\pi(\operatorname{SEP})$, and $P$ be the cone of consistent locally separable data. Then $C^*$ consists of the sparse block-positive matrices, while $P^*$ is the sum of the embedded local block-positive cones.

This sum is closed. On each local block-positive cone, trace is strictly positive on every nonzero element: it is a positive multiple of the average of the nonnegative product-vector quadratic form, and a zero average forces that form, hence the matrix, to vanish. Compactness of the unit-norm section gives a norm bound by trace. Thus a convergent sum has bounded summands and a convergent subsequence of decompositions.

Completability says $C=P$, which gives the decomposition by duality. Conversely, equality of the dual cones gives $\overline C=P$. When all diagonal positions are specified, traces of any convergent sequence of completable data bound the traces, hence norms, of their positive completions. A subsequence converges in the closed separable cone, proving $C$ closed and therefore $C=P$. $\square$

For product patterns, Theorem 10 therefore also characterizes when every sparse nonnegative bi-Hermitian form decomposes into nonnegative forms on products of cliques. The real-variable version follows by the same arguments with real product vectors. One explicit failure on a path is
$$
\begin{aligned}
p(x,y)&=(x_1^2+x_2^2+x_3^2)(y_1^2+y_2^2)
-2x_1x_2(y_1^2-y_2^2)-4x_2x_3y_1y_2\\
&=(x_1y_1-x_2y_1+x_3y_2)^2
+(x_1y_2+x_2y_2-x_3y_1)^2.
\end{aligned}
$$
It is nonnegative but cannot be a sum of nonnegative forms on the two row edges. Its block matrix has diagonal $I$ and edge blocks $-Z,-X$. Pairing with the partial data in Proposition 6 gives $\tfrac12(6-4-4)=-1$, whereas a local block-positive decomposition would give a nonnegative pairing.

## Evidence and open problems

The source notes report searches on small grids using PPT completion and higher separability relaxations. The enumeration code, solver settings, and certificates were not supplied with the website manuscripts. Those computations are therefore not invoked as theorems or as reproducible certificates here. The exact obstructions and constructions proved above stand independently of them.

The main unresolved question is necessity in Conjecture 12. A solution would require a structural obstruction for every connected family without a gluing order. Further questions include a classification for PPT rectangular completion, data-dependent compatibility criteria on forbidden patterns, multipartite box families, and bounds on the number of product terms in the constructed completion. Formula (2) multiplies the lengths of its two input decompositions; whether a substantially shorter general gluing exists is open here.

## References

1. R. Grone, C. R. Johnson, E. M. Sá, and H. Wolkowicz, “Positive definite completions of partial Hermitian matrices,” *Linear Algebra Appl.* **58** (1984), 109–124. [doi:10.1016/0024-3795(84)90207-6](https://doi.org/10.1016/0024-3795(84)90207-6).
2. J. H. Drew and C. R. Johnson, “The completely positive and doubly nonnegative completion problems,” *Linear Multilinear Algebra* **44** (1998), 85–92.
3. N. N. Vorob'ev, “Consistent families of measures and their extensions,” *Theory Probab. Appl.* **7** (1962), 147–163. [doi:10.1137/1107014](https://doi.org/10.1137/1107014).
4. C. Beeri, R. Fagin, D. Maier, and M. Yannakakis, “On the desirability of acyclic database schemes,” *J. ACM* **30** (1983), 479–513. [doi:10.1145/2402.322389](https://doi.org/10.1145/2402.322389).
5. N. Johnston and O. MacLean, “Pairwise completely positive matrices and conjugate local diagonal unitary invariant quantum states,” *Electron. J. Linear Algebra* **35** (2019), 156–180. [arXiv:1807.06897](https://arxiv.org/abs/1807.06897).
6. S. Singh and I. Nechita, “Diagonal unitary and orthogonal symmetries in quantum theory,” *Quantum* **5** (2021), 519. [doi:10.22331/q-2021-08-09-519](https://doi.org/10.22331/q-2021-08-09-519).
7. M. Navascués, F. Baccari, and A. Acín, “Entanglement marginal problems,” *Quantum* **5** (2021), 589. [doi:10.22331/q-2021-11-25-589](https://doi.org/10.22331/q-2021-11-25-589).
8. J. Agler, J. W. Helton, S. McCullough, and L. Rodman, “Positive semidefinite matrices with a given sparsity pattern,” *Linear Algebra Appl.* **107** (1988), 101–149.
