"use client"

import RoundedBox from "../RoundedBox"
import { refeshAll, refreshUserStatus } from "@/app/actions/revalidate"

const RefreshButtonGroup = () => {
    return (
        <div className="flex gap-3 m-3">
            <RoundedBox hasNoMargin onClick={refeshAll}>전체 새로고침</RoundedBox>

            <RoundedBox hasNoMargin onClick={refreshUserStatus}>유저 현황 새로고침</RoundedBox>
        </div>
    )
}

export default RefreshButtonGroup