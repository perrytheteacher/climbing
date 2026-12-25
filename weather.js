
const sites = [
  { id: 'polsko', latitude: 50.8694, longitude: 15.8694, timezone: 'Europe/Warsaw', tripDates: ['2027-03-26', '2027-03-27'] },
  { id: 'rakousko', latitude: 47.832, longitude: 16.045, timezone: 'Europe/Vienna', tripDates: [] }
];
const dateFormat = new Intl.DateTimeFormat('cs-CZ', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'UTC' });
const measurement = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 0 });

function valueWithUnit(value, unit) {
  return Number.isFinite(value) ? measurement.format(value) + ' ' + unit : '—';
}

async function showWeather(site) {
  const status = document.getElementById(site.id + '-status');
  const container = document.getElementById(site.id + '-data');
  const params = new URLSearchParams({
    latitude: site.latitude, longitude: site.longitude, timezone: site.timezone, forecast_days: '7',
    daily: 'temperature_2m_min,temperature_2m_max,precipitation_probability_max,precipitation_sum,wind_gusts_10m_max'
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, { signal: controller.signal });
    if (!response.ok) throw new Error('Forecast request failed');
    const { daily } = await response.json();
    if (!daily?.time?.length) throw new Error('Missing forecast');

    const table = document.createElement('table');
    table.className = 'forecast';
    table.setAttribute('aria-label', 'Sedmidenní výhled');
    const header = table.createTHead().insertRow();
    for (const label of ['Den', 'Min / max', 'Srážky (%)', 'Srážky (mm)', 'Nárazy']) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      header.append(cell);
    }
    const body = table.createTBody();
    daily.time.forEach((day, i) => {
      const row = body.insertRow();
      const tripDay = site.tripDates.includes(day);
      if (tripDay) row.className = 'trip';
      const date = document.createElement('th');
      date.scope = 'row';
      date.textContent = dateFormat.format(new Date(day + 'T12:00:00Z')) + (tripDay ? ' · výjezd' : '');
      row.append(date);
      const min = valueWithUnit(daily.temperature_2m_min?.[i], '°');
      const max = valueWithUnit(daily.temperature_2m_max?.[i], '°');
      for (const value of [min + ' / ' + max, valueWithUnit(daily.precipitation_probability_max?.[i], '%'), valueWithUnit(daily.precipitation_sum?.[i], 'mm'), valueWithUnit(daily.wind_gusts_10m_max?.[i], 'km/h')]) {
        row.insertCell().textContent = value;
      }
    });
    container.replaceChildren(table);
    const updated = new Intl.DateTimeFormat('cs-CZ', { dateStyle: 'short', timeStyle: 'short', timeZone: site.timezone }).format(new Date());
    status.textContent = 'Načteno ' + updated + ' místního času. Denní minima a maxima jsou v °C.';
  } catch {
    status.textContent = 'Výhled se nepodařilo načíst. Použij odkaz na místní meteorologickou službu níže.';
  } finally {
    clearTimeout(timer);
  }
}
sites.forEach(showWeather);
