"use client";

import dynamic from 'next/dynamic';
import 'chart.js/auto';
import { useEffect, useMemo, useState } from 'react';
import { dailyPowerAndSpeedReport } from '@/actions/windTurbine';
import { redirect, useSearchParams } from 'next/navigation';
import './page.css';

import { Chart } from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';

Chart.register(zoomPlugin);

const options = {
    plugins: {
        zoom: {
            zoom: {
                wheel: {
                    enabled: true,
                },
                pinch: {
                    enabled: true
                },
            }
        }
    }
}

export default function ChartPS(){
    const [ loading, setLoading ] = useState(true);
    const [ report, setReport ] = useState<any | null>(null);
    const [ dateData, setDateData ] = useState<any | null>(null);
    const [ chosenDate, setChosenDate ] = useState(new Date());

    const searchParams = useSearchParams();

    const turbineId = searchParams.get("turbineId");

    if(!turbineId){
        throw new Error('This turbine id does not exist.');
    }

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(token){
            (async () => {
                setReport(await dailyPowerAndSpeedReport(turbineId));
            })()
        }
        else{
            redirect("/user/login");
        }
    }, []);

    useEffect(() => {
        if (report) {
            setData(chosenDate);
            setLoading(false);
        }
    }, [report, chosenDate]);
    
    const Line = useMemo(() => dynamic(
        () => import('react-chartjs-2').then(mod => mod.Line),
        {
            ssr: false,
        }
        ),[]);

    const setData = function(date: Date){

        if(!report){
            throw new Error('This report does not exist.');
        }

        date.setHours(0, 0, 0, 0);
        
        const dateReport = report.dailyWindTurbineReportList.find((daily: any) => {
            const dailyDate = new Date(daily.date);
            dailyDate.setHours(0, 0, 0, 0);

            if(dailyDate.getTime() == date.getTime()){
                return true;
            }

            return false;
        });

        console.log(report.installedPower);
        const data = {
            labels: ['0','1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18',
                        '19', '20', '21', '22', '23'],
            datasets: [
                {
                    label: 'Wind speed (m/s)',
                    data: dateReport.windSpeed,
                    fill: false,
                    cubicInterpolationMode: 'monotone',
                    borderColor: 'rgb(38, 0, 255)',
                    segment: {
                        borderColor: (ctx: any) => {
                            const averagePointValue = (ctx.p0.parsed.y + ctx.p1.parsed.y) / 2;

                            if(averagePointValue < report.minSpeed){
                                return "rgb(155, 163, 199)";
                            }
                            else if(averagePointValue >= report.minSpeed && averagePointValue < report.fullSpeed){
                                return "rgb(93, 193, 236)";
                            }
                            else if(averagePointValue >= report.fullSpeed && averagePointValue < report.maxSpeed){
                                return "rgb(0, 124, 177)";
                            }
                            else{
                                return "rgb(14, 53, 136)";
                            }
                        }
                    }
                },
                {
                    label: 'Power (MW)',
                    data: dateReport.windTurbinePower,
                    fill: false,
                    cubicInterpolationMode: 'monotone',
                    borderColor: 'rgb(255, 0, 0)',
                    segment: {
                        borderColor: (ctx: any) => {
                            console.log(ctx.p0.parsed.y, ctx.p1.parsed.y, ctx.p0.parsed.y == report.installedPower && ctx.p1.parsed.y == 0);
                            // const averagePowerPoint = (ctx.p0.parsed.y + ctx.p1.parsed.y) / 2;
                            if(ctx.p0.parsed.y == 0 && ctx.p1.parsed.y == 0){
                                return "rgb(80, 38, 8)";
                            }
                            else if(ctx.p0.parsed.y == report.installedPower && ctx.p1.parsed.y == 0){
                                return "rgb(171, 85, 10)";
                            }
                            else if(ctx.p0.parsed.y == report.installedPower && ctx.p1.parsed.y == report.installedPower){
                                return "rgb(209, 133, 19)";
                            }
                            else if(ctx.p0.parsed.y >= 0 && ctx.p0.parsed.y <= report.installedPower &&
                                    ctx.p1.parsed.y >= 0 && ctx.p1.parsed.y <= report.installedPower ||
                                    ctx.p0.parsed.y == report.installedPower && ctx.p1.parsed.y > 0
                            ) {
                                return "rgb(235, 198, 147)";
                            }
                        }
                    }
                },
            ],
        };

        setDateData(data);
    }

    const changeDate = function(change: number){
        var changeDay = new Date(chosenDate.getTime());
        changeDay.setDate(chosenDate.getDate() + change);

        changeDay.setHours(0, 0, 0, 0);
        const changeDayReport = report.dailyWindTurbineReportList.find((daily: any) => {
            const dailyDate = new Date(daily.date);
            dailyDate.setHours(0, 0, 0, 0);

            if(dailyDate.getTime() == changeDay.getTime()){
                return true;
            }

            return false;
        });

        if(changeDayReport){
            setChosenDate(changeDay);
        }
    }

    const exportToCSV = function(){
        var exportDate = new Date(chosenDate.getTime());

        exportDate.setHours(0, 0, 0, 0);
        const exportDayReport = report.dailyWindTurbineReportList.find((daily: any) => {
            const dailyDate = new Date(daily.date);
            dailyDate.setHours(0, 0, 0, 0);

            if(dailyDate.getTime() == exportDate.getTime()){
                return true;
            }

            return false;
        });

        if(exportDayReport){
            let csvContent = "data:text/csv;charset=utf-8,";
            csvContent += "Time(h/m/s),Wind speed(m/s),Power of turbine(kWh)\r\n";

            for(let i = 0; i < 24; i++){
                var date = new Date(exportDayReport.date);
                date.setHours(i, 0, 0, 0);

                csvContent += `${date.toTimeString()},${exportDayReport.windSpeed[i]},${exportDayReport.windTurbinePower[i]}\r\n`;
            }

            var link = document.createElement('a');
            link.download = new Date(exportDayReport.date).toDateString() + 'PS';
            link.href = encodeURI(csvContent);
            link.click();
        }
    }

    if(!loading){
        return (
            <>
            <div className='flex w-full'>
                <div className="chart-legend-power card bg-base rounded-box grid grow place-items-center">
                    <h3 className="chart-legend-title">POWER OF TURBINE</h3>
                        <div className="none-value-power">
                            <p>turbine does not have power</p>
                        </div>
                        <div className="between-none-and-installed-power">
                            <p>turbine is active, but not at full power</p>
                        </div>
                        <div className="value-of-installed-power">
                            <p>turbine is at full power</p>
                        </div>
                        <div className="shutting-down">
                            <p>turbine is shutting down</p>
                        </div>
                        <h3 className="chart-legend-title">MWh</h3>           
                </div>
                <div className="chart card bg-base rounded-box grid grow place-items-center">
                        <div className='flex items-center justify-center gap-4 mt-5'>
                            <button className='btn btn-soft btn-warning' onClick={() => changeDate(-1)}>Previous</button>
                            <h2>{chosenDate.toDateString()}</h2>
                            <button className='btn btn-soft btn-primary' onClick={() => changeDate(1)}>Next</button>
                        </div>
                    <div className="div-size">
                        <Line data={dateData} options={options} />
                    </div>
                    <div className="flex items-center justify-center gap-4">
                        <button className='btn btn-active btn-primary' onClick={() => exportToCSV()}>CSV</button>
                        <p>Here you can create CSV file with this data</p>
                    </div>         
                </div>
                <div className="chart-legend-wind-speed card bg-base rounded-box grid grow place-items-center">
                    <h3 className="chart-legend-title">WIND SPEED</h3>
                    <div className="less-than-vmin-wind-speed">
                        <p>less than { report.minSpeed }</p>
                    </div>
                    <div className="between-vmin-and-vfull-wind-speed">
                        <p>between { report.minSpeed } and { report.fullSpeed }</p>
                    </div>
                    <div className="between-vfull-and-vmax-wind-speed">
                        <p>between { report.fullSpeed } and { report.maxSpeed }</p>
                    </div>
                    <div className="more-than-vmax">
                        <p>more than { report.maxSpeed }</p>
                    </div> 
                    <h3 className="chart-legend-title">m/s</h3>
                </div>
            </div>
            </>
        );
    }
    else{
        return (<></>);
    }
}