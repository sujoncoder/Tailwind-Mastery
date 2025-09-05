import Pic from "../assets/images/profile.jpg"

const Profile = () => {
    return (
        <div className="flex justify-center items-center py-10">
            <div className="max-w-sm flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 border rounded-lg bg-white shadow border-slate-500/50">
                <img className="mx-auto block h-20 rounded-full sm:mx-0 sm:shrink-0" src={Pic} alt="pic" />
                <div className="space-y-2 text-center sm:text-left">
                    <div className="space-y-0.5">
                        <p className="text-lg font-semibold text-black">Erin Lindford</p>
                        <p className="font-medium text-gray-500">Product Engineer</p>
                    </div>
                    <button className="border-purple-200 border rounded-full px-4 py-1 transition duration-400 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700">
                        Message
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Profile