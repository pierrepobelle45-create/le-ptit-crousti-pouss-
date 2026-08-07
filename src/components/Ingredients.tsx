export function IngredientsLine({
  text,
  highlight = [],
  tone = 'tomate',
}: {
  text: string
  highlight?: string[]
  tone?: 'tomate' | 'basilic' | 'croute'
}) {
  if (!highlight.length) return <>{text}</>

  const color =
    tone === 'basilic' ? 'text-basilic' : tone === 'croute' ? 'text-croute-soft' : 'text-tomate'

  // Split en gardant le séparateur ", "
  const parts = text.split(/, /)
  return (
    <>
      {parts.map((part, i) => {
        const isHi = highlight.some((h) => part.toLowerCase().includes(h.toLowerCase()))
        return (
          <span key={i}>
            {isHi ? <span className={`font-medium ${color}`}>{part}</span> : part}
            {i < parts.length - 1 ? ', ' : ''}
          </span>
        )
      })}
    </>
  )
}
