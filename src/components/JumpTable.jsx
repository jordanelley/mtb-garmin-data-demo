import EstimateBadge from './EstimateBadge.jsx'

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
              <th>Distance</th>
              <th>Hang time</th>
              <th>Length</th>
              <th>Takeoff angle</th>
            </tr>
          </thead>
          <tbody>
            {jumps.map((j, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{(j.distM / 1000).toFixed(2)} km</td>
                <td>{j.hangTimeS.toFixed(2)} s</td>
                <td>{j.lengthM.toFixed(1)} m</td>
                <td>
                  {j.angleDeg.toFixed(0)}°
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
