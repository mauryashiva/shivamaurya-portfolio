function Local() {
  return (
    <svg
      className="local"
      viewBox="0 0 282 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <g id="coach">
          <path
            d="M1 24V6L5 2H62L67 6V24Z"
            fill="#31142d"
            stroke="#120f25"
            strokeWidth="2"
          />
          <path d="M3 6L6 3H61L65 6Z" fill="#cfb2ac" />
          <path fill="#a42e48" d="M2 8H66V22H2Z" />
          <path fill="#edd1ac" d="M2 9H66V17H2Z" />
          {[5, 14, 23, 38, 47, 56].map((x) => (
            <g key={x}>
              <rect x={x} y="10" width="8" height="6" fill="#1b1e3b" />
              <rect className="lit" x={x + 1} y="11" width="6" height="4" />
            </g>
          ))}
          <path d="M30 8H37V22H30Z" fill="#321934" />
          <path fill="#efad82" d="M32 10H35V16H32Z" />
          <path stroke="#15132a" strokeWidth="4" d="M8 25H20M48 25H60" />
        </g>
      </defs>
      {[0, 69, 138, 207].map((x) => (
        <use key={x} href="#coach" x={x} />
      ))}
      <path
        fill="#832139"
        stroke="#171229"
        strokeWidth="2"
        d="M265 23V5L270 6L276 11L280 21V23Z"
      />
      <path fill="#201f37" d="M266 9H272L276 16H266Z" />
      <path fill="#fff3ad" d="M274 18H279V21H274Z" />
    </svg>
  );
}
export function Skyline() {
  return (
    <div className="shore" aria-hidden="true">
      <div className="painting dawn" />
      <div className="painting dusk" />
      <i className="solar" />
      <i className="lunar" />
      <svg className="cloud" viewBox="0 0 128 18">
        <path
          fill="currentColor"
          d="M0 17H128V15H105V13H86V10H79V5H69V3H58V5H52V9H47V12H39V10H31V12H21V15H0Z"
        />
      </svg>
      <div className="flock">
        {[1, 2, 3].map((i) => (
          <i key={i} />
        ))}
      </div>
      <div className="shimmer">
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={{
              left: 12 + ((i * 23) % 75) + "%",
              top: ((i * 37) % 99) + "%",
              animationDelay: -i * 0.47 + "s",
            }}
          />
        ))}
      </div>
      <div className="viaduct">
        <Local />
      </div>
    </div>
  );
}
export function Terrace() {
  return (
    <div className="terrace" aria-hidden="true">
      <div className="painting dawn" />
      <div className="painting dusk" />
      <svg viewBox="0 0 500 250" preserveAspectRatio="none" className="flight">
        <path
          d="M137 94C217 124 254 36 214 45S250 148 350 36"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        <g className="airmail">
          <path d="M-29 -10L9 0L-26 10L-20 1Z" fill="white" />
          <path d="M-27 9L-20 1L8 0Z" fill="#abaded" />
          <path d="M-20 1L-28 -4L8 0Z" fill="#d2d7ff" />
        </g>
        <g className="steam" stroke="#fff" strokeWidth="2" fill="none">
          <path d="M150 189q-6 -6 0 -11t0 -10" />
          <path d="M157 188q-5 -6 0 -10" />
        </g>
      </svg>
    </div>
  );
}
