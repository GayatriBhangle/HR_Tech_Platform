import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Employee() {

    const employees = [
        {
            id: 101,
            name: "John Doe",
            department: "IT",
            designation: "Java Developer",
            email: "john@gmail.com",
            status: "Active"
        },
        {
            id: 102,
            name: "Sarah Smith",
            department: "HR",
            designation: "HR Manager",
            email: "sarah@gmail.com",
            status: "Active"
        },
        {
            id: 103,
            name: "David Wilson",
            department: "Finance",
            designation: "Accountant",
            email: "david@gmail.com",
            status: "Inactive"
        },
        {
            id: 104,
            name: "Emily Johnson",
            department: "Testing",
            designation: "QA Engineer",
            email: "emily@gmail.com",
            status: "Active"
        }
    ];

    return (

        <div className="bg-gray-100 min-h-screen flex">

            <Sidebar />

            <div className="ml-64 flex-1 p-8">

                <Header />

                {/* Page Heading */}

                <div className="flex justify-between items-center mt-8">

                    <div>

                        <h1 className="text-3xl font-bold">

                            Employee Management

                        </h1>

                        <p className="text-gray-500">

                            Manage all employees here

                        </p>

                    </div>

                    <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">

                        + Add Employee

                    </button>

                </div>

                {/* Search */}

                <div className="bg-white p-5 rounded-xl shadow mt-8">

                    <input

                        type="text"

                        placeholder="Search employee..."

                        className="border rounded-lg p-3 w-80 outline-none"

                    />

                </div>

                {/* Table */}

                <div className="bg-white mt-8 rounded-xl shadow overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-blue-600 text-white">

                            <tr>

                                <th className="p-4 text-left">ID</th>

                                <th className="p-4 text-left">Name</th>

                                <th className="p-4 text-left">Department</th>

                                <th className="p-4 text-left">Designation</th>

                                <th className="p-4 text-left">Email</th>

                                <th className="p-4 text-left">Status</th>

                                <th className="p-4 text-center">Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                employees.map((emp) => (

                                    <tr
                                        key={emp.id}
                                        className="border-b hover:bg-gray-50"
                                    >

                                        <td className="p-4">{emp.id}</td>

                                        <td className="p-4 font-medium">{emp.name}</td>

                                        <td className="p-4">{emp.department}</td>

                                        <td className="p-4">{emp.designation}</td>

                                        <td className="p-4">{emp.email}</td>

                                        <td className="p-4">

                                            <span
                                                className={`px-3 py-1 rounded-full text-sm ${
                                                    emp.status === "Active"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                            >
                                                {emp.status}
                                            </span>

                                        </td>

                                        <td className="p-4 text-center">

                                            <button className="bg-yellow-400 px-4 py-2 rounded-lg mr-2 hover:bg-yellow-500">

                                                Edit

                                            </button>

                                            <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Employee;