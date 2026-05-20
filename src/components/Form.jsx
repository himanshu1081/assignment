import { useState } from "react";

export const Form = () => {
    const [showModal, setShowModal] = useState(false)

    const [formData, setFormData] = useState({
        companyName: "",
        email: "",
        gstNumber: "",
        panNumber: "",
        premise: "",
        street: "",
        state: "",
        city: "",
        country: "",
        pinCode: ""
    })

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const requiredFields = {
            companyName: formData.companyName,
            email: formData.email,
            premise: formData.premise,
            street: formData.street,
            state: formData.state,
            city: formData.city,
            country: formData.country,
            pinCode: formData.pinCode
        }

        const isEmpty = Object.values(requiredFields).some(
            value => value.trim() === ""
        )

        if (isEmpty) {
            alert("Please fill all required fields")
            return
        }

        setShowModal(true)
    }

    return (
        <>
            {
                showModal &&
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
                    <div className="bg-white rounded-lg p-6 flex flex-col gap-4 w-full max-w-md">
                        <h2 className="text-2xl font-bold">
                            Form Submitted
                        </h2>

                        <p className="text-gray-500">
                            Your billing details have been submitted successfully.
                        </p>

                        <button
                            onClick={() => setShowModal(false)}
                            className="bg-[#1977F2] text-white p-2 rounded-md font-semibold cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                </div>
            }

            <div className="flex flex-col gap-5 h-fit bg-white px-4 md:px-10 py-6 rounded-lg md:w-full">
                <div className="flex justify-between items-start flex-col gap-2">
                    <h4 className="text-2xl md:text-3xl font-semibold">
                        Review your details
                    </h4>

                    <h2 className="text-lg md:text-xl text-gray-500 font-semibold">
                        Billing Information
                    </h2>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="w-full flex flex-col justify-center items-center gap-7"
                >

                    <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-5 md:gap-10 w-full">

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="companyName">
                                Company Name
                            </label>

                            <input
                                type="text"
                                placeholder="abhigyan"
                                name="companyName"
                                id="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="email">
                                Email
                            </label>

                            <input
                                type="email"
                                placeholder="abhigyan@getreelax.com"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-5 md:gap-10 w-full">

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="gstNumber">
                                GST Number <span className="text-gray-500">(Optional)</span>
                            </label>

                            <input
                                type="text"
                                placeholder="GST Number"
                                name="gstNumber"
                                id="gstNumber"
                                value={formData.gstNumber}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="panNumber">
                                PAN Number <span className="text-gray-500">(Optional)</span>
                            </label>

                            <input
                                type="text"
                                placeholder="PAN Number"
                                name="panNumber"
                                id="panNumber"
                                value={formData.panNumber}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-5 md:gap-10 w-full">

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="premise">
                                Premise/House no.
                            </label>

                            <input
                                type="text"
                                placeholder="Premise/House no."
                                name="premise"
                                id="premise"
                                value={formData.premise}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="street">
                                Street
                            </label>

                            <input
                                type="text"
                                placeholder="Street"
                                name="street"
                                id="street"
                                value={formData.street}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-5 md:gap-10 w-full">

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="state">
                                State
                            </label>

                            <select
                                name="state"
                                id="state"
                                value={formData.state}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC] text-gray-500"
                            >
                                <option value="">Select state</option>
                                <option value="example1">Example 1</option>
                                <option value="example2">Example 2</option>
                                <option value="example3">Example 3</option>
                                <option value="example4">Example 4</option>
                            </select>
                        </span>

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="city">
                                City
                            </label>

                            <select
                                name="city"
                                id="city"
                                value={formData.city}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC] text-gray-500"
                            >
                                <option value="">Select city</option>
                                <option value="example1">Example 1</option>
                                <option value="example2">Example 2</option>
                                <option value="example3">Example 3</option>
                                <option value="example4">Example 4</option>
                            </select>
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center text-sm gap-5 md:gap-10 w-full">

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="country">
                                Country
                            </label>

                            <input
                                type="text"
                                placeholder="India"
                                name="country"
                                id="country"
                                value={formData.country}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>

                        <span className="flex flex-col gap-2 w-full">
                            <label htmlFor="pinCode">
                                Pin Code
                            </label>

                            <input
                                type="text"
                                placeholder="Pincode"
                                name="pinCode"
                                id="pinCode"
                                value={formData.pinCode}
                                onChange={handleChange}
                                className="p-2 border border-[#ECEEF1] rounded-sm w-full bg-[#F8FAFC]"
                            />
                        </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 w-full items-stretch sm:items-end justify-end">

                        <button
                            type="button"
                            className="font-bold border p-2 px-4 border-black/40 rounded-md hover:bg-[#cccccc] cursor-pointer"
                        >
                            Cancel
                        </button>

                        <button
                            className="font-bold bg-[#1977F2] hover:bg-[#0e6ae2] cursor-pointer p-2 px-4 text-white rounded-md"
                            type="submit"
                        >
                            Submit Details
                        </button>
                    </div>

                </form>
            </div>
        </>
    )
}