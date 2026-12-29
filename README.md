# One Arc Count Probability Determines a Classical Weyl Law

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25768143-blue.svg)](https://doi.org/10.5281/zenodo.25768143) · Originally published 2026-12-29 ([10.5281/zenodo.25768144](https://doi.org/10.5281/zenodo.25768144))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/weyl-arc-probability/main.pdf) · [Visual guide (PDF)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf) · [TeX source](main.tex)

## Overview

Fold the angles into [0, π]. What is the exact probability that just one lies below a fixed cutoff?
Would it help to know the probability of every other count as well?
For independent classical Weyl blocks of known total size, at the radii
specified in Theorem 1.2 the first answer already determines the joint
law of the unordered folded angles. Any feasible count works, including zero.

The proof recovers the count distribution at each radius. Endpoint powers
and the derivative of the mean count then recover the blocks up to the
odd unitary identity, with A₁ and D₁ denoting the same free-coordinate law.
A separate precision estimate uses a random radius. The last section
asks what happens when we have to learn from draws. For some pairs of laws, even
observing both extreme angles requires
more independent draws in expectation than any polynomial in the number
of angles to achieve error at most one third under each law.

## Visual companion

How can one column tell us about all the others? The [five-plate guide](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf)
follows two angles through the coefficient calculation, reconstructs the blocks
from the two ends and shows why sampling the extremes can still take many draws.

[![Cover. At radius 5π/17 one of the two points lies inside the arc centred at 1.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="150" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="150" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="150" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="150" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="150" alt="Go to proof plate 5"></a>
</p>

<details>
<summary><strong>Show or hide all 5 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. Folding the two angles gives three possible counts. For two free angles the middle probability is 120/289.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. At 5π/17 every multiplier in the middle column survives. The degree bound 12 falls short of 16.](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. The two lists of endpoint costs recover a size-two B block and one C and one D block of size one.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. The signed areas between the two intensities cancel at π/2. One cosine reveals the even unitary block.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. Coupled pairs of extreme angles give identical observations up to the first mismatch, forcing a lower bound on expected draws.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/weyl-arc-probability/visual_proof/arc-guide.pdf#page=6)

</details>

## Building the paper

With Nix flakes enabled, run `make check` to rebuild both PDFs and the guide images in a
temporary directory and compare them byte for byte with the supplied files.
Run `make update` to regenerate them after editing the sources.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *One Arc Count Probability Determines a Classical Weyl Law*, December 2026, DOI [10.5281/zenodo.25768143](https://doi.org/10.5281/zenodo.25768143).

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
