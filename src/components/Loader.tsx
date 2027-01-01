/** Original pixel dinosaur hopping over a bug, shown while the page opens. */
export default function Loader() {
  return (
    <div className="site-loader" role="status"><div className="loader-scene">
      <svg viewBox="0 0 160 80" aria-hidden="true">
        <g className="runner" fill="#C69AA5">
          <path d="M38 22h16v4h4v10H46v6h-4v18h-6v10h-4V60h-6v10h-4V58h-4v-4h-6v-4h-6v-6h6v4h10v-4h6v-4h10z" />
          <path fill="#B86A78" d="M24 40h4v-4h4v4h-4v4h-4zM34 32h4v-4h4v8h-8z" />
          <rect x="48" y="26" width="4" height="4" fill="#211615" />
        </g>
        <path className="bug" fill="#B86A78" d="M78 62h4v4h8v-4h4v4h-4v4h4v4h-4v-4h-8v4h-4v-4h4v-4h-4z" />
        <rect y="70" width="160" height="2" fill="#713747" />
      </svg>
      loading portfolio...
    </div></div>
  )
}
