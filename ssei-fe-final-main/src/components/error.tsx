interface IProps{
    error:string
    className?:string
}

export default function Error({error,className=''}:IProps) {
    return <div>
        {error && (
            <div
                style={{ letterSpacing: "0.5px" }}
                className={`mb-4 text-xs  text-color  bg-[#FFC4CC] p-2 pl-2 rounded-md ${className}`}
            >
                {error}
            </div>
        )}
    </div>
}