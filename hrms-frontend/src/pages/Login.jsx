import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white shadow-lg rounded-lg p-8 w-96">

                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">

                    HRMS Login

                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="border w-full p-3 rounded mb-4"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border w-full p-3 rounded mb-6"
                />

                <button

                    onClick={() => navigate("/dashboard")}

                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"

                >

                    Login

                </button>

            </div>

        </div>

    );

}

export default Login;