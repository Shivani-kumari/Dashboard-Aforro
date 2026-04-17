

const bars = [
    { total: 100, volumePct: 55 },
    { total: 90, volumePct: 60 },
    { total: 75, volumePct: 65 },
    { total: 60, volumePct: 58 },
    { total: 40, volumePct: 50 },
    { total: 48, volumePct: 55 },
  ];
export default function VolumeServiceCard() {
    return (
      <div >
        
  
        {/* Chart */}
        <div className="flex items-end justify-between gap-2.5 h-40 pb-2">
          {bars.map((bar, i) => (
            <div key={i} className="flex flex-col justify-end flex-1 h-full">
              <div
                className="flex flex-col w-2.5 mx-auto"
                style={{ height: `${bar.total}%` }}
              >
                {/* Blue top = Volume */}
                <div
                  className="bg-blue-500 rounded-t"
                  style={{ height: `${bar.volumePct}%` }}
                />
                {/* Green bottom = Services */}
                <div
                  className="bg-emerald-500 rounded-b"
                  style={{ height: `${100 - bar.volumePct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
  
        {/* Legend */}
        <div className="border-t border-gray-100 pt-3 flex items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-xs text-gray-500">Volume</span>
            </div>
            <span className="text-sm font-medium text-gray-900">1,135</span>
          </div>
          <div className="w-px h-9 bg-gray-100" />
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs text-gray-500">Services</span>
            </div>
            <span className="text-sm font-medium text-gray-900">635</span>
          </div>
        </div>
      </div>
    );
  }