import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  REPORT_CATEGORIES,
  type GeneratedReport,
  type ReportChartData,
  type ReportFilterCriteria,
  type ReportStatItem,
  type ReportTableData,
} from '../data/reportData';
import { DEMO_RISK_MAP_LOCATIONS, RISK_COLORS } from '../data/riskMapData';
import { DEMO_WEATHER_REGIONS } from '../data/weatherData';
import {
  DEMO_SATELLITE_LOCATIONS,
  DEMO_SATELLITE_REGIONS,
  classifyNdvi,
} from '../data/satelliteData';
import { DEMO_EARLY_WARNING_ALERTS } from '../data/alertData';
import {
  DEMO_HISTORICAL_EVENTS,
  HISTORICAL_YEARS,
  SUPPORTED_STATES,
} from '../data/historicalData';

const PROJECT_TITLE = 'Predictive Landslide Risk Assessment and Early Warning Framework';

function formatDateRangeLabel(fromDate: string, toDate: string): string {
  if (!fromDate && !toDate) return 'All Available Demonstration Periods';
  if (fromDate && toDate) return `${fromDate} to ${toDate}`;
  if (fromDate) return `From ${fromDate} onwards`;
  return `Up to ${toDate}`;
}

function matchesRegionText(candidateValues: string[], selectedRegion: string): boolean {
  if (selectedRegion === 'All') return true;
  const target = selectedRegion.toLowerCase();
  return candidateValues.some(
    (v) => v.toLowerCase().includes(target) || target.includes(v.toLowerCase())
  );
}

/**
 * Normalizes weather history date labels ("Nov 25".."Dec 01") to 2026 ISO dates
 * so date-range filters can accurately evaluate whether the 7-day weather window overlaps.
 */
function weatherLabelToIso(label: string): string {
  const [monthStr, dayStr] = label.split(' ');
  const monthNum = monthStr === 'Nov' ? '11' : monthStr === 'Dec' ? '12' : '01';
  return `2026-${monthNum}-${dayStr.padStart(2, '0')}`;
}

function isDateWithinRange(isoDate: string, fromDate: string, toDate: string): boolean {
  if (fromDate && isoDate < fromDate) return false;
  if (toDate && isoDate > toDate) return false;
  return true;
}

/**
 * Generates a structured report solely from existing demonstration datasets.
 * Designed so a future FastAPI service can supply identical GeneratedReport payloads.
 */
export function generateReport(
  filters: ReportFilterCriteria,
  generatedAtTimestamp: string
): GeneratedReport {
  const categoryMeta =
    REPORT_CATEGORIES.find((c) => c.id === filters.reportType) ?? REPORT_CATEGORIES[0];

  const stateLabel =
    filters.state === 'All' ? 'All Six Supported States' : filters.state;
  const regionLabel =
    filters.region === 'All' ? 'All Available Regions' : filters.region;
  const reportingPeriod = formatDateRangeLabel(filters.fromDate, filters.toDate);

  // 1. Filter Risk Map locations
  const riskLocations = DEMO_RISK_MAP_LOCATIONS.filter((loc) => {
    if (filters.state !== 'All' && loc.state !== filters.state) return false;
    return matchesRegionText([loc.district, loc.name], filters.region);
  });

  // 2. Filter Weather profiles & 7-day daily records
  const weatherProfiles = DEMO_WEATHER_REGIONS.filter((w) => {
    if (filters.state !== 'All' && w.state !== filters.state) return false;
    return matchesRegionText([w.regionName], filters.region);
  });

  // 3. Filter Historical landslide events (date filter applies strictly)
  const historicalEvents = DEMO_HISTORICAL_EVENTS.filter((ev) => {
    if (filters.state !== 'All' && ev.state !== filters.state) return false;
    if (!matchesRegionText([ev.district, ev.location], filters.region)) return false;
    return isDateWithinRange(ev.eventDate, filters.fromDate, filters.toDate);
  });

  // 4. Filter Satellite NDVI locations
  const satelliteLocations = DEMO_SATELLITE_LOCATIONS.filter((loc) => {
    if (filters.state !== 'All' && loc.state !== filters.state) return false;
    if (!matchesRegionText([loc.district, loc.locationName], filters.region)) return false;
    const obsIso = loc.observationDate.slice(0, 10);
    return isDateWithinRange(obsIso, filters.fromDate, filters.toDate);
  });

  // 5. Filter Early Warning Alerts
  const alerts = DEMO_EARLY_WARNING_ALERTS.filter((alt) => {
    if (filters.state !== 'All' && alt.state !== filters.state) return false;
    if (!matchesRegionText([alt.region, alt.locationName], filters.region)) return false;
    const createdIso = alt.createdAt.slice(0, 10);
    return isDateWithinRange(createdIso, filters.fromDate, filters.toDate);
  });

  const statistics: ReportStatItem[] = [];
  const charts: ReportChartData[] = [];
  const tables: ReportTableData[] = [];
  const unavailableNotes: string[] = [];
  let summary = '';
  let totalRecordsCount = 0;

  // Helper builders per section so Comprehensive Report can compose them cleanly
  const appendRegionalRiskSection = () => {
    const counts = { Low: 0, Moderate: 0, High: 0, Critical: 0 };
    riskLocations.forEach((l) => {
      counts[l.riskLevel]++;
    });

    const avgScore =
      riskLocations.length > 0
        ? Math.round(
            riskLocations.reduce((acc, l) => acc + l.riskScore, 0) / riskLocations.length
          )
        : 0;

    statistics.push(
      {
        label: 'Monitored Locations (Demo)',
        value: riskLocations.length,
        subtext: `${stateLabel}`,
      },
      {
        label: 'Critical / High Risk',
        value: counts.Critical + counts.High,
        subtext: `${counts.Critical} Critical, ${counts.High} High`,
      },
      {
        label: 'Moderate / Low Risk',
        value: counts.Moderate + counts.Low,
        subtext: `${counts.Moderate} Moderate, ${counts.Low} Low`,
      },
      {
        label: 'Mean Demo Risk Score',
        value: riskLocations.length > 0 ? `${avgScore} / 100` : 'Unavailable',
        subtext: 'Static illustrative risk index',
      }
    );

    charts.push({
      id: 'risk-dist-chart',
      title: 'Risk Category Distribution (Demonstration)',
      subtitle: 'Count of illustrative locations by risk classification',
      type: 'bar',
      xKey: 'category',
      data: [
        { category: 'Low', count: counts.Low },
        { category: 'Moderate', count: counts.Moderate },
        { category: 'High', count: counts.High },
        { category: 'Critical', count: counts.Critical },
      ],
      series: [{ key: 'count', label: 'Locations', color: RISK_COLORS.High.hex }],
    });

    tables.push({
      id: 'risk-locations-table',
      title: 'Geographical Risk & Environmental Parameters (Demo)',
      subtitle: 'Slope, elevation, 24h rainfall, soil moisture, and NDVI from Risk Map dataset',
      columns: [
        'Location',
        'District / State',
        'Risk Level',
        'Score',
        'Slope',
        'Elev (m)',
        'Rain 24h',
        'Moisture',
        'NDVI',
      ],
      rows: riskLocations.map((l) => [
        l.name,
        `${l.district}, ${l.state}`,
        l.riskLevel,
        `${l.riskScore}/100`,
        `${l.slopeDegrees}°`,
        l.elevationMeters,
        `${l.rainfall24hMm} mm`,
        `${l.soilMoisturePct}%`,
        l.ndvi.toFixed(2),
      ]),
      emptyMessage: 'No demonstration risk locations match the selected state/region filter.',
    });

    if (riskLocations.length === 0) {
      unavailableNotes.push(
        `No Risk Map demonstration locations matched region "${regionLabel}" in ${stateLabel}.`
      );
    }
    if (filters.fromDate || filters.toDate) {
      unavailableNotes.push(
        'Risk Map environmental parameters represent static snapshot demonstration records and are not time-series filtered by date.'
      );
    }
    totalRecordsCount += riskLocations.length;
  };

  const appendWeatherSection = () => {
    const matchedProfiles =
      weatherProfiles.length > 0
        ? weatherProfiles
        : filters.state !== 'All'
        ? DEMO_WEATHER_REGIONS.filter((w) => w.state === filters.state)
        : [];

    if (matchedProfiles.length === 0) {
      statistics.push(
        { label: 'Temperature (Demo)', value: 'Unavailable', subtext: 'No matching weather region' },
        { label: 'Relative Humidity', value: 'Unavailable' },
        { label: 'Daily Rainfall', value: 'Unavailable' },
        { label: '7-Day Accumulated', value: 'Unavailable' }
      );
      unavailableNotes.push(
        `Weather demonstration data is unavailable for "${regionLabel}" in ${stateLabel}.`
      );
      return;
    }

    const avgTemp = (
      matchedProfiles.reduce((s, w) => s + w.currentSummary.temperatureC, 0) /
      matchedProfiles.length
    ).toFixed(1);
    const avgHum = Math.round(
      matchedProfiles.reduce((s, w) => s + w.currentSummary.humidityPct, 0) /
        matchedProfiles.length
    );
    const avgDailyRain = (
      matchedProfiles.reduce((s, w) => s + w.currentSummary.dailyRainfallMm, 0) /
      matchedProfiles.length
    ).toFixed(1);
    const avgAccumRain = (
      matchedProfiles.reduce((s, w) => s + w.currentSummary.sevenDayAccumulatedMm, 0) /
      matchedProfiles.length
    ).toFixed(1);
    const avgThreshold = Math.round(
      matchedProfiles.reduce((s, w) => s + w.defaultThresholdMm, 0) / matchedProfiles.length
    );

    const pctReached = Math.round((Number(avgDailyRain) / Math.max(avgThreshold, 1)) * 100);
    const thresholdStatus =
      pctReached >= 100
        ? 'Above threshold'
        : pctReached >= 75
        ? 'Near threshold'
        : 'Below threshold';

    statistics.push(
      {
        label: 'Mean Temperature (Demo)',
        value: `${avgTemp} °C`,
        subtext: `${matchedProfiles.length} regional profile(s)`,
      },
      {
        label: 'Relative Humidity (Demo)',
        value: `${avgHum}%`,
        subtext: 'Demonstration atmospheric average',
      },
      {
        label: 'Daily Rainfall (Demo)',
        value: `${avgDailyRain} mm`,
        subtext: `${pctReached}% of ${avgThreshold} mm limit (${thresholdStatus})`,
      },
      {
        label: '7-Day Accumulated (Demo)',
        value: `${avgAccumRain} mm`,
        subtext: 'Window: Nov 25 – Dec 01, 2026',
      }
    );

    // Aggregate 7-day trend across matched profiles, honoring date filters if applicable
    const dayCount = matchedProfiles[0].sevenDayHistory.length;
    const historyChartData: Record<string, string | number>[] = [];

    for (let i = 0; i < dayCount; i++) {
      const dateLabel = matchedProfiles[0].sevenDayHistory[i].date;
      const iso = weatherLabelToIso(dateLabel);
      if (!isDateWithinRange(iso, filters.fromDate, filters.toDate)) continue;

      const avgDay = Number(
        (
          matchedProfiles.reduce((s, p) => s + p.sevenDayHistory[i].dailyRainfallMm, 0) /
          matchedProfiles.length
        ).toFixed(1)
      );
      const avgAcc = Number(
        (
          matchedProfiles.reduce((s, p) => s + p.sevenDayHistory[i].accumulatedRainfallMm, 0) /
          matchedProfiles.length
        ).toFixed(1)
      );
      historyChartData.push({
        date: dateLabel,
        dailyRainfallMm: avgDay,
        accumulatedRainfallMm: avgAcc,
        thresholdMm: avgThreshold,
      });
    }

    if (historyChartData.length > 0) {
      charts.push({
        id: 'weather-rain-chart',
        title: '7-Day Rainfall & Reference Threshold (Demo)',
        subtitle: 'Daily precipitation (mm) vs. regional reference threshold',
        type: 'grouped-bar',
        xKey: 'date',
        unit: 'mm',
        data: historyChartData,
        series: [
          { key: 'dailyRainfallMm', label: 'Daily Rainfall (mm)', color: '#0284c7' },
          { key: 'thresholdMm', label: 'Reference Threshold (mm)', color: '#e11d48' },
        ],
      });
    } else {
      unavailableNotes.push(
        `No weather daily records fall within the selected date range (${reportingPeriod}). Weather demonstration records cover Nov 25 – Dec 01, 2026.`
      );
    }

    tables.push({
      id: 'weather-regions-table',
      title: 'Regional Weather & Rainfall Threshold Summary (Demo)',
      columns: [
        'State',
        'Region',
        'Temp (°C)',
        'Humidity',
        'Daily Rain',
        '7-Day Total',
        'Ref Threshold',
        'Status',
      ],
      rows: matchedProfiles.map((w) => {
        const pct = Math.round((w.currentSummary.dailyRainfallMm / w.defaultThresholdMm) * 100);
        const st =
          pct >= 100 ? 'Above threshold' : pct >= 75 ? 'Near threshold' : 'Below threshold';
        return [
          w.state,
          w.regionName,
          w.currentSummary.temperatureC.toFixed(1),
          `${w.currentSummary.humidityPct}%`,
          `${w.currentSummary.dailyRainfallMm.toFixed(1)} mm`,
          `${w.currentSummary.sevenDayAccumulatedMm.toFixed(1)} mm`,
          `${w.defaultThresholdMm} mm`,
          `${st} (${pct}%)`,
        ];
      }),
      emptyMessage: 'No weather profiles available for the current filter.',
    });

    if (filters.region !== 'All' && weatherProfiles.length === 0) {
      unavailableNotes.push(
        `District-level weather series for "${filters.region}" is unavailable; showing state-level regional profile for ${filters.state} instead.`
      );
    }
    totalRecordsCount += matchedProfiles.length;
  };

  const appendHistoricalSection = () => {
    const affectedStates = new Set(historicalEvents.map((e) => e.state)).size;
    const criticalOrHigh = historicalEvents.filter(
      (e) => e.severity === 'Critical' || e.severity === 'High'
    ).length;
    const withRainfall = historicalEvents.filter((e) => e.rainfall24hMm !== null).length;

    statistics.push(
      {
        label: 'Historical Events (Demo)',
        value: historicalEvents.length,
        subtext: `Period: ${reportingPeriod}`,
      },
      {
        label: 'Affected States',
        value: `${affectedStates} / 6`,
        subtext: 'Within six supported states',
      },
      {
        label: 'High / Critical Events',
        value: criticalOrHigh,
        subtext: 'Illustrative severity tiers',
      },
      {
        label: 'Events with Rainfall Data',
        value: `${withRainfall} / ${historicalEvents.length}`,
        subtext: `${historicalEvents.length - withRainfall} marked Unavailable`,
      }
    );

    charts.push({
      id: 'historical-yearly-chart',
      title: 'Yearly Historical Event Summary (Demo)',
      subtitle: 'Event count per year matching selected filters',
      type: 'bar',
      xKey: 'year',
      data: HISTORICAL_YEARS.map((yr) => ({
        year: String(yr),
        events: historicalEvents.filter((e) => e.year === yr).length,
      })),
      series: [{ key: 'events', label: 'Demo Events', color: '#0f172a' }],
    });

    charts.push({
      id: 'historical-state-chart',
      title: 'Regional Event Distribution (Demo)',
      subtitle: 'Event count across the six supported states',
      type: 'bar',
      xKey: 'state',
      data: SUPPORTED_STATES.map((st) => ({
        state: st === 'Himachal Pradesh' ? 'Himachal' : st,
        events: historicalEvents.filter((e) => e.state === st).length,
      })),
      series: [{ key: 'events', label: 'Events', color: '#e11d48' }],
    });

    tables.push({
      id: 'historical-events-table',
      title: 'Historical Landslide Demonstration Records',
      columns: ['Event ID', 'Date', 'Location', 'State', 'Severity', '24h Rainfall', 'Reported Impact'],
      rows: historicalEvents.map((ev) => [
        ev.id,
        ev.eventDate,
        ev.location,
        ev.state,
        ev.severity,
        ev.rainfall24hMm !== null ? `${ev.rainfall24hMm} mm` : 'Unavailable',
        ev.reportedImpact ?? 'Unavailable',
      ]),
      emptyMessage: 'No historical demonstration events match the selected state, region, or date filters.',
    });

    if (historicalEvents.some((e) => e.rainfall24hMm === null || e.reportedImpact === null)) {
      unavailableNotes.push(
        'Selected historical entries with missing rainfall or impact fields are explicitly marked "Unavailable" rather than interpolated.'
      );
    }
    totalRecordsCount += historicalEvents.length;
  };

  const appendSatelliteSection = () => {
    const matchedRegSummary =
      filters.state === 'All'
        ? DEMO_SATELLITE_REGIONS[0]
        : DEMO_SATELLITE_REGIONS.find((r) => r.state === filters.state) ?? DEMO_SATELLITE_REGIONS[0];

    const avgNdvi =
      satelliteLocations.length > 0
        ? Number(
            (
              satelliteLocations.reduce((s, l) => s + l.ndvi, 0) / satelliteLocations.length
            ).toFixed(2)
          )
        : null;

    const avgPrevNdvi =
      satelliteLocations.length > 0
        ? Number(
            (
              satelliteLocations.reduce((s, l) => s + l.previousNdvi, 0) /
              satelliteLocations.length
            ).toFixed(2)
          )
        : null;

    const category = avgNdvi !== null ? classifyNdvi(avgNdvi) : 'Unavailable';

    statistics.push(
      {
        label: 'Average NDVI (Demo)',
        value: avgNdvi !== null ? avgNdvi.toFixed(2) : 'Unavailable',
        subtext:
          avgNdvi !== null && avgPrevNdvi !== null
            ? `Previous period avg: ${avgPrevNdvi.toFixed(2)}`
            : 'No records in selected range',
      },
      {
        label: 'Vegetation Classification',
        value: category,
        subtext: 'Normalized Difference Vegetation Index',
      },
      {
        label: 'Latest Obs. Date (Demo)',
        value:
          satelliteLocations.length > 0 ? matchedRegSummary.latestObservationDate : 'Unavailable',
        subtext: `Baseline: ${matchedRegSummary.previousObservationDate}`,
      },
      {
        label: 'Sampled Locations',
        value: satelliteLocations.length,
        subtext: 'Illustrative NDVI points',
      }
    );

    if (satelliteLocations.length > 0) {
      charts.push({
        id: 'satellite-ndvi-chart',
        title: 'Historical NDVI Comparison (Demo)',
        subtitle: 'Previous vs. latest observation period NDVI across filtered locations',
        type: 'grouped-bar',
        xKey: 'location',
        data: satelliteLocations.map((l) => ({
          location: l.locationName.replace(' (Demo)', ''),
          previousNdvi: l.previousNdvi,
          currentNdvi: l.ndvi,
        })),
        series: [
          { key: 'previousNdvi', label: 'Previous Period (Oct Demo)', color: '#94a3b8' },
          { key: 'currentNdvi', label: 'Latest Period (Nov Demo)', color: '#15803d' },
        ],
      });
    } else {
      unavailableNotes.push(
        `No satellite NDVI demonstration observations match the selected region/date filters (${reportingPeriod}).`
      );
    }

    tables.push({
      id: 'satellite-ndvi-table',
      title: 'Satellite NDVI Observations (Demonstration)',
      columns: ['Location', 'State', 'Obs. Date', 'Prev NDVI', 'Current NDVI', 'Change', 'Category'],
      rows: satelliteLocations.map((l) => [
        l.locationName,
        l.state,
        l.observationDate,
        l.previousNdvi.toFixed(2),
        l.ndvi.toFixed(2),
        `${l.ndviChange >= 0 ? '+' : ''}${l.ndviChange.toFixed(2)}`,
        l.vegetationCategory,
      ]),
      emptyMessage: 'No satellite NDVI demonstration records match the selected criteria.',
    });

    totalRecordsCount += satelliteLocations.length;
  };

  const appendAlertsSection = () => {
    const active = alerts.filter((a) => a.status === 'Active').length;
    const acknowledged = alerts.filter((a) => a.status === 'Acknowledged').length;
    const resolved = alerts.filter((a) => a.status === 'Resolved').length;

    const sevCounts = {
      Critical: alerts.filter((a) => a.riskSeverity === 'Critical').length,
      High: alerts.filter((a) => a.riskSeverity === 'High').length,
      Moderate: alerts.filter((a) => a.riskSeverity === 'Moderate').length,
      Low: alerts.filter((a) => a.riskSeverity === 'Low').length,
    };

    statistics.push(
      { label: 'Total Alerts (Demo)', value: alerts.length, subtext: 'Matching filter criteria' },
      { label: 'Active Alerts', value: active, subtext: 'Unresolved demonstration items' },
      { label: 'Acknowledged Alerts', value: acknowledged, subtext: 'Reviewed in local demo log' },
      { label: 'Resolved Alerts', value: resolved, subtext: 'Archived demonstration alerts' }
    );

    charts.push({
      id: 'alerts-severity-chart',
      title: 'Alert Severity Distribution (Demo)',
      subtitle: 'Breakdown of filtered demonstration alerts by severity tier',
      type: 'bar',
      xKey: 'severity',
      data: [
        { severity: 'Critical', count: sevCounts.Critical },
        { severity: 'High', count: sevCounts.High },
        { severity: 'Moderate', count: sevCounts.Moderate },
        { severity: 'Low', count: sevCounts.Low },
      ],
      series: [{ key: 'count', label: 'Alerts', color: '#dc2626' }],
    });

    tables.push({
      id: 'alerts-list-table',
      title: 'Early Warning Alert Records (Demonstration)',
      columns: ['Alert ID', 'Title', 'Location & State', 'Severity', 'Status', 'Created At'],
      rows: alerts.map((a) => [
        a.id,
        a.title,
        `${a.locationName}, ${a.state}`,
        a.riskSeverity,
        a.status,
        a.createdAt,
      ]),
      emptyMessage: 'No demonstration alerts match the selected state, region, or date filters.',
    });

    if (alerts.length === 0) {
      unavailableNotes.push(
        `No Early Warning Alert demonstration records matched ${stateLabel} (${reportingPeriod}).`
      );
    }
    totalRecordsCount += alerts.length;
  };

  // Assemble report based on selected report category
  switch (filters.reportType) {
    case 'regional-risk':
      appendRegionalRiskSection();
      summary = `Regional Risk Assessment demonstration report covering ${riskLocations.length} illustrative location(s) across ${stateLabel} (${regionLabel}). Summarizes static susceptibility classifications and environmental parameters prepared for future FastAPI/GIS integration.`;
      break;

    case 'weather-rainfall':
      appendWeatherSection();
      summary = `Weather and Rainfall demonstration report for ${stateLabel} (${regionLabel}) covering illustrative temperature, relative humidity, 7-day daily precipitation, accumulated rainfall, and configurable threshold status.`;
      break;

    case 'historical-landslide':
      appendHistoricalSection();
      summary = `Historical Landslide demonstration report compiling ${historicalEvents.length} illustrative past event record(s) across ${stateLabel} (${reportingPeriod}), including yearly trends, state distribution, and explicit disclosure of unavailable rainfall or impact entries.`;
      break;

    case 'satellite-ndvi':
      appendSatelliteSection();
      summary = `Satellite and Vegetation (NDVI) demonstration report evaluating ${satelliteLocations.length} illustrative observation point(s) in ${stateLabel}, comparing current and previous demonstration NDVI periods.`;
      break;

    case 'early-warning-alerts':
      appendAlertsSection();
      summary = `Early Warning Alerts demonstration report summarizing ${alerts.length} alert record(s) in ${stateLabel} (${reportingPeriod}) across Active, Acknowledged, and Resolved lifecycle states.`;
      break;

    case 'comprehensive':
    default:
      appendRegionalRiskSection();
      appendWeatherSection();
      appendHistoricalSection();
      appendSatelliteSection();
      appendAlertsSection();
      summary = `Comprehensive Regional demonstration report integrating risk assessments, meteorological trends, historical landslide archive entries, satellite NDVI snapshots, and early warning alerts for ${stateLabel} (${regionLabel}) during ${reportingPeriod}.`;
      break;
  }

  return {
    projectTitle: PROJECT_TITLE,
    reportTitle: categoryMeta.title,
    reportType: filters.reportType,
    selectedState: stateLabel,
    selectedRegion: regionLabel,
    reportingPeriod,
    generatedAt: generatedAtTimestamp,
    summary,
    statistics,
    charts,
    tables,
    unavailableNotes,
    provenanceDisclaimer:
      'DEMONSTRATION DATA DISCLAIMER: All metrics, spatial records, rainfall observations, NDVI scores, and alert histories in this report are static illustrative demonstration datasets created for system design validation. They do not represent real-time monitoring, validated machine learning predictions, or official government hazard advisories.',
    totalRecordsCount,
    isDemonstration: true,
  };
}

/**
 * Converts a rendered Recharts SVG DOM element to a PNG data URL so jsPDF can embed crisp chart graphics.
 */
async function svgToPngDataUrl(svgElement: SVGSVGElement): Promise<{
  dataUrl: string;
  aspectRatio: number;
} | null> {
  try {
    const rect = svgElement.getBoundingClientRect();
    const width = Math.max(rect.width, 520);
    const height = Math.max(rect.height, 240);

    const cloned = svgElement.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    cloned.setAttribute('width', String(width));
    cloned.setAttribute('height', String(height));

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(cloned);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const scale = 2;
        const canvas = document.createElement('canvas');
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          aspectRatio: height / width,
        });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  } catch {
    return null;
  }
}

/**
 * Generates and downloads an actual multi-page PDF document using jsPDF + jspdf-autotable.
 */
export async function exportReportToPdf(
  report: GeneratedReport,
  chartContainers?: HTMLElement[]
): Promise<string> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  let cursorY = 16;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > pageHeight - 20) {
      doc.addPage();
      cursorY = 18;
    }
  };

  // Top Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 30, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(report.projectTitle.toUpperCase(), margin, 10);

  doc.setFontSize(15);
  doc.text(report.reportTitle, margin, 19);

  doc.setFillColor(245, 158, 11); // amber-500 badge
  doc.roundedRect(margin, 22, 56, 5.5, 1, 1, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(7);
  doc.text('ILLUSTRATIVE DEMONSTRATION DATA', margin + 2.5, 25.8);

  cursorY = 38;

  // Report Metadata Grid
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, cursorY, contentWidth, 24, 2, 2, 'FD');

  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('SELECTED STATE:', margin + 4, cursorY + 6.5);
  doc.text('REGION / FILTER:', margin + 92, cursorY + 6.5);
  doc.text('REPORTING PERIOD:', margin + 4, cursorY + 13.5);
  doc.text('GENERATED AT:', margin + 92, cursorY + 13.5);
  doc.text('RECORDS INCLUDED:', margin + 4, cursorY + 20.5);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.text(report.selectedState, margin + 35, cursorY + 6.5);
  doc.text(report.selectedRegion, margin + 123, cursorY + 6.5);
  doc.text(report.reportingPeriod, margin + 38, cursorY + 13.5);
  doc.text(report.generatedAt, margin + 120, cursorY + 13.5);
  doc.text(`${report.totalRecordsCount} demonstration record(s)`, margin + 38, cursorY + 20.5);

  cursorY += 30;

  // Executive Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Executive Summary', margin, cursorY);
  cursorY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const summaryLines = doc.splitTextToSize(report.summary, contentWidth);
  doc.text(summaryLines, margin, cursorY);
  cursorY += summaryLines.length * 4.5 + 5;

  // Key Statistics Section
  if (report.statistics.length > 0) {
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Key Summary Statistics (Demonstration)', margin, cursorY);
    cursorY += 4;

    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin },
      head: [['Metric', 'Value', 'Context']],
      body: report.statistics.map((s) => [s.label, String(s.value), s.subtext ?? '—']),
      theme: 'grid',
      headStyles: { fillColor: [30, 41, 59], fontSize: 8.5, fontStyle: 'bold' },
      bodyStyles: { fontSize: 8.5, textColor: [30, 41, 59] },
      alternateRowStyles: { fillColor: [248, 250, 252] },
    });

    const lastTableY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY;
    cursorY = (lastTableY ?? cursorY + 20) + 8;
  }

  // Embed Rendered Charts if provided
  if (chartContainers && chartContainers.length > 0) {
    for (let idx = 0; idx < chartContainers.length; idx++) {
      const container = chartContainers[idx];
      const svg = container.querySelector('svg.recharts-surface') as SVGSVGElement | null;
      if (!svg) continue;

      const png = await svgToPngDataUrl(svg);
      if (!png) continue;

      const chartMeta = report.charts[idx];
      const imgWidth = contentWidth;
      const imgHeight = Math.min(imgWidth * png.aspectRatio, 74);

      ensureSpace(imgHeight + 18);

      if (chartMeta) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(15, 23, 42);
        doc.text(chartMeta.title, margin, cursorY);
        cursorY += 4;
      }

      doc.setDrawColor(226, 232, 240);
      doc.addImage(png.dataUrl, 'PNG', margin, cursorY, imgWidth, imgHeight);
      doc.rect(margin, cursorY, imgWidth, imgHeight);
      cursorY += imgHeight + 8;
    }
  }

  // Render Structured Tables
  for (const table of report.tables) {
    ensureSpace(28);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(table.title, margin, cursorY);
    cursorY += 4;

    if (table.rows.length === 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(table.emptyMessage, margin, cursorY + 3);
      cursorY += 10;
      continue;
    }

    autoTable(doc, {
      startY: cursorY,
      margin: { left: margin, right: margin },
      head: [table.columns],
      body: table.rows.map((r) => r.map((cell) => String(cell))),
      theme: 'striped',
      headStyles: { fillColor: [15, 23, 42], fontSize: 7.5, fontStyle: 'bold' },
      bodyStyles: { fontSize: 7.5, textColor: [30, 41, 59] },
      styles: { cellPadding: 2, overflow: 'linebreak' },
    });

    const lastTableY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY;
    cursorY = (lastTableY ?? cursorY + 24) + 8;
  }

  // Unavailable Data Notes (if any)
  if (report.unavailableNotes.length > 0) {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(146, 64, 14); // amber-800
    doc.text('Unavailable Information & Scope Notes', margin, cursorY);
    cursorY += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    for (const note of report.unavailableNotes) {
      const lines = doc.splitTextToSize(`• ${note}`, contentWidth);
      ensureSpace(lines.length * 4 + 2);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 4 + 1.5;
    }
    cursorY += 4;
  }

  // Provenance Disclaimer Box
  const discLines = doc.splitTextToSize(report.provenanceDisclaimer, contentWidth - 6);
  const discHeight = discLines.length * 4 + 6;
  ensureSpace(discHeight + 4);

  doc.setFillColor(254, 243, 199); // amber-100
  doc.setDrawColor(252, 211, 77);
  doc.roundedRect(margin, cursorY, contentWidth, discHeight, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 53, 15);
  doc.text(discLines, margin + 3, cursorY + 5);

  // Page numbers & footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Predictive Landslide Risk Assessment Framework — Demonstration Report (Not Operational)',
      margin,
      pageHeight - 8.5
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 8.5, {
      align: 'right',
    });
  }

  const slugState = report.selectedState.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const filename = `landslide-${report.reportType}-${slugState}.pdf`;
  doc.save(filename);
  return filename;
}
