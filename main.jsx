import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'

function Flower() {
  const [value, setValue] = useState(64)
  return <><svg viewBox="0 0 640 420" color="#ff88c4" role="img" aria-label="An herbarium of elliptical petals">
  <g transform="translate(320 210)" fill="none" stroke="currentColor">
    {Array.from({ length: 32 }, (_, i) => (
      <ellipse key={i} rx={10 + value / 2} ry="94" cy="-84"
        transform={'rotate(' + 11.25 * i + ')'} />
    ))}
  </g>
</svg>
<label>Bloom <input type="range" min="0" max="100" value={value}
  onChange={e => setValue(e.target.valueAsNumber)} />
  <output>{value}</output></label></>
}
createRoot(document.getElementById('art')).render(<Flower />)
