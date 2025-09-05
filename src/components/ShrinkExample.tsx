export default function ShrinkDemo() {
    return (
        <div className="p-6 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Shrink vs Shrink-0 Example</h2>

            <div className="flex gap-4 border p-4 w-[400px] overflow-x-auto">
                {/* shrink-0 box */}
                <div className="bg-blue-500 text-white font-semibold p-4 w-40 shrink-0">
                    shrink-0 (won’t shrink)
                </div>

                {/* shrink (default) box */}
                <div className="bg-green-500 text-white font-semibold p-4 w-40 shrink">
                    shrink (can shrink)
                </div>

                {/* another shrink box */}
                <div className="bg-purple-500 text-white font-semibold p-4 w-40 shrink">
                    shrink (can shrink)
                </div>
            </div>

            <p className="mt-4 text-gray-700">
                🔹 Resize the container (or inspect with dev tools and reduce width).
                Notice the <span className="text-blue-600 font-bold">shrink-0</span> box never shrinks,
                but the green and purple boxes <span className="text-green-600 font-bold">shrink</span> to fit.
            </p>
        </div>
    );
}