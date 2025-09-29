import React from "react"

type DeviceType = "macbook" | "ipad" | "iphone"

interface DeviceFrameProps {
  device: DeviceType
  children: React.ReactNode
}

export default function DeviceFrame({ device, children }: DeviceFrameProps) {
  const baseStyle =
    "relative bg-black shadow-2xl overflow-hidden mx-auto border border-gray-600"

  if (device === "macbook") {
    return (
      <div className="relative w-[90%] max-w-5xl">
        {/* Laptop lid */}
        <div
          className={`${baseStyle} rounded-t-2xl border-[8px] border-gray-400 h-[500px]`}
        >
          <div className="w-full h-full bg-[#1e1e1e]">{children}</div>
        </div>
        {/* Base */}
        <div className="w-[95%] mx-auto h-6 bg-gradient-to-b from-gray-400 to-gray-600 rounded-b-xl shadow-inner" />
      </div>
    )
  }

  if (device === "ipad") {
    return (
      <div
        className={`${baseStyle} rounded-3xl w-[80%] max-w-3xl h-[500px] border-[12px] border-gray-700 bg-black`}
      >
        {/* Camera dot */}
        <div className="absolute z-10 w-3 h-3 -translate-x-1/2 bg-gray-300 rounded-full top-2 left-1/2" />
        <div className="w-full h-full bg-[#1e1e1e] rounded-2xl overflow-hidden">
          {children}
        </div>
      </div>
    )
  }

  if (device === "iphone") {
    return (
      <div
        className={`${baseStyle} rounded-[3rem] w-[300px] h-[600px] border-[12px] border-gray-700 bg-black`}
      >
        {/* Notch */}
        <div className="absolute top-0 z-10 w-32 h-8 -translate-x-1/2 bg-black left-1/2 rounded-b-2xl" />
        <div className="w-full h-full rounded-[2.5rem] bg-[#1e1e1e] overflow-hidden pt-6">
          {children}
        </div>
      </div>
    )
  }

  return null
}
