export default function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <div className="scene-fallback-panel">
        <div className="scene-fallback-header">
          <span>Analytics overview</span>
          <span>SQL / BI</span>
        </div>
        <div className="scene-fallback-bars">
          {[42, 68, 54, 84, 62, 92, 76].map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}
