export function InsulationDiagram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#122642] via-[#193256] to-[#0f2038] p-3">
      <svg
        viewBox="0 0 400 260"
        className="h-full w-full max-w-[380px]"
        role="img"
        aria-label="Diagrama esquemático de isolamento elétrico de alta tensão e código P0AA6"
      >
        <defs>
          <pattern id="diagGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="400" height="260" fill="url(#diagGrid)" />

        {/* Chassis Ground Rail */}
        <line x1="28" y1="224" x2="372" y2="224" stroke="#6488b8" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="30" y="242" fill="#9fb8d8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CHASSI / MASSA DO VEÍCULO
        </text>
        {/* Ground symbol */}
        <g transform="translate(340, 224)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#6488b8" strokeWidth="2" />
          <line x1="-10" y1="10" x2="10" y2="10" stroke="#6488b8" strokeWidth="2" />
          <line x1="-6" y1="14" x2="6" y2="14" stroke="#6488b8" strokeWidth="1.6" />
          <line x1="-2.5" y1="18" x2="2.5" y2="18" stroke="#6488b8" strokeWidth="1.4" />
        </g>

        {/* HV Battery Pack Box */}
        <rect x="26" y="64" width="112" height="106" rx="8" fill="#1d3960" stroke="#9FEF38" strokeWidth="1.8" />
        <text x="82" y="88" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
          BATERIA HV
        </text>
        <text x="82" y="102" textAnchor="middle" fill="#9FEF38" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          200V – 400V DC
        </text>
        {/* Internal Cells */}
        <g fill="#2b5286" stroke="rgba(159,239,56,0.4)" strokeWidth="1">
          <rect x="42" y="114" width="16" height="36" rx="2" />
          <rect x="63" y="114" width="16" height="36" rx="2" />
          <rect x="84" y="114" width="16" height="36" rx="2" />
          <rect x="105" y="114" width="16" height="36" rx="2" />
        </g>

        {/* Inverter / Motor Box */}
        <rect x="262" y="64" width="112" height="106" rx="8" fill="#1d3960" stroke="#6b94c7" strokeWidth="1.6" />
        <text x="318" y="88" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
          INVERSOR
        </text>
        <text x="318" y="102" textAnchor="middle" fill="#bfd3ee" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          AC / MG1 · MG2
        </text>
        <circle cx="318" cy="134" r="20" fill="#142947" stroke="#f97316" strokeWidth="1.8" />
        <text x="318" y="138" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          3Φ
        </text>

        {/* HV+ Line (Orange) */}
        <line x1="138" y1="90" x2="262" y2="90" stroke="#f97316" strokeWidth="3.2" />
        <text x="200" y="82" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          HV+
        </text>

        {/* HV- Line (Blue/Cyan) */}
        <line x1="138" y1="146" x2="262" y2="146" stroke="#60a5fa" strokeWidth="3.2" />
        <text x="200" y="162" textAnchor="middle" fill="#bfdbfe" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          HV-
        </text>

        {/* Megohmmeter Sensor Node */}
        <rect x="166" y="18" width="68" height="32" rx="5" fill="#122642" stroke="#F12832" strokeWidth="1.6" />
        <text x="200" y="33" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          P0AA6
        </text>
        <text x="200" y="44" textAnchor="middle" fill="#ff9ea3" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          R_ISO &lt; LIM.
        </text>
        <line x1="200" y1="50" x2="200" y2="90" stroke="#F12832" strokeWidth="1.4" strokeDasharray="3 3" />

        {/* Leakage Current Path (Highlighted Red) */}
        <path
          d="M 200 146 L 200 176 L 191 182 L 209 188 L 191 194 L 209 200 L 200 206 L 200 224"
          fill="none"
          stroke="#F12832"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="200" cy="146" r="4" fill="#F12832" />
        <circle cx="200" cy="224" r="4" fill="#F12832" />

        {/* Leakage Label */}
        <rect x="218" y="178" width="118" height="28" rx="4" fill="rgba(241,40,50,0.18)" stroke="rgba(241,40,50,0.55)" strokeWidth="1" />
        <text x="277" y="191" textAnchor="middle" fill="#ffd2d5" fontSize="8.8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FUGA P/ CARCAÇA
        </text>
        <text x="277" y="201" textAnchor="middle" fill="#ff9ea3" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          DIAGNÓSTICO EM MΩ
        </text>

        {/* Test Point Marker on Battery */}
        <line x1="82" y1="170" x2="82" y2="224" stroke="#9FEF38" strokeWidth="1.3" strokeDasharray="3 3" opacity="0.65" />
        <text x="82" y="202" textAnchor="middle" fill="#9FEF38" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
          TESTE
        </text>
      </svg>
    </div>
  );
}
