# Manuscript revision record — 17 December 2026

All seven Undigested Slop entries now contain research manuscripts rather than PDF summaries. Each has an abstract, numbered sections, definitions, theorem statements, proofs, scope, and references. The website and PDFs use the same Markdown source. Standalone LaTeX exports are in `slop/tex/`; the original PDFs are preserved byte for byte in `slop/originals/`.

These are edited research drafts. The revision includes an argument-level reading, checks of the central cited inputs, and exact algebraic verification of explicit certificates. It is not an independent referee report or an exhaustive priority search. Authorship, submission venue, and any venue-specific AI declaration have not been assigned on the user's behalf.

## Changes by manuscript

| Manuscript | Substantive editorial or mathematical changes | Remaining limits |
|---|---|---|
| [Completely positive rank](slop/cp-rank-nonmultiplicativity.pdf) | Full seven-column certificate and matching lower bound; direct-sum and asymptotic consequences; separated the weighted obstruction from the graph-capacity interpretation. Removed tangential references to other ranks. | Exact asymptotic rank is undetermined. Priority of this particular witness and of strict submultiplicativity still needs a focused literature review. |
| [Copositive ternary cubics](slop/copositive-cubics-not-spectrahedral.pdf) | Preserved the all-exponent Puiseux proof and the separate real-interval corollary; stated the precise BKT input; removed references to missing verification scripts and previous conversations. | No effective interval bound and no single real parameter defeating every exponent. Pointwise eventual SOS remains undecided by this proof. |
| [Bosonic PPT states](slop/bosonic-ppt-maximal-schmidt.pdf) | Corrected the endpoint proof: at dimension three the original optimization used a negative rank parameter. Treated that case by the trivial Schmidt-number-one bound. Replaced an ambiguous rational-basis statement by algebraic coefficients, and stated the algebraic-independence field correctly. Separated the Johnston–Lovitz inputs from the symmetric adaptation. | The bound is sufficient, not optimal; no explicit dual witness. The earlier July notes are unavailable here, so their construction is not cited as an established result. Priority of the bosonic adaptation remains to be assessed. |
| [Pairwise completely positive cones](slop/pcp-no-sdp-lift.pdf) | Supplied the real-section closedness argument, dual coefficient count, compact SOS-root limit, derivative rigidity, and the degree-constrained correction argument. Preserved the dependence of the small interval on the exponent. | No effective interval size or single real all-exponent parameter. The real-vector decomposition statement applies to PCP pairs, not automatically to real-product decompositions of the corresponding invariant states. |
| [Three mixed qubits](slop/three-qubits-exact-sdp.pdf) | Retained the full chain of lemmas: centre zero, Lorentz transport, tangent-plane factorization, boundary cancellation, minimal-ratio reduction, and moment separation. Made the complex conjugate in the boundary cross term explicit. | The sphere input is quoted from Hildebrand; the extension to more copies is not established. Permutation invariance is distinguished from bosonic support. |
| [Compositions of PPT maps](slop/ppt-compositions.pdf) | Reorganized the argument around the projection theorem; kept the channel and nonconvexity results separate. Checked the low-rank PPT reference used in the determinant argument. Removed conversation history, unverified high-dimensional PPT-square announcements, and the unproved noise coefficient. | Qutrit-channel representability, arbitrary-middle-dimension qutrit entanglement breaking, and the determinant threshold remain unresolved here. |
| [Separable completion](slop/separable-completion.pdf) | Separated the marginal, rectangle, and invariant-pair problems. Corrected the diamond's second-clique coordinate term to local `E21` in clique order `(2,3,4)`; the original `E32` did not reproduce the displayed matrix. Expanded the proof that the sum of local witness cones is closed. Retained exact constructions and obstructions, and moved unreproduced enumeration results out of theorem statements. | The general gluing-order necessity is a conjecture. The reported small-grid experiments have no accompanying code, solver settings, or certificates in this repository. Unproved extensions to other invariant sectors are not promoted to theorems. |

## External inputs checked

- [Bodirsky–Kummer–Thom, Theorem 3.15 and Remarks 3.16–3.17](https://ems.press/content/serial-article-files/52505?nt=1): checked the full-support hypothesis, the uniform real exponent equivalence, the real-closed-field version, and closed-cone duality.
- [Johnston–Lovitz, Lemmas 4–5 and the perturbative construction](https://arxiv.org/html/2609.11849): checked the reference state, rank, partial-transpose gap, and algebraic genericity input. The symmetric restriction is an additional argument in this collection.
- [Hildebrand, Corollary 3.4 and Theorem 4.1](https://arxiv.org/html/2103.13270): checked the sphere representation and the matrix sizes used in the cubic certificate.
- [Chruściński–Marciniak–Rutkowski, Theorem 1.1](https://arxiv.org/html/1802.05558): checked the generalized Choi parameter criterion used for the PCP family.
- [Horodecki–Lewenstein–Vidal–Cirac](https://arxiv.org/abs/quant-ph/0002089): checked the low-rank PPT separability result underlying the composition-set nonconvexity proof.
- Checked bibliographic details for the PCP correspondence and Choi form against publication/author records. Corrected the entanglement-marginal paper's DOI to [10.22331/q-2021-11-25-589](https://doi.org/10.22331/q-2021-11-25-589).

Targeted searches for overlapping results were preliminary; absence of a match is not evidence of novelty. References retained from the original manuscripts have not all been checked line by line.

## Reproduction

From the repository root:

```bash
python3 QuantumCafe/scripts/verify-manuscripts.py
python3 QuantumCafe/scripts/build-manuscripts.py
quarto render QuantumCafe
```

The verification script requires SymPy. It checks the exact cp-rank factors and kernel, copositive edge identities, PCP limiting/derivative identities for powers 1–4, qubit matrix and boundary identities, the completion cross and corrected diamond, the path's PPT obstruction, and bosonic integer rounding for dimensions 4–1000. Finite-power checks verify transcription; the manuscript proofs supply the all-exponent arguments.

PDF generation requires Pandoc and pdflatex with standard AMS, Latin Modern, microtype, mathtools, fancyhdr, and hyperref packages. It runs two LaTeX passes and reports overfull boxes. Quarto uses the generated PDFs as static resources; the existing deployment workflow needs no TeX installation. Individual standalone `.tex` files may also be compiled directly with two pdflatex passes.

The full website render and seven PDF builds passed. Exact certificate checks passed. Original-PDF identity, output/source agreement, section anchors, and manuscript download links are checked separately during the revision.
