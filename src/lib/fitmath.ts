/** No display formula is ever cut at the right edge.
 *
 *  Each block is measured against its own column: if the rendered formula is
 *  wider, its font size steps down half a point at a time (KaTeX scales
 *  cleanly) until it fits, with a floor of 13px so it never becomes unreadable.
 *  Only a formula that still overflows at the floor is left to scroll sideways,
 *  which is what the block already does. */
export function fitFormulas(root: ParentNode = document, floor = 13) {
  root.querySelectorAll<HTMLElement>('.formula').forEach((block) => {
    const math =
      block.querySelector<HTMLElement>('.katex-display > .katex') ?? block.querySelector<HTMLElement>('.katex')
    if (!math) return
    const available = block.clientWidth
    /* Hidden (a closed exercise panel, another screen of the track): nothing to
       measure yet, it will be fitted when it is shown. */
    if (!available) return
    const body = block.querySelector<HTMLElement>('.formula-body') ?? block
    /* The block may scroll through its own body: the width to compare is the
       body's own, which is the block minus its padding. */
    const room = body.clientWidth || available
    const tooWide = () => Math.max(block.scrollWidth, body.scrollWidth) > Math.min(available, room) + 1
    math.style.fontSize = ''
    let size = parseFloat(getComputedStyle(math).fontSize) || 16
    let steps = 0
    while (tooWide() && size > floor && steps < 60) {
      size = Math.max(floor, size - 0.5)
      math.style.fontSize = `${size}px`
      steps += 1
    }
  })
}
