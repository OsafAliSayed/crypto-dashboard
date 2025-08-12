import { useEffect, useState } from 'react'
import { fetchCoinMarketChart } from '../lib/coingecko'
import { Line } from 'react-chartjs-2'
import { Card, CardContent } from './ui/card'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip
} from 'chart.js'

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip)

export default function CryptoCard({ coin }) {
  const [spark, setSpark] = useState(null)

  useEffect(() => {
    let mounted = true
    fetchCoinMarketChart(coin.id, 7).then(data => {
      if (!mounted) return
      const labels = data.prices.map(p => new Date(p[0]).toLocaleDateString())
      const values = data.prices.map(p => p[1])
      setSpark({ labels, values })
    }).catch(() => {})
    return () => (mounted = false)
  }, [coin.id])

  const priceChange = coin.price_change_percentage_24h
  const isPositive = priceChange >= 0

  return (
    <Card className="group border-0 shadow-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
      <CardContent className="p-4 sm:p-6">
        {/* Header with coin info and price */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <img 
                src={coin.image} 
                alt={coin.name} 
                className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg ring-2 ring-white/20"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-100 mb-1 truncate">{coin.name}</h3>
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{coin.symbol}</p>
                <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full text-muted-foreground flex-shrink-0">
                  #{coin.market_cap_rank}
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-left sm:text-right flex-shrink-0">
            <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: coin.current_price < 1 ? 6 : 2
              }).format(coin.current_price)}
            </div>
            <div className={`inline-flex items-center space-x-1 text-sm font-semibold px-2 py-1 rounded-full ${isPositive 
              ? 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30' 
              : 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/30'
            }`}>
              <svg className={`w-4 h-4 ${isPositive ? 'rotate-0' : 'rotate-180'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span>{Math.abs(priceChange?.toFixed(2) || 0)}%</span>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h4 className="text-xs sm:text-sm font-medium text-muted-foreground">7-Day Price Trend</h4>
            <div className="text-xs text-muted-foreground">
              {spark ? 'Updated' : 'Loading'}
            </div>
          </div>
          <div className="h-20 sm:h-24 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-lg p-2 sm:p-3">
            {spark ? (
              <Line 
                data={{
                  labels: spark.labels,
                  datasets: [{
                    data: spark.values,
                    fill: true,
                    tension: 0.4,
                    borderColor: isPositive ? '#10b981' : '#ef4444',
                    backgroundColor: isPositive 
                      ? 'rgba(16, 185, 129, 0.1)' 
                      : 'rgba(239, 68, 68, 0.1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    pointHoverBackgroundColor: isPositive ? '#10b981' : '#ef4444',
                    pointHoverBorderColor: '#ffffff',
                    pointHoverBorderWidth: 2,
                  }]
                }} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      mode: 'index',
                      intersect: false,
                      backgroundColor: 'rgba(0, 0, 0, 0.8)',
                      titleColor: '#ffffff',
                      bodyColor: '#ffffff',
                      borderColor: isPositive ? '#10b981' : '#ef4444',
                      borderWidth: 1,
                      cornerRadius: 8,
                      callbacks: {
                        title: (context) => {
                          return `${coin.symbol.toUpperCase()} Price`
                        },
                        label: (context) => {
                          return `$${Number(context.parsed.y).toLocaleString()}`
                        }
                      }
                    }
                  },
                  scales: {
                    x: { display: false },
                    y: { display: false }
                  },
                  interaction: {
                    mode: 'index',
                    intersect: false,
                  }
                }}
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-2 border-muted-foreground border-t-transparent"></div>
                  <span className="hidden sm:inline">Loading 7-day chart...</span>
                  <span className="sm:hidden">Loading...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 sm:p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Market Cap</span>
            </div>
            <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              ${(coin.market_cap / 1e9).toFixed(2)}B
            </div>
            <div className="text-xs text-muted-foreground truncate">
              ${Number(coin.market_cap).toLocaleString()}
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 sm:p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">24h Volume</span>
            </div>
            <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              ${(coin.total_volume / 1e9).toFixed(2)}B
            </div>
            <div className="text-xs text-muted-foreground truncate">
              ${Number(coin.total_volume).toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
