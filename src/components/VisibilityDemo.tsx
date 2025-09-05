
const VisibilityDemo = () => {
    return (
        <div className="p-6 space-y-8 mx-auto">
            <h1 className="text-2xl font-bold">Tailwind Visibility Demo</h1>

            {/* Visible */}
            <div>
                <h2 className="font-semibold mb-2">visible</h2>
                <div className="border p-4 w-64 h-24 bg-gray-100 flex items-center justify-center">
                    <span className="visible bg-green-200 px-2 py-1 rounded">
                        I am visible
                    </span>
                </div>
            </div>

            {/* Invisible */}
            <div>
                <h2 className="font-semibold mb-2">invisible</h2>
                <div className="border p-4 w-64 h-24 bg-gray-100 flex items-center justify-center">
                    <span className="invisible bg-red-200 px-2 py-1 rounded">
                        You can’t see me (but I still take space)
                    </span>
                </div>
            </div>

            {/* Collapse (works best with table rows/columns) */}
            <div>
                <h2 className="font-semibold mb-2">collapse</h2>
                <table className="table-auto border-collapse border border-gray-400">
                    <thead>
                        <tr>
                            <th className="border px-4 py-2">Name</th>
                            <th className="border px-4 py-2">Age</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border px-4 py-2">Alice</td>
                            <td className="border px-4 py-2">24</td>
                        </tr>
                        <tr className="collapse">
                            <td className="border px-4 py-2">Bob</td>
                            <td className="border px-4 py-2">30</td>
                        </tr>
                        <tr>
                            <td className="border px-4 py-2">Charlie</td>
                            <td className="border px-4 py-2">29</td>
                        </tr>
                    </tbody>
                </table>
                <p className="text-sm mt-2 text-gray-600">
                    👆 The row with "Bob" is collapsed (removed from layout).
                </p>
            </div>
        </div>
    );
};

export default VisibilityDemo;