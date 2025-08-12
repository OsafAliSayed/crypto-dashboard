import axios from 'axios'

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3'

export async function fetchTopCoins(limit = 5) {
  const vs_currency = 'usd'
  const url = `${COINGECKO_BASE}/coins/markets?vs_currency=${vs_currency}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`
  const res = await axios.get(url)
  return res.data
}

export async function fetchCoinMarketChart(id, days = 7) {
  const url = `${COINGECKO_BASE}/coins/${id}/market_chart?vs_currency=usd&days=${days}`
  const res = await axios.get(url)
  return res.data
}
