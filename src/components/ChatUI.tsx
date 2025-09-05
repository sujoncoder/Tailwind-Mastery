import ChatIcon from "../assets/icons/chat.png"

const ChatUI = () => {
    return (
        <div className="max-w-sm mx-auto border flex items-center gap-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5">
            <img className="size-12 shrink-0" src={ChatIcon} alt="chatIcon" />

            <div>
                <h1 className="text-xl font-semibold text-slate-700">ChitChat</h1>
                <p className="text-gray-500">You have a new message!</p>
            </div>
        </div>
    )
}

export default ChatUI