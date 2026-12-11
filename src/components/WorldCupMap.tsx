import { useMemo, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-50m.json';

const TARGET_IDS = new Set(['620', '724', '504']); // Portugal, Spain, Morocco
const CONTEXT_IDS = new Set(['250', '012', '788', '020', '732', '380', '826']);

interface CityPoint {
  name: string;
  coords: [number, number];
  country: 'Portugal' | 'Spain' | 'Morocco';
}

const CITIES: CityPoint[] = [
  { name: 'Lisbon', coords: [-9.139, 38.722], country: 'Portugal' },
  { name: 'Algarve', coords: [-7.93, 37.019], country: 'Portugal' },
  { name: 'Madrid', coords: [-3.703, 40.416], country: 'Spain' },
  { name: 'Seville', coords: [-5.984, 37.389], country: 'Spain' },
  { name: 'Tarifa', coords: [-5.605, 36.014], country: 'Spain' },
  { name: 'Tangier', coords: [-5.834, 35.759], country: 'Morocco' },
  { name: 'Chefchaouen', coords: [-5.268, 35.168], country: 'Morocco' },
  { name: 'Casablanca', coords: [-7.589, 33.573], country: 'Morocco' },
];

export function WorldCupMap() {
  const [zoom, setZoom] = useState(1);

  const { geometries, projection, pathGen, cityCoords, roadIberia, roadMorocco, ferryLine } =
    useMemo(() => {
      const topology = countriesAtlas as unknown as Topology<{
        countries: GeometryCollection;
      }>;
      const geojson = feature(topology, topology.objects.countries);

      const proj = geoMercator()
        .center([-4.8, 36.8])
        .scale(1550)
        .translate([400, 260]);

      const pGen = geoPath(proj);

      const filtered = geojson.features.filter((f) => {
        const id = String(f.id ?? '');
        return TARGET_IDS.has(id) || CONTEXT_IDS.has(id);
      });

      const pts = CITIES.map((c) => ({
        ...c,
        xy: proj(c.coords) || [0, 0],
      }));

      const findXY = (name: string) => pts.find((p) => p.name === name)?.xy || [0, 0];

      const lisbon = findXY('Lisbon');
      const algarve = findXY('Algarve');
      const madrid = findXY('Madrid');
      const seville = findXY('Seville');
      const tarifa = findXY('Tarifa');
      const tangier = findXY('Tangier');
      const chef = findXY('Chefchaouen');
      const casa = findXY('Casablanca');

      const iberiaPath = `M ${lisbon[0]} ${lisbon[1]} L ${algarve[0]} ${algarve[1]} L ${seville[0]} ${seville[1]} L ${madrid[0]} ${madrid[1]} M ${seville[0]} ${seville[1]} L ${tarifa[0]} ${tarifa[1]}`;
      const moroccoPath = `M ${tangier[0]} ${tangier[1]} L ${chef[0]} ${chef[1]} M ${tangier[0]} ${tangier[1]} L ${casa[0]} ${casa[1]}`;
      const ferryPath = `M ${tarifa[0]} ${tarifa[1]} L ${tangier[0]} ${tangier[1]}`;

      return {
        geometries: filtered,
        projection: proj,
        pathGen: pGen,
        cityCoords: pts,
        roadIberia: iberiaPath,
        roadMorocco: moroccoPath,
        ferryLine: ferryPath,
      };
    }, []);

  const spainLabel = projection([-3.6, 40.1]) || [420, 150];
  const portugalLabel = projection([-8.1, 39.5]) || [260, 175];
  const moroccoLabel = projection([-6.2, 32.5]) || [350, 390];
  const straitLabel = projection([-5.7, 35.92]) || [360, 290];

  return (
    <div className="w-full rounded-2xl border border-[#641C35]/60 bg-[#090609]/90 p-4 sm:p-6 shadow-[0_20px_70px_rgba(9,6,9,0.9)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#D2B58C]">
            Geographic Route · Natural Earth Projection
          </p>
          <p className="text-xs text-[#956071] mt-0.5">
            Iberian Peninsula, Strait of Gibraltar &amp; Northern Morocco
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#EAE0D8]/80">
          <span className="inline-flex items-center gap-2">
            <span className="h-[2px] w-5 bg-[#D2B58C]" />
            <span>Road Route</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-[2px] w-5 border-t-2 border-dotted border-[#956071]" />
            <span>Ferry Crossing</span>
          </span>

          {/* Zoom Controls for mobile/tablet inspection */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#641C35]/60 bg-[#1A0A11] p-1 ml-auto sm:ml-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
              aria-label="Zoom out map"
              className="h-7 w-7 rounded-full flex items-center justify-center text-[#EAE0D8] hover:bg-[#4A1026] disabled:opacity-40"
              disabled={zoom <= 1}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[10px] tabular-nums text-[#D2B58C]">{zoom}x</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
              aria-label="Zoom in map"
              className="h-7 w-7 rounded-full flex items-center justify-center text-[#EAE0D8] hover:bg-[#4A1026] disabled:opacity-40"
              disabled={zoom >= 2.5}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset map zoom"
                className="h-7 w-7 rounded-full flex items-center justify-center text-[#956071] hover:text-[#EAE0D8]"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div
        className={`relative w-full rounded-xl border border-[#641C35]/40 bg-gradient-to-b from-[#0E070B] to-[#090609] ${
          zoom > 1 ? 'overflow-auto touch-pan-x touch-pan-y max-h-[420px]' : 'overflow-hidden'
        }`}
      >
        <svg
          viewBox="0 0 800 520"
          style={{ width: `${zoom * 100}%`, minWidth: '100%' }}
          className="h-auto block transition-[width] duration-300 ease-out"
          role="img"
          aria-label="Geographically accurate map of Portugal, Spain, the Strait of Gibraltar, and Morocco"
        >
          <defs>
            <filter id="champagneGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle ocean grid */}
          <rect width="800" height="520" fill="#090609" />

          {/* Country Polygons */}
          <g>
            {geometries.map((feat, i) => {
              const id = String(feat.id ?? i);
              const d = pathGen(feat) || '';
              const isSpain = id === '724';
              const isPortugal = id === '620';
              const isMorocco = id === '504';
              const isTarget = isSpain || isPortugal || isMorocco;

              const fill = isSpain
                ? '#4A1026'
                : isPortugal
                ? '#641C35'
                : isMorocco
                ? '#30101D'
                : '#14090E';

              return (
                <path
                  key={id}
                  d={d}
                  fill={fill}
                  stroke={isTarget ? '#D2B58C' : '#30101D'}
                  strokeWidth={isTarget ? 1.25 : 0.7}
                  strokeOpacity={isTarget ? 0.85 : 0.6}
                />
              );
            })}
          </g>

          {/* Road Connections */}
          <path
            d={roadIberia}
            fill="none"
            stroke="#D2B58C"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            filter="url(#champagneGlow)"
          />
          <path
            d={roadMorocco}
            fill="none"
            stroke="#D2B58C"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            filter="url(#champagneGlow)"
          />

          {/* Strait of Gibraltar Ferry Crossing */}
          <path
            d={ferryLine}
            fill="none"
            stroke="#EAE0D8"
            strokeWidth="2.4"
            strokeDasharray="2 4"
          />

          {/* City Markers */}
          {cityCoords.map((city) => (
            <g key={city.name} transform={`translate(${city.xy[0]}, ${city.xy[1]})`}>
              <circle r="4.5" fill="#D2B58C" stroke="#090609" strokeWidth="1.5" />
              <text
                x="8"
                y="3"
                fill="#EAE0D8"
                fontSize="10.5"
                fontFamily="Inter, sans-serif"
                opacity="0.92"
              >
                {city.name}
              </text>
            </g>
          ))}

          {/* Country Labels */}
          <text
            x={portugalLabel[0] - 46}
            y={portugalLabel[1] - 18}
            fill="#D2B58C"
            fontSize="13"
            fontWeight="600"
            letterSpacing="2.5"
          >
            PORTUGAL 🇵🇹
          </text>
          <text
            x={spainLabel[0] - 10}
            y={spainLabel[1] - 32}
            fill="#D2B58C"
            fontSize="14"
            fontWeight="600"
            letterSpacing="3"
          >
            SPAIN 🇪🇸
          </text>
          <text
            x={moroccoLabel[0] - 25}
            y={moroccoLabel[1] + 8}
            fill="#D2B58C"
            fontSize="13.5"
            fontWeight="600"
            letterSpacing="2.8"
          >
            MOROCCO 🇲🇦
          </text>

          {/* Strait of Gibraltar Note */}
          <text
            x={straitLabel[0] + 18}
            y={straitLabel[1] + 5}
            fill="#956071"
            fontSize="9.5"
            letterSpacing="1.2"
          >
            Strait of Gibraltar (Ferry)
          </text>
        </svg>
      </div>
    </div>
  );
}

