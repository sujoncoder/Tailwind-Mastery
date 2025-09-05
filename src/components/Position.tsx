
const PositionDemo = () => {
    return (
        <div className="p-6 space-y-12 max-w-4xl mx-auto my-10">
            <h1 className="text-2xl font-bold">Tailwind Position Demo</h1>

            <div className="grid grid-cols-3">
                {/* Static */}
                <div>
                    <h2 className="font-semibold mb-2">static (default)</h2>
                    <div className="border p-4 w-64 h-24 static bg-gray-100">
                        Static positioned element follows normal flow.
                    </div>
                </div>

                {/* Relative */}
                <div>
                    <h2 className="font-semibold mb-2">relative</h2>
                    <div className="border p-4 w-64 h-24 relative bg-gray-100">
                        <div className="absolute top-2 left-2 bg-blue-200 p-1">
                            Absolute inside relative
                        </div>
                        Relative parent allows child to be positioned absolutely.
                    </div>
                </div>

                {/* Absolute */}
                <div>
                    <h2 className="font-semibold mb-2">absolute</h2>
                    <div className="border p-4 w-64 h-24 relative bg-gray-100">
                        <div className="absolute bottom-2 right-2 bg-green-200 p-1">
                            Positioned absolutely
                        </div>
                    </div>
                </div>

                {/* Fixed */}
                <div>
                    <h2 className="font-semibold mb-2">fixed</h2>
                    <div className="border p-4 w-64 h-24 bg-gray-100 relative">
                        Scroll down to see the fixed box.
                        <div className="fixed bottom-4 right-4 bg-red-200 p-2">
                            Fixed element
                        </div>
                    </div>
                </div>

                {/* Sticky */}
                <div>
                    <h2 className="font-semibold mb-2">sticky</h2>
                    <div className="border p-4 w-64 h-48 overflow-auto bg-gray-100">
                        <div className="sticky top-0 bg-yellow-200 p-2">
                            Sticky element (stays at top while scrolling)
                        </div>
                        <div className="h-96 mt-2 bg-gray-50">
                            Scroll inside this box to see sticky behavior
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PositionDemo;