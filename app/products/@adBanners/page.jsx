import RoundedBox from '@/components/RoundedBox'
import Link from 'next/link'
import React from 'react'
import axios from "axios"

const Banner = ({ banner }) => {
    return (
        <div className="flex">
            <img src={banner.imgSrc} className="h-[100px]" />
            <div>
                <p>{banner.title}</p>
                <p>{`id: ${banner.id}`}</p>
                <Link href="/">{banner.link}</Link>
            </div>
        </div>
    )
}

const AdBannersPage = async () => {
    const response = await axios.get("http://localhost:8080/api/banners")
    const bannerArray = response.data.data

    console.log("---- banner loaded")
    return (
        <RoundedBox>
            <div className="flex flex-wrap gap-3">
                {bannerArray.map((banner) => <Banner key={banner.id} banner={banner} />)}
            </div>
        </RoundedBox>
    )
}

export default AdBannersPage