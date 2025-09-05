export default function ShadowComparison() {
    const shadows = [
        { name: "No Shadow", class: "shadow-none" },
        { name: "Small", class: "shadow-sm" },
        { name: "Default", class: "shadow" },
        { name: "Medium", class: "shadow-md" },
        { name: "Large", class: "shadow-lg" },
        { name: "XL", class: "shadow-xl" },
        { name: "2XL", class: "shadow-2xl" },
        { name: "Inner (Inset)", class: "shadow-inner" },
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-10">
            <h2 className="text-2xl font-bold mb-6">Tailwind Shadows Comparison</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {shadows.map((s, i) => (
                    <div
                        key={i}
                        className={`w-40 h-24 rounded-lg bg-white flex items-center justify-center text-center p-2 ${s.class}`}
                    >
                        {s.name}
                    </div>
                ))}
            </div>
        </div>
    );
}
