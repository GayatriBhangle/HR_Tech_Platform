import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {

    return (

        <div className="bg-gray-100 min-h-screen flex">

            <Sidebar />

            <div className="ml-64 flex-1 p-8">

                <Header />

                <h1 className="text-3xl font-bold mt-8">

                    Welcome Admin 👋

                </h1>

                <div className="grid grid-cols-4 gap-6 mt-8">

                    <DashboardCard
                        title="Employees"
                        count="120"
                        color="blue"
                    />

                    <DashboardCard
                        title="Departments"
                        count="8"
                        color="green"
                    />

                    <DashboardCard
                        title="Attendance"
                        count="95%"
                        color="yellow"
                    />

                    <DashboardCard
                        title="Leaves"
                        count="15"
                        color="red"
                    />

                </div>

                <div className="grid grid-cols-2 gap-6 mt-8">

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h2 className="font-bold text-xl">

                            Recent Employees

                        </h2>

                        <table className="w-full mt-4">

                            <thead>

                                <tr>

                                    <th>Name</th>

                                    <th>Department</th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr>

                                    <td>John</td>

                                    <td>IT</td>

                                </tr>

                                <tr>

                                    <td>Emma</td>

                                    <td>HR</td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h2 className="font-bold text-xl">

                            Quick Actions

                        </h2>

                        <div className="grid grid-cols-2 gap-4 mt-5">

                            <button className="bg-blue-600 text-white rounded-lg py-3">

                                Add Employee

                            </button>

                            <button className="bg-green-600 text-white rounded-lg py-3">

                                Attendance

                            </button>

                            <button className="bg-yellow-500 text-white rounded-lg py-3">

                                Payroll

                            </button>

                            <button className="bg-red-500 text-white rounded-lg py-3">

                                Reports

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;