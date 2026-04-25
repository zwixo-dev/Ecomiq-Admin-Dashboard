
import { SparklineComponent, Inject, SparklineTooltip } from '@syncfusion/ej2-react-charts';
  

function SparkLine({ id, height, width, color, data, type, currentColor }) {
  return (
    <SparklineComponent
      id={id}
      width={width}
      height={height}
      type={type}
      fill={color} 
      lineWidth={1}
      border={{ color: currentColor, width: 2 }}
      valueType="Numeric"
      xName="xval"
      yName="yval"
      dataSource={data}
      tooltipSettings={{
        visible: true,
        format: '${xval} : data ${yval}',
        trackLineSettings: { visible: true }
      }}
    >
      <Inject services={[SparklineTooltip]} />
    </SparklineComponent>
  );
}

export default SparkLine;
