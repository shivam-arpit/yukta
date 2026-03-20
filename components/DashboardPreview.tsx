export default function DashboardPreview() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-orange-600">Live Dashboard</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Built for Data-Driven Media Teams
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our platform provides powerful dashboards that give media companies a complete view of advertising performance,
            revenue streams, and operational efficiency. Track everything from campaign performance to sales pipeline in one place.
          </p>
        </div>
        <div className="mt-16 flow-root sm:mt-24">
          <div className="rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl lg:p-4">
            <div className="rounded-md bg-white shadow-2xl ring-1 ring-gray-900/10 overflow-hidden">
              <div className="grid grid-cols-3 gap-4 p-6">
                {/* Top row: two charts */}
                <div className="col-span-2 h-48 rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Campaign Performance</span>
                    <span className="text-xs text-gray-500">Last 30 days</span>
                  </div>
                  <div className="flex items-end h-24 space-x-2">
                    <div className="w-1/5 bg-orange-500 h-16 rounded-t-md"></div>
                    <div className="w-1/5 bg-orange-500 h-20 rounded-t-md"></div>
                    <div className="w-1/5 bg-orange-500 h-24 rounded-t-md"></div>
                    <div className="w-1/5 bg-orange-500 h-14 rounded-t-md"></div>
                    <div className="w-1/5 bg-orange-500 h-10 rounded-t-md"></div>
                  </div>
                </div>
                <div className="h-48 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 p-4 border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Revenue</span>
                    <span className="text-xs text-gray-500">Q2</span>
                  </div>
                  <div className="flex items-center justify-center h-24">
                    <span className="text-3xl font-bold text-green-600">$1.2M</span>
                  </div>
                </div>
                {/* Bottom row: three smaller charts */}
                <div className="h-32 rounded-lg bg-gradient-to-br from-yellow-50 to-amber-50 p-3 border border-gray-200 shadow-sm">
                  <span className="text-xs font-medium text-gray-700">Ad Impressions</span>
                  <div className="text-xl font-bold text-yellow-600 mt-1">2.8M</div>
                </div>
                <div className="h-32 rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 p-3 border border-gray-200 shadow-sm">
                  <span className="text-xs font-medium text-gray-700">Advertiser ROI</span>
                  <div className="text-xl font-bold text-orange-600 mt-1">187%</div>
                </div>
                <div className="col-span-2 h-32 rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 p-3 border border-gray-200 shadow-sm">
                  <span className="text-xs font-medium text-gray-700">Sales Pipeline</span>
                  <div className="flex items-center mt-2 space-x-1">
                    <div className="h-6 w-1/4 bg-orange-400 rounded"></div>
                    <div className="h-6 w-1/4 bg-orange-500 rounded"></div>
                    <div className="h-6 w-1/4 bg-orange-600 rounded"></div>
                    <div className="h-6 w-1/4 bg-orange-700 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}