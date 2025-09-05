
const Checked = () => {
    return (
        <label className="flex justify-center items-center gap-2 cursor-pointer">
            <input type="checkbox" className="peer" />
            <span className="text-gray-500 peer-checked:text-green-500">
                I agree to the terms
            </span>
        </label>
    )
}

export default Checked