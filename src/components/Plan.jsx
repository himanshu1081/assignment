import { IoArrowUpCircleOutline } from "react-icons/io5";

export const Plan = () => {
    return (
        <>
            <div className="p-4 md:px-8 flex items-start flex-col justify-center gap-4 h-fit w-full bg-white rounded-md">

                <h4 className="font-bold text-xl md:text-2xl">
                    Order Summary
                </h4>

                <div className="flex flex-col items-start justify-between border border-[#D4E4FD] p-4 gap-4 w-full rounded-md">

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">

                        <div>
                            <span className="font-bold text-2xl md:text-3xl">
                                ₹4,999
                            </span>

                            <span className="text-gray-500 text-sm md:text-base">
                                /month
                            </span>
                        </div>

                        <div className="flex flex-col items-start justify-center">

                            <span className="text-blue-500 text-xs font-bold">
                                SELECTED PLAN
                            </span>

                            <span className="text-lg md:text-xl font-bold">
                                Startup
                            </span>

                        </div>

                    </div>

                    <div className="text-sm text-gray-500">
                        Includes 5,000 credits/mo.
                    </div>

                </div>

                <div className="flex items-center justify-center bg-[#F5F8FF] hover:bg-[#bdcff9] border border-[#6BA7F6] text-sm p-3 rounded-3xl gap-2 w-full cursor-pointer text-center">

                    <IoArrowUpCircleOutline
                        color="blue"
                        className="min-w-fit"
                    />

                    <span className="text-blue-700 font-bold text-xs sm:text-sm md:text-base">
                        Upgrade your Growth Plan
                    </span>

                </div>
            </div>
        </>
    )
}