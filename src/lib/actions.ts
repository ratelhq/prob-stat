/** The two things the source bars promise, done for real.
 *
 *  copyText writes the URL to the clipboard through the async API and, where
 *  that is refused (an insecure context, an in-app browser, a denied
 *  permission), through a hidden textarea and execCommand. It resolves true
 *  only when the text is actually on the clipboard, so the tick can be tied to
 *  the result rather than to the tap.
 *
 *  downloadFile fetches the file, reports progress as it arrives, and hands the
 *  bytes to the browser as a file the phone saves and opens. If the fetch fails
 *  (offline, a cross-origin block) it falls back to a plain navigation to the
 *  URL, which the browser downloads with its own UI.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through to the textarea */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '0'
    ta.style.left = '0'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    ta.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

export async function downloadFile(
  url: string,
  filename: string,
  onProgress?: (ratio: number) => void,
): Promise<boolean> {
  try {
    const res = await fetch(url, { cache: 'force-cache' })
    if (!res.ok) throw new Error(String(res.status))
    const total = Number(res.headers.get('content-length') ?? 0)
    const type = res.headers.get('content-type') ?? 'application/pdf'
    if (!res.body || !total) {
      const blob = await res.blob()
      saveBlob(blob, filename)
      onProgress?.(1)
      return true
    }
    const reader = res.body.getReader()
    const chunks: Uint8Array[] = []
    let got = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      if (value) {
        chunks.push(value)
        got += value.length
        onProgress?.(Math.min(1, got / total))
      }
    }
    saveBlob(new Blob(chunks as BlobPart[], { type }), filename)
    onProgress?.(1)
    return true
  } catch {
    /* the browser's own download, which still lands the file */
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
    onProgress?.(1)
    return false
  }
}

function saveBlob(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(href), 10_000)
}
