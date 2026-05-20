import { TfiWallet } from "react-icons/tfi";
import { LuTag } from "react-icons/lu";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { useState, useEffect } from "react";

export const Payment = () => {
    const planPrice = 4999;
    const yearlyPrice = planPrice * 12;

    const coupons = [
        {
            coupon: "WELCOME20",
            discount: 20
        },
        {
            coupon: "ANNUAL50",
            discount: 50
        },
        {
            coupon: "SUPER10",
            discount: 10
        }
    ];

    const [priceDistribution, setPriceDistribution] = useState({
        totalPrice: 0,
        discount: 0,
        tax: 0
    });

    const [couponDropdown, setCouponDropdown] = useState(true);
    const [selectedDiscount, setSelectedDiscount] = useState("");
    const [validCoupon, setValidCoupon] = useState(false);
    const [useWallet, setUseWallet] = useState(false);

    const handleCoupon = (e) => {
        setSelectedDiscount(e.target.value.toUpperCase());
    };

    const calculatePrice = () => {
        let totalDiscount = 0;

        const matchedCoupon = coupons.find(
            coupon => coupon.coupon === selectedDiscount
        );

        if (matchedCoupon) {
            if (matchedCoupon.coupon === "WELCOME20") {
                totalDiscount =
                    (planPrice * matchedCoupon.discount) / 100;
            } else {
                totalDiscount =
                    (yearlyPrice * matchedCoupon.discount) / 100;
            }
        }

        const discountedPrice = yearlyPrice - totalDiscount;

        const tax = (discountedPrice * 18) / 100;

        let total = discountedPrice + tax;

        if (useWallet) {
            total -= 500;
        }

        setPriceDistribution({
            totalPrice: total,
            tax,
            discount: totalDiscount
        });
    };

    useEffect(() => {
        calculatePrice();
    }, [useWallet, selectedDiscount]);

    const checkCoupon = () => {
        const isValid = coupons.some(
            coupon => coupon.coupon === selectedDiscount
        );

        setValidCoupon(isValid);

        if (!isValid) {
            alert("Invalid Coupon");
        }
    };

    const removeCoupon = () => {
        setValidCoupon(false);
        setSelectedDiscount("");
    };

    return (
        <>
            <div className="p-4 md:p-6 flex items-start flex-col justify-center gap-4 h-fit w-full bg-white rounded-md">

                <div className="border border-black/20 p-4 flex items-center justify-between gap-2 w-full text-sm rounded-sm">

                    <div className="flex gap-2 items-center w-full">
                        <TfiWallet color="#5299F2" />

                        <span className="flex flex-col">
                            <span className="font-bold">
                                Wallet balance
                            </span>

                            <span className="text-xs text-gray-500">
                                ₹500.00 available
                            </span>
                        </span>
                    </div>

                    <button
                        onClick={() => setUseWallet(!useWallet)}
                        className="p-2 font-semibold rounded-sm px-3 text-blue-600 border cursor-pointer whitespace-nowrap"
                    >
                        {useWallet ? "Remove" : "Apply"}
                    </button>

                </div>

                <div className="w-full flex flex-col gap-2 items-center justify-between border border-black/20 rounded-sm">

                    <div
                        onClick={() => setCouponDropdown(!couponDropdown)}
                        className="w-full flex items-center justify-between border-b p-4 border-black/20 cursor-pointer"
                    >

                        <span className="flex gap-2 items-center justify-center">
                            <LuTag />

                            <span className="font-bold">
                                Apply Coupon
                            </span>
                        </span>

                        <span>
                            {
                                !couponDropdown
                                    ? <IoIosArrowDown />
                                    : <IoIosArrowUp />
                            }
                        </span>

                    </div>

                    {
                        couponDropdown &&
                        <div className="p-4 flex flex-col items-start justify-center gap-3 w-full text-sm">

                            <div className="flex flex-col sm:flex-row gap-2 items-center justify-between w-full">

                                <input
                                    type="text"
                                    placeholder="Enter coupon code"
                                    value={selectedDiscount}
                                    onChange={handleCoupon}
                                    className={`p-2 border ${validCoupon
                                            ? "border-green-500"
                                            : "border-black/20"
                                        } rounded-sm w-full flex-1`}
                                />

                                {
                                    validCoupon
                                        ?
                                        <button
                                            onClick={removeCoupon}
                                            className="p-2 font-semibold rounded-sm px-3 text-red-600 border cursor-pointer w-full sm:w-fit"
                                        >
                                            Remove
                                        </button>
                                        :
                                        <button
                                            onClick={checkCoupon}
                                            className="p-2 font-semibold rounded-sm px-3 text-blue-600 border cursor-pointer w-full sm:w-fit"
                                        >
                                            Apply
                                        </button>
                                }

                            </div>

                            <div
                                onClick={() => setSelectedDiscount("WELCOME20")}
                                className="border border-black/20 rounded-lg flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between p-3 w-full cursor-pointer"
                            >

                                <span className="flex flex-col gap-1">

                                    <span className="font-bold text-sm">
                                        WELCOME20
                                    </span>

                                    <span className="text-gray-500 text-xs">
                                        20% off on your first month
                                    </span>

                                </span>

                                <input
                                    type="radio"
                                    name="discount"
                                    value="WELCOME20"
                                    checked={selectedDiscount === "WELCOME20"}
                                    onChange={(e) => setSelectedDiscount(e.target.value)}
                                    className="
                                    appearance-none
                                    w-5 h-5
                                    rounded-full
                                    border-2
                                    border-blue-500
                                    bg-white
                                    checked:bg-[radial-gradient(circle,_#3b82f6_35%,_white_40%)]
                                "
                                />

                            </div>

                            <div
                                onClick={() => setSelectedDiscount("ANNUAL50")}
                                className="border border-black/20 rounded-lg flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between p-3 w-full cursor-pointer"
                            >

                                <span className="flex flex-col gap-1">

                                    <span className="font-bold text-sm">
                                        ANNUAL50
                                    </span>

                                    <span className="text-gray-500 text-xs">
                                        50% off on annual plans
                                    </span>

                                </span>

                                <input
                                    type="radio"
                                    name="discount"
                                    value="ANNUAL50"
                                    checked={selectedDiscount === "ANNUAL50"}
                                    onChange={(e) => setSelectedDiscount(e.target.value)}
                                    className="
                                    appearance-none
                                    w-5 h-5
                                    rounded-full
                                    border-2
                                    border-blue-500
                                    bg-white
                                    checked:bg-[radial-gradient(circle,_#3b82f6_35%,_white_40%)]
                                "
                                />

                            </div>

                        </div>
                    }

                </div>

                <div className="text-sm text-gray-600 w-full flex flex-col gap-2">

                    <span className="w-full flex justify-between items-center gap-4">
                        <span>Subtotal</span>

                        <span className="text-black font-bold text-right">
                            ₹{(planPrice * 12).toLocaleString("en-IN")}
                        </span>
                    </span>

                    {
                        validCoupon &&
                        <span className="w-full flex justify-between items-center gap-4">

                            <span>Discount</span>

                            <span className="text-black font-bold text-right">
                                - ₹{priceDistribution.discount.toLocaleString("en-IN")}
                            </span>

                        </span>
                    }

                    <span className="w-full flex justify-between items-center gap-4">

                        <span>Tax (18% GST)</span>

                        <span className="text-black font-bold text-right">
                            ₹{priceDistribution.tax.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>

                    </span>

                    {
                        useWallet &&
                        <span className="w-full flex justify-between items-center gap-4">

                            <span>Wallet Balance</span>

                            <span className="text-black font-bold text-right">
                                - ₹500.00
                            </span>

                        </span>
                    }

                </div>

                <span className="border-b border-black/10 w-full"></span>

                <div className="flex justify-between items-center gap-4 w-full">

                    <span className="font-bold text-sm sm:text-base">
                        Total due today
                    </span>

                    <span className="text-xl sm:text-2xl font-extrabold text-[#0c60cf] text-right">
                        ₹{priceDistribution.totalPrice.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </span>

                </div>

                <button className="w-full bg-[#1977F2] hover:bg-[#1565ce] p-3 text-center text-white rounded-md cursor-pointer font-bold">
                    Proceed to Payment
                </button>

            </div>
        </>
    );
};