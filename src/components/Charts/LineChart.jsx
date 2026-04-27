import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  LineSeries,
  DateTime,
  Legend,
  Tooltip,
} from "@syncfusion/ej2-react-charts";

import {
  lineCustomSeries,
  LinePrimaryXAxis,
  LinePrimaryYAxis,
} from "../../data/dummy";

function LineChart() {

  return (
    <div className="bg-white">
      <ChartComponent
        id="line_chart"
        height="500px"
        primaryXAxis={LinePrimaryXAxis}
        primaryYAxis={LinePrimaryYAxis}
        chartArea={{ border: { width: 0 } }}
        tooltip={{ enable: true }}
      >
        <SeriesCollectionDirective>
          {lineCustomSeries.map((item, indx) => (
            <SeriesDirective key={indx} {...item} /> 
          ))}
        </SeriesCollectionDirective>

        <Inject services={[LineSeries, DateTime, Legend, Tooltip]} />
      </ChartComponent>
    </div>
  );
}
export default LineChart;
