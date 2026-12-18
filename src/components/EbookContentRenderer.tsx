import { BRAND, BREEDS, ROI, VACCINES, type Block } from "../content/ebook";
import { ROI500 } from "../content/ebook-additions";

export function EbookFooter() {
  return (
    <div className="ebook-footer">
      GavRan Farm — गावरान कुक्कुटपालन मार्गदर्शन | अधिकृत वेबसाइट:{" "}
      <a
        href="https://gavranfarm.in"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer font-semibold text-[#0E3A2A] underline-offset-2 transition hover:underline"
      >
        {BRAND.site}
      </a>
    </div>
  );
}

export function EbookTable({ kind }: { kind: "breeds" | "vaccine" | "roi" | "roi500" }) {
  if (kind === "breeds") {
    return (
      <div className="ebook-table-wrap">
        <table className="ebook-table">
          <thead>
            <tr>
              <th>#</th>
              <th>जात</th>
              <th>वैशिष्ट्ये</th>
            </tr>
          </thead>
          <tbody>
            {BREEDS.map((r, i) => (
              <tr key={r[0]}>
                <td>{i + 1}</td>
                <td className="font-semibold">{r[0]}</td>
                <td>{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (kind === "vaccine") {
    return (
      <div className="ebook-table-wrap">
        <table className="ebook-table">
          <thead>
            <tr>
              <th>पिल्लाचे वय (दिवस)</th>
              <th>लसीचे नाव (Vaccine)</th>
              <th>देण्याची पद्धत</th>
            </tr>
          </thead>
          <tbody>
            {VACCINES.map((r) => (
              <tr key={r[0]}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const rows = kind === "roi500" ? ROI500 : ROI;
  return (
    <div className="ebook-table-wrap">
      <table className="ebook-table">
        <thead>
          <tr>
            <th>तपशील ({kind === "roi500" ? "500" : "100"} पिल्लांची बॅच)</th>
            <th className="text-right">अंदाजे खर्च / उत्पन्न (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className={r[2] ? "font-bold" : ""}>
              <td>{r[0]}</td>
              <td className="text-right whitespace-nowrap">{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EbookCustomTable({
  table,
}: {
  table: Extract<Block, { customTable: unknown }>["customTable"];
}) {
  return (
    <div className="ebook-table-wrap">
      <table className="ebook-table">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr
              key={`${rowIndex}-${row[0]}`}
              className={table.boldLastRow && rowIndex === table.rows.length - 1 ? "font-bold" : ""}
            >
              {row.map((cell, cellIndex) => (
                <td key={`${cellIndex}-${cell}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EbookShedDiagram() {
  return (
    <svg
      className="shed-diagram"
      viewBox="0 0 1000 700"
      role="img"
      aria-labelledby="shed-title shed-desc"
    >
      <title id="shed-title">100 ते 200 कोंबड्यांसाठी आदर्श शेड व मुक्त संचार क्षेत्राचा नकाशा</title>
      <desc id="shed-desc">
        पूर्व-पश्चिम दिशेतील रात्रीचा शेड, ड्रिंकर्स, फिडर्स, घरटी, दोन फिरती चरण क्षेत्रे, सावलीची झाडे आणि धूळ
        स्नान कोपरा.
      </desc>
      <defs>
        <marker
          id="arrow"
          markerWidth="10"
          markerHeight="10"
          refX="5"
          refY="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
        <pattern id="fence" width="18" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L18 18M18 0L0 18"
            stroke="var(--muted-foreground)"
            strokeWidth="1"
            opacity="0.45"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1000" height="700" rx="18" fill="var(--card)" />
      <text x="500" y="42" textAnchor="middle" fontSize="25" fontWeight="700" fill="var(--primary)">
        100 ते 200 कोंबड्यांसाठी आदर्श नकाशा
      </text>
      <g stroke="var(--primary)" strokeWidth="3" markerStart="url(#arrow)" markerEnd="url(#arrow)">
        <line x1="185" y1="90" x2="815" y2="90" />
      </g>
      <text x="145" y="98" textAnchor="end" fontSize="22" fontWeight="700" fill="var(--primary)">
        पश्चिम
      </text>
      <text x="855" y="98" fontSize="22" fontWeight="700" fill="var(--primary)">
        पूर्व
      </text>
      <text x="500" y="122" textAnchor="middle" fontSize="17" fill="var(--muted-foreground)">
        शेडची लांबी पूर्व–पश्चिम दिशेने
      </text>

      <rect
        x="100"
        y="155"
        width="800"
        height="180"
        rx="8"
        fill="var(--secondary)"
        stroke="var(--primary)"
        strokeWidth="4"
      />
      <path
        d="M80 165L500 125L920 165"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <text
        x="500"
        y="178"
        textAnchor="middle"
        fontSize="22"
        fontWeight="700"
        fill="var(--primary)"
      >
        छप्पर असलेला रात्रीचा शेड — 200 ते 400 चौ. फूट
      </text>
      <text x="500" y="202" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">
        3 ते 4 इंच कोरडे तूस • वरच्या बाजूने हवा खेळती
      </text>

      <g>
        <rect
          x="125"
          y="225"
          width="190"
          height="82"
          rx="8"
          fill="var(--card)"
          stroke="var(--gold)"
          strokeWidth="2"
        />
        <text
          x="220"
          y="250"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="var(--foreground)"
        >
          घरटी / खुराडे
        </text>
        <text x="220" y="277" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">
          अंधारी एका बाजूला
        </text>
        <text x="220" y="298" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">
          मऊ गवत व कडा
        </text>
      </g>
      <g>
        <circle
          cx="450"
          cy="258"
          r="35"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="3"
        />
        <path d="M425 258H475" stroke="var(--primary)" strokeWidth="4" />
        <text
          x="450"
          y="316"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="var(--foreground)"
        >
          पाणी / ड्रिंकर्स
        </text>
      </g>
      <g>
        <path
          d="M605 226L645 226L636 275H614Z"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="3"
        />
        <ellipse
          cx="625"
          cy="280"
          rx="42"
          ry="12"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="3"
        />
        <text
          x="625"
          y="316"
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="var(--foreground)"
        >
          खाद्य / फिडर्स
        </text>
      </g>
      <rect
        x="785"
        y="325"
        width="90"
        height="25"
        fill="var(--card)"
        stroke="var(--primary)"
        strokeWidth="3"
      />
      <text x="830" y="375" textAnchor="middle" fontSize="16" fill="var(--primary)">
        पक्षींसाठी दार
      </text>

      <rect
        x="100"
        y="350"
        width="800"
        height="260"
        fill="url(#fence)"
        stroke="var(--primary)"
        strokeWidth="4"
      />
      <line
        x1="500"
        y1="350"
        x2="500"
        y2="610"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeDasharray="10 8"
      />
      <rect x="125" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text
        x="300"
        y="405"
        textAnchor="middle"
        fontSize="20"
        fontWeight="700"
        fill="var(--primary)"
      >
        चरण क्षेत्र A — पहिले 15 दिवस
      </text>
      <rect x="525" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text
        x="700"
        y="405"
        textAnchor="middle"
        fontSize="20"
        fontWeight="700"
        fill="var(--primary)"
      >
        चरण क्षेत्र B — पुढील 15 दिवस
      </text>
      <text x="300" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">
        मेथी घास / बरसीम • 6 फूट जाळी
      </text>
      <text x="700" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">
        विश्रांती व नवीन पेरणी • वरची जाळी
      </text>

      <g stroke="var(--primary)" strokeWidth="5" fill="var(--secondary)">
        <path d="M190 555V490" fill="none" />
        <circle cx="190" cy="482" r="45" />
        <path d="M405 555V495" fill="none" />
        <circle cx="405" cy="486" r="42" />
        <path d="M610 555V490" fill="none" />
        <circle cx="610" cy="482" r="45" />
        <path d="M820 555V495" fill="none" />
        <circle cx="820" cy="486" r="42" />
      </g>
      <text
        x="190"
        y="582"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="var(--primary)"
      >
        शेवगा
      </text>
      <text
        x="405"
        y="582"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="var(--primary)"
      >
        तुती
      </text>
      <text
        x="610"
        y="582"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="var(--primary)"
      >
        हादगा
      </text>
      <text
        x="820"
        y="582"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="var(--primary)"
      >
        कडुलिंब
      </text>

      <rect
        x="675"
        y="520"
        width="105"
        height="64"
        rx="12"
        fill="var(--secondary)"
        stroke="var(--gold)"
        strokeWidth="3"
      />
      <text
        x="727"
        y="545"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="var(--foreground)"
      >
        धूळ स्नान
      </text>
      <text x="727" y="566" textAnchor="middle" fontSize="12" fill="var(--foreground)">
        वाळू + राख
      </text>
      <text
        x="500"
        y="650"
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        fill="var(--primary)"
      >
        दोन्ही क्षेत्रे दर 15 दिवसांनी बदला • सुरक्षित कुंपण • मोकळी हवा व सावली
      </text>
      <text x="500" y="678" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">
        नकाशा प्रमाणात नाही; पक्षीसंख्या व जागेनुसार मापे बदलावीत.
      </text>
    </svg>
  );
}

export function renderEbookBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i}>{b.p}</p>;
  if ("h" in b) return <h3 key={i}>{b.h}</h3>;
  if ("note" in b)
    return (
      <p key={i} className="italic text-[#1F2937]">
        ({b.note})
      </p>
    );
  if ("ul" in b)
    return (
      <ul key={i}>
        {b.ul.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    );
  if ("customTable" in b) return <EbookCustomTable key={i} table={b.customTable} />;
  if ("diagram" in b) return <EbookShedDiagram key={i} />;
  return <EbookTable key={i} kind={b.table} />;
}
