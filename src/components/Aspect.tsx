import Beach from "../assets/images/beach.png"

const Aspect = () => {
    return (
        <div className="max-w-md mx-auto border rounded my-10">
            <img className="rounded aspect-3/2 object-cover" src={Beach} />
        </div>
    )
}

export default Aspect