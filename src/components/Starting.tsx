import { useState } from "react";

export default function ModalDemo() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="max-w-sm mx-auto flex justify-center">
            <button
                onClick={() => setIsOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded shadow mb-10"
            >
                Open Modal
            </button>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center"
                    onClick={() => setIsOpen(false)}
                >
                    {/* Modal Box */}
                    <div
                        className="bg-white rounded-lg p-6 w-80 transition-all duration-500
                       starting:opacity-0 starting:scale-75"
                        onClick={(e) => e.stopPropagation()} // Click block to prevent closing
                    >
                        <h2 className="text-xl font-bold mb-4">Modal Title</h2>
                        <p className="mb-4">This is a smooth animated modal using starting:!</p>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="px-3 py-1 bg-red-500 text-white rounded"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}