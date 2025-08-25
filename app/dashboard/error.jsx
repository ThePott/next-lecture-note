"use client"

import ErrorBox from "../../error/ErrorBox"

const DashboardError = ({ error, reset }) => {
  return (
    <ErrorBox error={error} reset={reset} />
  )
}

export default DashboardError