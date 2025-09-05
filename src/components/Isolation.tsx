import { useState } from "react";

export default function IsolatedModalDemo() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative max-w-sm mx-auto flex items-center justify-center p-6">

            {/* Background Content */}
            <div {...(!isOpen ? {} : { inert: true })} className="text-center">
                <h1 className="text-2xl font-bold mb-4">Background Content</h1>
                <button
                    onClick={() => setIsOpen(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded shadow"
                >
                    Open Modal
                </button>
            </div>

            {/* Modal Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center isolate"
                    onClick={() => setIsOpen(false)}
                >
                    {/* Modal Box */}
                    <div
                        className="bg-white rounded-lg p-6 w-96 transition-all duration-500
                       starting:opacity-0 starting:scale-75"
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                    >
                        <h2 className="text-xl font-bold mb-4">Modal Title</h2>
                        <p className="mb-4">
                            This modal is isolated and background is inert.
                        </p>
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