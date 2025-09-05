
const OverflowDemo = () => {
    return (
        <div className="p-6 space-y-6 mx-auto">
            <h1 className="text-2xl font-bold">Tailwind Overflow Demo</h1>

            <div className="grid grid-cols-3">
                {/* Overflow Auto */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-auto</h2>
                    <div className="border p-4 w-64 h-24 overflow-auto">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow Hidden */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-hidden</h2>
                    <div className="border p-4 w-64 h-24 overflow-hidden">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow Scroll */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-scroll</h2>
                    <div className="border p-4 w-64 h-24 overflow-scroll">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow Clip */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-clip</h2>
                    <div className="border p-4 w-64 h-24 overflow-clip">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow Visible */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-visible</h2>
                    <div className="border p-4 w-64 h-24 overflow-visible">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow X Auto */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-x-auto</h2>
                    <div className="border p-4 w-64 h-24 overflow-x-auto whitespace-nowrap">
                        <span className="inline-block w-96 bg-yellow-200">Horizontal Scroll</span>
                    </div>
                </div>

                {/* Overflow Y Auto */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-y-auto</h2>
                    <div className="border p-4 w-64 h-24 overflow-y-auto">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Quisque fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow X Scroll */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-x-scroll</h2>
                    <div className="border p-4 w-64 h-24 overflow-x-scroll whitespace-nowrap">
                        <span className="inline-block w-96 bg-green-200">Horizontal Scroll</span>
                    </div>
                </div>

                {/* Overflow Y Scroll */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-y-scroll</h2>
                    <div className="border p-4 w-64 h-24 overflow-y-scroll">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Quisque fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow X Hidden */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-x-hidden</h2>
                    <div className="border p-4 w-64 h-24 overflow-x-hidden whitespace-nowrap">
                        <span className="inline-block w-96 bg-red-200">Hidden horizontally</span>
                    </div>
                </div>

                {/* Overflow Y Hidden */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-y-hidden</h2>
                    <div className="border p-4 w-64 h-24 overflow-y-hidden">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>

                {/* Overflow X Clip */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-x-clip</h2>
                    <div className="border p-4 w-64 h-24 overflow-x-clip whitespace-nowrap">
                        <span className="inline-block w-96 bg-purple-200">Clipped horizontally</span>
                    </div>
                </div>

                {/* Overflow Y Clip */}
                <div>
                    <h2 className="font-semibold mb-2">overflow-y-clip</h2>
                    <div className="border p-4 w-64 h-24 overflow-y-clip">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
                            fringilla.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OverflowDemo;