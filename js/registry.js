// DataSketch visual registry: every visual the library offers, with its Power BI visualType and the data roles
// ("wells") the build fills. Role names were read from the queryState of a reference PBIP holding one sample of
// every native visual type (60 samples, 34 types). A role that sample did not use, but the visual has in Power BI,
// is marked seen: false so the build checks it.
//
// Each entry:
//   kind   unique key stored on the visual (v.kind)
//   pbi    Power BI visualType ('' for a library component, which lists its types in pbiTypes)
//   name   library label
//   group  library section (GROUPS)
//   ds     DataSketch renderer (the visual's type)
//   ex     defaults applied when the visual is added or changed to this kind
//   w, h   default size (else the renderer's)
//   wells  [role, label, source] — source is the visual field the role is filled from:
//          mid (measure), m2 (second measure: last year, budget or a measure), m3 (size measure), ms (more measures),
//          dim (axis or rows), sub (further levels), legend, cols, time (the month), params (field parameter measures),
//          date (the date column)

export const GROUPS = [
  ['cards', 'Cards and KPIs'], ['bar', 'Bar and column'], ['line', 'Line and area'], ['part', 'Part-to-whole and distribution'],
  ['tables', 'Tables and matrices'], ['slicers', 'Slicers'], ['nav', 'Navigation, buttons and shapes'], ['comp', 'Library components']
];

const W = (role, label, src, seen = true) => ({ role, label, src, seen });
const CAT = W('Category', 'X-axis', 'dim'), CATB = W('Category', 'Y-axis', 'dim'), Y = W('Y', 'Values', 'mid'), SER = W('Series', 'Legend', 'legend');

export const VISUALS = [
  // Cards and KPIs
  { kind: 'cardVisual', pbi: 'cardVisual', name: 'Card', group: 'cards', ds: 'card', wells: [W('Data', 'Data', 'mid+ms')] },
  { kind: 'card', pbi: 'card', name: 'Card (classic)', group: 'cards', ds: 'card', wells: [W('Values', 'Fields', 'mid')] },
  { kind: 'multiRowCard', pbi: 'multiRowCard', name: 'Multi-row card', group: 'cards', ds: 'card', w: 300, h: 210, wells: [W('Values', 'Fields', 'mid+ms')] },
  { kind: 'kpi', pbi: 'kpi', name: 'KPI', group: 'cards', ds: 'kpi', w: 300, h: 165, ex: { m2: 'bud' }, wells: [W('Indicator', 'Value', 'mid'), W('TrendLine', 'Trend axis', 'time'), W('Goal', 'Target', 'm2')] },
  { kind: 'gauge', pbi: 'gauge', name: 'Gauge', group: 'cards', ds: 'gauge', w: 300, h: 210, ex: { m2: 'bud' }, wells: [W('Y', 'Value', 'mid'), W('TargetValue', 'Target value', 'm2')] },
  // Bar and column
  { kind: 'clusteredColumnChart', pbi: 'clusteredColumnChart', name: 'Clustered column chart', group: 'bar', ds: 'column', ex: { mode: 'clustered' }, wells: [CAT, Y, SER] },
  { kind: 'columnChart', pbi: 'columnChart', name: 'Stacked column chart', group: 'bar', ds: 'column', ex: { mode: 'stacked' }, wells: [CAT, Y, SER] },
  { kind: 'hundredPercentStackedColumnChart', pbi: 'hundredPercentStackedColumnChart', name: '100% stacked column chart', group: 'bar', ds: 'column', ex: { mode: 'pct' }, wells: [W('Category', 'X-axis', 'dim', false), W('Y', 'Values', 'mid', false), W('Series', 'Legend', 'legend', false)] },
  { kind: 'clusteredBarChart', pbi: 'clusteredBarChart', name: 'Clustered bar chart', group: 'bar', ds: 'bar', ex: { mode: 'clustered' }, wells: [CATB, Y, SER] },
  { kind: 'barChart', pbi: 'barChart', name: 'Stacked bar chart', group: 'bar', ds: 'bar', ex: { mode: 'stacked' }, wells: [CATB, Y, SER] },
  { kind: 'hundredPercentStackedBarChart', pbi: 'hundredPercentStackedBarChart', name: '100% stacked bar chart', group: 'bar', ds: 'bar', ex: { mode: 'pct' }, wells: [CATB, Y, SER] },
  { kind: 'lineClusteredColumnComboChart', pbi: 'lineClusteredColumnComboChart', name: 'Line and clustered column chart', group: 'bar', ds: 'column', w: 600, ex: { mode: 'clustered', combo: true, m2: 'ly' }, wells: [CAT, W('Y', 'Column y-axis', 'mid'), W('Y2', 'Line y-axis', 'm2'), W('Series', 'Column legend', 'legend', false)] },
  { kind: 'lineStackedColumnComboChart', pbi: 'lineStackedColumnComboChart', name: 'Line and stacked column chart', group: 'bar', ds: 'column', w: 600, ex: { mode: 'stacked', combo: true, m2: 'ly' }, wells: [CAT, W('Y', 'Column y-axis', 'mid'), W('Y2', 'Line y-axis', 'm2'), W('Series', 'Column legend', 'legend', false)] },
  // Line and area
  { kind: 'lineChart', pbi: 'lineChart', name: 'Line chart', group: 'line', ds: 'line', wells: [CAT, W('Y', 'Y-axis', 'mid+m2same'), W('Y2', 'Secondary y-axis', 'm2other'), W('Series', 'Legend', 'legend', false)] },
  { kind: 'areaChart', pbi: 'areaChart', name: 'Area chart', group: 'line', ds: 'area', ex: { mode: 'clustered' }, wells: [CAT, W('Y', 'Y-axis', 'mid+m2same'), W('Series', 'Legend', 'legend', false)] },
  { kind: 'stackedAreaChart', pbi: 'stackedAreaChart', name: 'Stacked area chart', group: 'line', ds: 'area', ex: { mode: 'stacked' }, wells: [CAT, W('Y', 'Y-axis', 'mid'), SER] },
  // Part-to-whole and distribution
  { kind: 'pieChart', pbi: 'pieChart', name: 'Pie chart', group: 'part', ds: 'donut', wells: [W('Category', 'Legend', 'dim'), W('Y', 'Values', 'mid')] },
  { kind: 'donutChart', pbi: 'donutChart', name: 'Donut chart', group: 'part', ds: 'donut', wells: [W('Category', 'Legend', 'dim'), W('Y', 'Values', 'mid')] },
  { kind: 'funnel', pbi: 'funnel', name: 'Funnel', group: 'part', ds: 'funnel', w: 405, h: 255, wells: [W('Category', 'Category', 'dim'), W('Y', 'Values', 'mid')] },
  { kind: 'treemap', pbi: 'treemap', name: 'Treemap', group: 'part', ds: 'treemap', w: 450, h: 255, wells: [W('Group', 'Category', 'dim'), W('Details', 'Details', 'legend'), W('Values', 'Values', 'mid')] },
  { kind: 'waterfallChart', pbi: 'waterfallChart', name: 'Waterfall chart', group: 'part', ds: 'waterfall', w: 510, h: 255, wells: [W('Category', 'Category', 'dim'), W('Y', 'Y-axis', 'change')] },
  { kind: 'scatterChart', pbi: 'scatterChart', name: 'Scatter chart', group: 'part', ds: 'scatter', w: 450, h: 300, wells: [W('Category', 'Values', 'dim'), W('X', 'X-axis', 'mid'), W('Y', 'Y-axis', 'm2'), W('Size', 'Size', 'm3')] },
  { kind: 'decompositionTreeVisual', pbi: 'decompositionTreeVisual', name: 'Decomposition tree', group: 'part', ds: 'decomp', w: 600, h: 300, wells: [W('Analyze', 'Analyse', 'mid'), W('ExplainBy', 'Explain by', 'dim+sub')] },
  // Tables and matrices
  { kind: 'tableEx', pbi: 'tableEx', name: 'Table', group: 'tables', ds: 'table', wells: [W('Values', 'Columns', 'dim+mid+lychg')] },
  { kind: 'pivotTable', pbi: 'pivotTable', name: 'Matrix', group: 'tables', ds: 'matrix', wells: [W('Rows', 'Rows', 'dim+sub'), W('Columns', 'Columns', 'cols'), W('Values', 'Values', 'mid+lychgnocols')] },
  // Slicers
  { kind: 'slicerList', pbi: 'slicer', name: 'Slicer: list', group: 'slicers', ds: 'slicer', ex: { sStyle: 'list' }, mode: 'Basic', wells: [W('Values', 'Field', 'dim')] },
  { kind: 'slicerDropdown', pbi: 'slicer', name: 'Slicer: dropdown', group: 'slicers', ds: 'slicer', ex: { sStyle: 'dropdown' }, mode: 'Dropdown', wells: [W('Values', 'Field', 'dim')] },
  { kind: 'slicerBetween', pbi: 'slicer', name: 'Slicer: date range', group: 'slicers', ds: 'slicer', ex: { sStyle: 'date' }, mode: 'Between', wells: [W('Values', 'Field', 'date')] },
  { kind: 'slicerRelative', pbi: 'slicer', name: 'Slicer: relative date', group: 'slicers', ds: 'slicer', ex: { sStyle: 'relative' }, mode: 'Relative', wells: [W('Values', 'Field', 'date')] },
  { kind: 'listSlicer', pbi: 'listSlicer', name: 'List slicer (levels)', group: 'slicers', ds: 'slicer', ex: { sStyle: 'tree' }, wells: [W('Values', 'Field', 'dim+sub')] },
  { kind: 'buttonSlicer', pbi: 'advancedSlicerVisual', name: 'Button slicer', group: 'slicers', ds: 'slicer', ex: { sStyle: 'tiles' }, wells: [W('Values', 'Field', 'dim')] },
  { kind: 'paramSlicer', pbi: 'advancedSlicerVisual', name: 'Field parameter slicer', group: 'slicers', ds: 'slicer', ex: { sStyle: 'param' }, wells: [W('Values', 'Field', 'params')] },
  { kind: 'textSlicer', pbi: 'textSlicer', name: 'Text slicer', group: 'slicers', ds: 'slicer', ex: { sStyle: 'text' }, wells: [W('Values', 'Field', 'dim')] },
  // Navigation, buttons and shapes
  { kind: 'actionButton', pbi: 'actionButton', name: 'Button', group: 'nav', ds: 'button', wells: [] },
  { kind: 'pageNavigator', pbi: 'pageNavigator', name: 'Page navigator', group: 'nav', ds: 'pagenav', wells: [] },
  { kind: 'bookmarkNavigator', pbi: 'bookmarkNavigator', name: 'Bookmark navigator', group: 'nav', ds: 'bmnav', ex: { navDir: 'horizontal' }, wells: [] },
  { kind: 'shape', pbi: 'shape', name: 'Shape', group: 'nav', ds: 'shape', wells: [] },
  { kind: 'textbox', pbi: 'textbox', name: 'Text box', group: 'nav', ds: 'text', wells: [] },
  { kind: 'image', pbi: 'image', name: 'Image', group: 'nav', ds: 'image', wells: [] },
  // Library components: house patterns built from several visuals (some custom). The build copies the named component.
  ...[
    ['kpiBar', 'Animated KPI card', 'Cards - Animated HTML KPI', ['htmlContent', 'advancedSlicerVisual', 'shape'], 'HTML Content', 300, 165, [W('Values', 'Value', 'mid'), W('Target', 'Target', 'm2')], { m2: 'bud' }],
    ['appCard', 'App card with period chips', 'Cards - Interactive App Cards', ['cardVisual', 'lineChart', 'bookmarkNavigator', 'shape'], '', 360, 255, [W('Data', 'Value', 'mid'), W('Category', 'Trend axis', 'time')]],
    ['revenueTiles', 'KPI tiles with chart', 'Cards - Revenue KPI Tiles', ['cardVisual', 'advancedSlicerVisual', 'lineChart', 'shape'], '', 600, 360, [W('Data', 'Headline', 'mid'), W('Values', 'Legend slicer', 'legend'), W('Data', 'Tiles', 'ms')]],
    ['calHeat', 'Calendar heatmap', 'Charts - Calendar Heatmap', ['scatterChart', 'cardVisual', 'shape'], '', 600, 225, [W('Y', 'Value', 'mid'), W('Category', 'Date', 'date')]],
    ['segBars', 'Segmented target bars', 'Charts - Segmented Target Bars', ['hundredPercentStackedBarChart', 'image', 'shape'], '', 405, 255, [W('Category', 'Category', 'dim'), W('Y', 'Actual', 'mid'), W('Y', 'Target', 'm2')], { m2: 'bud' }],
    ['erd', 'Data model diagram', 'Deneb - Interactive ERD', ['deneb', 'pageNavigator'], 'Deneb', 600, 360, []],
    ['kpiSwitch', 'Table with KPI switcher', 'Field Parameters - KPI Switcher', ['advancedSlicerVisual', 'tableEx'], '', 510, 300, [W('Values', 'KPI buttons', 'params'), W('Values', 'Rows', 'dim')]],
    ['viewSwitch', 'Matrix with view switcher', 'Field Parameters - View Switcher', ['advancedSlicerVisual', 'pivotTable'], '', 510, 300, [W('Rows', 'Rows', 'dim'), W('Values', 'Values', 'mid')]],
    ['slideFilter', 'Slide-out filter pane', 'Filters - Slide-out Pane', ['actionButton', 'shape', 'slicer', 'cardVisual'], '', 330, 450, [W('Values', 'Filters', 'dims')]],
    ['infoTip', 'Info icon tooltip', 'Help - Info Icon Tooltip', ['shape', 'htmlContent'], 'HTML Content', 300, 150, []],
    ['toggleLegend', 'Toggle switch legend chart', 'Legends - Toggle Switch Legend', ['columnChart', 'advancedtoggleswitch', 'shape'], 'Toggle Switch', 510, 300, [W('Category', 'X-axis', 'dim'), W('Y', 'Values', 'mid'), W('Series', 'Toggles', 'legend')]],
    ['leftRail', 'Left navigation rail', 'Navigation - Left Rail', ['shape', 'card', 'slicer', 'pageNavigator'], '', 240, 720, []],
    ['rowCounts', 'Slicer with row counts', 'Slicers - Item Row Counts', ['listSlicer', 'htmlContent'], 'HTML Content', 240, 300, [W('Values', 'Field', 'dim'), W('Values', 'Count', 'mid')]],
    ['chipsTable', 'Table with chips and donuts', 'Tables - In-cell Chips and Donuts', ['tableEx'], '', 510, 300, [W('Values', 'Columns', 'dim+mid+lychg')]],
    ['tornado', 'Tornado chart', 'Tables - SVG Tornado Chart', ['tableEx'], '', 450, 300, [W('Values', 'Rows', 'dim'), W('Values', 'Left', 'mid'), W('Values', 'Right', 'm2')], { m2: 'ly' }],
    ['statusTable', 'Table with status icons', 'Tables - Status Icons', ['tableEx'], '', 510, 300, [W('Values', 'Columns', 'dim+mid+lychg'), W('Values', 'Target', 'm2')], { m2: 'bud' }]
  ].map(([comp, name, lib, pbiTypes, custom, w, h, wells, ex = {}]) => ({ kind: `comp:${comp}`, pbi: '', name, group: 'comp', ds: 'comp', lib, pbiTypes, custom, w, h, wells, ex: { comp, ...ex } }))
];

export const BY_KIND = Object.fromEntries(VISUALS.map(e => [e.kind, e]));
