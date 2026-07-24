import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import axios from "axios";

function AddEmployee() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        designation: "",
        salary: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const saveEmployee = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:8080/api/employees",
                employee
            );

            alert("Employee Added Successfully");

            navigate("/employees");

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="flex bg-gray-100 min-h-screen">

            <Sidebar />

            <div className="ml-64 flex-1 p-8">

                <Header />

                <div className="bg-white p-8 rounded-xl shadow mt-8">

                    <h2 className="text-3xl font-bold mb-6">

                        Add Employee

                    </h2>

                    <form onSubmit={saveEmployee}>

                        <div className="grid grid-cols-2 gap-6">

                            <input
                                name="firstName"
                                placeholder="First Name"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                            <input
                                name="lastName"
                                placeholder="Last Name"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                            <input
                                name="email"
                                placeholder="Email"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                            <input
                                name="department"
                                placeholder="Department"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                            <input
                                name="designation"
                                placeholder="Designation"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                            <input
                                name="salary"
                                placeholder="Salary"
                                className="border p-3 rounded-lg"
                                onChange={handleChange}
                            />

                        </div>

                        <button
                            className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
                        >
                            Save Employee
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default AddEmployee;