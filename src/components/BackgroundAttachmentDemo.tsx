export default function BackgroundAttachmentDemo() {
    return (
        <div className="space-y-12 p-6">
            <h2 className="text-xl font-bold">Background Attachment Example</h2>

            {/* bg-scroll */}
            <section className="h-64 overflow-y-scroll border-2 border-gray-400 bg-[url('https://picsum.photos/id/1015/800/600')] bg-scroll bg-cover">
                <div className="h-[600px] flex items-center justify-center text-white text-2xl font-bold">
                    bg-scroll → Background moves with container scroll
                </div>
            </section>

            {/* bg-local */}
            <section className="h-64 overflow-y-scroll border-2 border-gray-400 bg-[url('https://picsum.photos/id/1016/800/600')] bg-local bg-cover">
                <div className="h-[600px] flex items-center justify-center text-white text-2xl font-bold">
                    bg-local → Background scrolls with content inside
                </div>
            </section>

            {/* bg-fixed */}
            <section className="h-64 border-2 border-gray-400 bg-[url('https://picsum.photos/id/1018/800/600')] bg-fixed bg-cover">
                <div className="h-[600px] flex items-center justify-center text-white text-2xl font-bold">
                    bg-fixed → Background stays fixed, content scrolls
                </div>
            </section>
        </div>
    );
}