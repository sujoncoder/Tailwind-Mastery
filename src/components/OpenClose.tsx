
const OpenClose = () => {
    return (
        <details className="border max-w-sm mx-auto rounded p-4 open:border-blue-500 open:bg-blue-100 my-10">
            <summary className="cursor-pointer font-bold">Click me</summary>
            <p className="mt-2">
                This content is visible when details is open.
            </p>
        </details>
    )
}

export default OpenClose