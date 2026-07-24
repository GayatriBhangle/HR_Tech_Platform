import { FaBell, FaSearch } from "react-icons/fa";

function Header() {

    return (

        <div className="bg-white shadow flex justify-between items-center p-5 rounded-lg">

            <div className="flex items-center border rounded-lg px-3 py-2 w-96">

                <FaSearch className="text-gray-400" />

                <input

                    placeholder="Search..."

                    className="outline-none ml-3 w-full"

                />

            </div>

            <div className="flex items-center gap-6">

                <FaBell size={22} />

                <div className="flex items-center gap-3">

                    <img

                        src="https://i.pravatar.cc/40"

                        className="rounded-full"

                    />

                    <div>

                        <h3 className="font-semibold">

                            Admin

                        </h3>

                        <p className="text-sm text-gray-500">

                            HR Manager

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Header;