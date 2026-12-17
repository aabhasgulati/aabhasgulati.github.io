#!/usr/bin/env python3
"""Build the seven manuscript PDFs from the same Markdown used by Quarto.

Requires Pandoc and a local pdflatex installation. Run from any directory.
The website build only needs Quarto: generated PDFs are checked in.
"""
from pathlib import Path
import argparse
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SLOP = ROOT / "slop"


def build(source: Path) -> None:
    with tempfile.TemporaryDirectory(prefix="slop-pdf-") as temp:
        tex = Path(temp) / (source.stem + ".tex")
        subprocess.run([
            "pandoc", str(source), "--standalone", "--from=markdown+tex_math_single_backslash",
            "--shift-heading-level-by=-1", "--number-sections", "--toc", "--toc-depth=2",
            "--include-in-header=" + str(SLOP / "_manuscript-header.tex"),
            "-V", "documentclass=article", "-V", "fontsize=11pt",
            "-V", "geometry=margin=28mm", "-V", "colorlinks=true",
            "-V", "linkcolor=blue", "-V", "urlcolor=blue",
            "--output=" + str(tex),
        ], check=True)
        for _ in range(2):
            run = subprocess.run([
                "pdflatex", "-interaction=nonstopmode", "-halt-on-error",
                "-output-directory=" + temp, str(tex),
            ], cwd=SLOP, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
            if run.returncode:
                raise RuntimeError(run.stdout[-8000:])
        log = tex.with_suffix(".log").read_text()
        warnings = [line for line in log.splitlines() if "Overfull" in line]
        if warnings:
            print(source.name + ": " + "; ".join(warnings))
        target = source.with_suffix(".pdf")
        target.write_bytes(tex.with_suffix(".pdf").read_bytes())
        tex_dir = SLOP / "tex"
        tex_dir.mkdir(exist_ok=True)
        (tex_dir / tex.name).write_text(tex.read_text())
        print("Built " + target.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("names", nargs="*", help="Optional manuscript stems")
    args = parser.parse_args()
    files = [SLOP / (name.removesuffix(".md") + ".md") for name in args.names] if args.names else sorted(SLOP.glob("[!_]*.md"))
    for source in files:
        build(source)
