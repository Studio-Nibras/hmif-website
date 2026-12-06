import { Card, Loading } from "../../../../components/ui";
import usePublicationActivity from "../hooks/usePublicationActivity";

const chart = {
  width: 720,
  height: 280,
  left: 44,
  right: 700,
  top: 24,
  bottom: 220,
};

export default function PublicationActivity() {
  const { activity, loading, error } = usePublicationActivity();
  const maximum = Math.max(
    3,
    Math.ceil(Math.max(...activity.map((item) => Number(item.total) || 0), 0) / 3) *
      3,
  );
  const plotHeight = chart.bottom - chart.top;
  const plotWidth = chart.right - chart.left;
  const points = activity.map((item, index) => ({
    ...item,
    x:
      activity.length > 1
        ? chart.left + (index * plotWidth) / (activity.length - 1)
        : chart.left + plotWidth / 2,
    y:
      chart.bottom -
      ((Number(item.total) || 0) / maximum) * plotHeight,
  }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = points.length
    ? `${linePath} L ${points.at(-1).x} ${chart.bottom} L ${points[0].x} ${chart.bottom} Z`
    : "";
  const total = activity.reduce(
    (sum, item) => sum + (Number(item.total) || 0),
    0,
  );

  return (
    <Card
      as="section"
      className="rounded-3xl border-slate-200/80 p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-base font-extrabold text-hmif-navy">
            Aktivitas publikasi
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Berita yang diterbitkan selama enam bulan terakhir.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-xl bg-hmif-teal/5 px-3 py-2 text-xs font-bold text-hmif-teal">
          <span className="size-1.5 rounded-full bg-hmif-teal" />
          {total} publikasi
        </span>
      </div>

      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <Loading label="Memuat aktivitas publikasi..." />
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-5 flex min-h-56 items-center justify-center rounded-2xl bg-red-50 px-5 text-center"
        >
          <p className="text-sm text-red-600">{error}</p>
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-2xl bg-slate-50/80 p-3 sm:p-4">
          <svg
            role="img"
            aria-labelledby="publication-chart-title publication-chart-description"
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            className="h-auto min-w-[560px] w-full"
          >
            <title id="publication-chart-title">
              Tren publikasi enam bulan terakhir
            </title>
            <desc id="publication-chart-description">
              Grafik garis menunjukkan jumlah berita yang diterbitkan per bulan.
            </desc>
            <defs>
              <linearGradient
                id="publication-area-gradient"
                x1="0"
                x2="0"
                y1="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#07536a" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#07536a" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[0, 1, 2, 3].map((step) => {
              const ratio = step / 3;
              const y = chart.top + ratio * plotHeight;
              const value = Math.round(maximum * (1 - ratio));

              return (
                <g key={step}>
                  <line
                    x1={chart.left}
                    y1={y}
                    x2={chart.right}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray={step === 3 ? undefined : "3 6"}
                  />
                  <text
                    x={chart.left - 12}
                    y={y + 4}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize="11"
                  >
                    {value}
                  </text>
                </g>
              );
            })}

            {areaPath && (
              <path d={areaPath} fill="url(#publication-area-gradient)" />
            )}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#07536a"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
            )}

            {points.map((point, index) => {
              const isLatest = index === points.length - 1;

              return (
                <g key={`${point.month}-${index}`}>
                  <title>
                    {point.total} publikasi pada {point.month}
                  </title>
                  {isLatest && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="10"
                      fill="#07536a"
                      fillOpacity="0.1"
                    />
                  )}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isLatest ? 5 : 4}
                    fill={isLatest ? "#07536a" : "#ffffff"}
                    stroke="#07536a"
                    strokeWidth="2.5"
                  />
                  <text
                    x={point.x}
                    y={chart.height - 18}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="11"
                    fontWeight={isLatest ? "700" : "500"}
                  >
                    {point.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </Card>
  );
}
