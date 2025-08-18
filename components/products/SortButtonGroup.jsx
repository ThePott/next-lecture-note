"use client"

import { useRouter } from 'next/navigation'

const SortButtonGroup = () => {
    const router = useRouter()

    const handleClickAsc = () => {
        console.log("clicked")
        router.push("/products?sort=asc")
    }
    const handleClickDesc = () => {
        router.push("/products?sort=desc")
    }
    return (
        <div>
            <button className="p-3 bg-amber-300" onClick={handleClickAsc}>ASC</button>
            <button className="p-3 bg-blue-300" onClick={handleClickDesc}>DESC</button>
        </div>
    )
}

export default SortButtonGroup