import { BsCurrencyDollar } from 'react-icons/bs';
import { GoDotFill  } from 'react-icons/go';
import { IoIosMore } from 'react-icons/io';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';

import { Stacked, Pie, Button, LineChart, SparkLine } from '../components';
import { earningData, medicalproBranding, recentTransactions, weeklyStats, dropdownData, SparklineAreaData, ecomPieChartData } from '../data/dummy';

import { useStateContext } from '../contexts/ContextProvider';

function Ecommerce() {

  const {currentColor} = useStateContext();

  return (
    <div className="mt-24">
      <div className="flex flex-wrap lg:flex-nowrap justify-center">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg h-44 rounded-xl w-full lg:w-90 p-8 pt-9 m-3 bg-hero-pattern bg-no-repeat bg-cover bg-center">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-bold text-gray-400">Earning</p>
              <p className="text-2xl">100.000.00 $</p>
            </div>
          </div>
          {/* button */}
          <div className="mt-6">
            <Button color="white" bgColor={currentColor} text="Download" borderRadius="10px" size="md" />
          </div>
          {/* end button */}
        </div>

        {/* cards */}
        <div className="flex m-3 flex-wrap justify-center gap-1 items-center">
          {
            earningData.map((item)=>(
              <div key={item.title} className="bg-white h-44 dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56  p-4 pt-9 rounded-2xl drop-shadow-xs">
                <button type="button" style={{color: item.iconColor, backgroundColor: item.iconBg}} className="text-2xl opacity-90 rounded-full p-4 hover:drop-shadow-xl">
                  {item.icon}
                </button>
                <p className="mt-3">
                  <span className="text-lg font-semibold ">
                    {item.amount}
                  </span>

                  <span className={`text-sm ${item.pcColor} ml-2`} >
                    {item.percentage}
                  </span>
                </p>
                <p className="text-sm text-gray-400  mt-1">{item.title}</p>
              </div>
            ))
          }
        </div>
      {/* end cards */}
      </div>
      {/* revenue  */}
      <div className="flex gap-10 flex-wrap justify-center">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg m-3 p-4 rounded-2xl md:w-full">
          <div className="flex justify-between">
            <p className="font-semibold text-xl">Revenue Updates</p>
            <div className="flex items-center gap-4">
              <p className="flex items-center gap-2 text-gray-600 hover:drop-shadow-xl">
                <span>
                  <GoDotFill />
                </span>
                <span>
                  Expense
                </span>
              </p>
              <p className="flex items-center gap-2 text-green-400 hover:drop-shadow-xl">
                <span>
                  <GoDotFill />
                </span>
                <span>
                  Budget
                </span>
              </p>
            </div>
          </div>

          <div className="flex gap-10 mt-10 flex-wrap justify-center">
            <div className="border-r-1 border-color m-4 pr-10">
              
              <div>
                <p>
                  <span className="font-semibold text-3xl">$88,989</span>
                  <span className="p-1.5 hover:drop-shadow-xl cursor-pointer rounded-full text-white 
                  bg-green-400 ml-3 text-xs ">20%</span>
                </p>
                <p className="text-gray-500 mt-1">Budget</p>
              </div>
              
              <div className="mt-8">
                <p>
                  <span className="font-semibold text-3xl">$20,989</span>
                </p>
                <p className="text-gray-500 mt-1">Expense</p>
              </div>

              <div className="mt-5">
                <SparkLine
                currentColor={currentColor}
                id="line-sparkeline"
                type="Line"
                height="80px"
                width="250px"
                data={SparklineAreaData}
                color={currentColor}
                />
              </div>
              <div className="mt-10">
                <Button
                  color="white"
                  bgColor={currentColor}
                  text="Download Report"
                  borderRadius="10px"
                 />
              </div>

            </div>

            <div>
              <Stacked  width="320px" height="360px" />
            </div>

          </div>

        </div>
      </div>
      {/* end revenue */}
    </div>
  )
}

export default Ecommerce;