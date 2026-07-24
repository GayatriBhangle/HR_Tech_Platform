import {
    FaUsers,
    FaBuilding,
    FaClipboardCheck,
    FaMoneyBill,
    FaChartBar,
    FaUserCircle,
    FaCog,
    FaSignOutAlt,
    FaHome
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Sidebar() {

    return (

        <div className="w-64 bg-white shadow-lg h-screen fixed">

            <div className="text-3xl font-bold text-blue-600 p-6">

                HRMS

            </div>

            <ul className="space-y-2 mt-6">

                <Link to="/dashboard">
                    <li className="flex items-center gap-3 px-6 py-3 bg-blue-100 text-blue-600">
                        <FaHome />
                        Dashboard
                    </li>
                </Link>

               <Link to="/employees">
                    <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">
                        <FaUsers />
                        Employees
                    </li>
                </Link>

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaBuilding />

                    Departments

                </li>

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaClipboardCheck />

                    Attendance

                </li>

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaMoneyBill />

                    Payroll

                </li>

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaChartBar />

                    Reports

                </li>

                <hr />

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaUserCircle />

                    Profile

                </li>

                <li className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100 cursor-pointer">

                    <FaCog />

                    Settings

                </li>

                <li className="flex items-center gap-3 px-6 py-3 text-red-600 hover:bg-red-50 cursor-pointer">

                    <FaSignOutAlt />

                    Logout

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;