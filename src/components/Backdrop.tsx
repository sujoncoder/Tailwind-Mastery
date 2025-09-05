export default function BackdropExample() {
    return (
        <div className="h-screen bg-[url('https://picsum.photos/id/1015/1200/800')] bg-cover flex items-center justify-center">
            {/* Overlay box */}
            <div className="backdrop-blur-md bg-white/30 p-10 rounded-xl shadow-xl">
                <h2 className="text-2xl font-bold">Backdrop Example</h2>
                <p className="mt-2">
                    This box uses <span className="font-semibold">backdrop-blur</span> to blur the background behind it.
                </p>
            </div>
        </div>
    );
}