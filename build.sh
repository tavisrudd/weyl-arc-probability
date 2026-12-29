set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp main.tex gap.tex extremes.tex disclosure.tex reader-annotations.tex refs.bib "$work/"
(
  cd "$work"
  pdflatex -interaction=nonstopmode -halt-on-error main
  bibtex main
  pdflatex -interaction=nonstopmode -halt-on-error main
  pdflatex -interaction=nonstopmode -halt-on-error main
  if grep -E 'Overfull|undefined references|Citation .* undefined|multiply defined' main.log |head -10 |grep -q .; then
    grep -E 'Overfull|undefined references|Citation .* undefined|multiply defined' main.log |head -10
    exit 1
  fi
)
case "$1" in
  update) cp "$work/main.pdf" main.pdf ;;
  check) cmp "$work/main.pdf" main.pdf ;;
  *) exit 2 ;;
esac

cp visual_proof/arc-guide.tex "$work/"
(
  cd "$work"
  mkdir pages
  for pass in 1 2; do
    pdflatex -interaction=nonstopmode -halt-on-error arc-guide
  done
  if grep -E 'Overfull|Missing character|undefined references|multiply defined' arc-guide.log; then
    exit 1
  fi
  pdftoppm -png -r 180 arc-guide.pdf pages/page
  test "$(ls -1 pages | wc -l)" -eq 6
)
if test "$1" = update; then
  mkdir -p visual_proof/pages
  cp "$work/arc-guide.pdf" visual_proof/
  cp "$work"/pages/page-*.png visual_proof/pages/
fi
cmp "$work/arc-guide.pdf" visual_proof/arc-guide.pdf
diff -qr "$work/pages" visual_proof/pages
