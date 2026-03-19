export function Image({ src, alt }) {
    return(
        <div>
            <img src={src} alt={alt} className="relative w-[300px] h-[200px]"  />
        </div>
    )
}