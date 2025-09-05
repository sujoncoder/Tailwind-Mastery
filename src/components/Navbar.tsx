import logo from "../assets/logo.svg"

const Navbar = () => {

    const links = [
        {
            href: "/guide",
            title: "Guide"
        },
        {
            href: "/pricing",
            title: "Pricing"
        },
        {
            href: "/login",
            title: "Login"
        }
    ];


    return (
        <div className="flex justify-between items-center px-4 py-4">
            <img src={logo} width={50} height={50} alt="logo" />

            <div className="flex items-center gap-6">
                {links.map((link, index) => (
                    <li
                        className="list-none text-neutral-800 font-medium hover:text-neutral-500 transition duration-200 cursor-pointer"
                        key={index}
                    >
                        {link.title}
                    </li>
                ))}

                <button className="bg-[#2262C7] px-4 py-2 rounded-lg shadow-lg text-white font-semibold text-shadow-md cursor-pointer tracking-wider">
                    Get started
                </button>
            </div>
        </div>
    )
}

export default Navbar