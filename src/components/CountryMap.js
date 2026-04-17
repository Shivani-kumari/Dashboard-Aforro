
  import { ComposableMap, Geographies, Geography } from "react-simple-maps";
const highlightedCountries = {
    "United States of America": "#f59e0b",
    Brazil: "#ef4444",
    China: "#8b5cf6",
    India: "#14b8a6",
    "Saudi Arabia": "#10b981",
    "South Africa": "#3b82f6",
    Indonesia: "#22c55e",
  };
  const geoUrl =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";
export default function CountryMap() {
    return (
      <div>
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>
          Sales Mapping by Country
        </h2>
  
        <ComposableMap projectionConfig={{ scale: 140 }}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryName = geo.properties.name;
                const fillColor = highlightedCountries[countryName] || "#e5e7eb";
  
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fillColor}
                    stroke="#ffffff"
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#111827", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>
    );
  }