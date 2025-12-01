import './analysis.css';
import { Chart, defaults } from 'chart.js/auto';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { NavigationBar } from './navigation_bar';
import { Product } from './product';
import { Header } from './headerPage';

defaults.maintainAspectRatio = false;
defaults.responsive = true;

defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font.size = 20;
defaults.plugins.title.color = "black"


export function AnalysisPage() {
    return (
        <>
        <Header title={'Business Analysis'}></Header>
        <NavigationBar></NavigationBar>
        <div className='chart-container'>
            <div className='chart-1'>
                <Bar data={{
                    labels: ['A', 'B', 'C'],
                    datasets: [
                        {
                            label: "revenue",
                            data: [12, 22, 38]
                        },
                        {
                            label: "Savings",
                            data: [50, 125, 80]
                        }
                    ],
                }
                }
                    options={{
                        plugins: {
                            title: {
                                text: "Revenue Generated"
                            }
                        }
                    }}></Bar>
            </div>
            <div className='chart-2'>
                <Pie data={{
                    labels: ['A', 'B', 'C'],
                    datasets: [
                        {
                            label: "revenue",
                            data: [12, 22, 38]
                        },
                    ]
                }}
                    options={{
                        plugins: {
                            title: {
                                text: "Revenue Estimated"
                            }
                        }
                    }}></Pie>
            </div>
            <div className='chart-3'>
                <Line data={{
                    labels: ['A', 'B', 'C','D','E'],
                    datasets: [
                        {
                            label: "revenue",
                            data: [12, 22, 38,3,54],
                            // backgroundColor:['#aa8','#a41','#f2e','#eeff4a','#8343eaff'],
                            borderWidth:5,
                        },
                        {
                            label: "Savings",
                            data: [50, 125, 80,100,232]
                        }
                    ]
                }}
                    options={{
                        plugins: {
                            title: {
                                text: "Savings"
                            }
                        },
                        elements: {
                            line: {
                                tension: 0.5
                            }
                        }
                    }}></Line>
            </div>

        </div>
        </>

    );
}