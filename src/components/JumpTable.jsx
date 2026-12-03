import EstimateBadge from './EstimateBadge.jsx'

const GRAVITY = 9.80665

// For a drop (rolling off a ledge), "takeoff angle" isn't a meaningful idea the way it is for a
// ramp-launched jump — there's no kicker imparting upward velocity. The minimum fall height
// consistent with the device's logged hang time, assuming a level (horizontal) rollout off the
// edge, is a more useful number: h = ½gT². A landing that continues sloping downward would make
// the real fall height larger than this, never smaller.
function minFallHeightM(hangTimeS) {
  return 0.5 * GRAVITY * hangTimeS * hangTimeS
}

export default function JumpTable({ jumps }) {
  if (!jumps || jumps.length === 0) return null

  return (
    <div className="chart-card">
      <h3>
        Detected jumps{' '}
        <EstimateBadge title="Length and takeoff angle are derived from the device's logged hang time, takeoff speed, and local trail gradient — see the formula note below." />
      </h3>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Type</th>
              <th>Distance</th>
              <th>Hang time</th>
              <th>Length</th>
              <th>Takeoff angle / drop height</th>
            </tr>
          </thead>
          <tbody>
            {jumps.map((j, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td style={{ textTransform: 'capitalize' }}>{j.type}</td>
                <td>{(j.distM / 1000).toFixed(2)} km</td>
                <td>{j.hangTimeS.toFixed(2)} s</td>
                <td>{j.lengthM.toFixed(1)} m</td>
                <td>
                  {j.type === 'drop' ? (
                    <span title="Minimum fall height for a level rollout off the edge (½gT²) — the real height is this or more.">
                      ≥{minFallHeightM(j.hangTimeS).toFixed(1)} m fall
                    </span>
                  ) : (
                    `${j.angleDeg.toFixed(0)}°`
                  )}
                  {j.measured && (
                    <span className="measured-tag" title="Confirmed against a field measurement, not just the gradient-based estimate">
                      measured
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
