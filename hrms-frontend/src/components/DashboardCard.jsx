function DashboardCard({ title, count, color }) {

    return (

        <div className={`bg-${color}-100 p-6 rounded-xl shadow`}>

            <h2 className="text-gray-600">

                {title}

            </h2>

            <p className="text-4xl font-bold mt-3">

                {count}

            </p>

        </div>

    );

}

export default DashboardCard;