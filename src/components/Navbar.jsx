import { IoDiamondOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { RxHamburgerMenu, RxAvatar } from "react-icons/rx";

export const Navbar = () => {
    return (
        <div className="p-4 flex flex-col md:flex-row shadow justify-between items-center gap-4 bg-[#F1F3F9] w-full md:px-10">

            <div className="flex items-center justify-start gap-2 border-2 border-[#739EF0] rounded-md p-2 w-full md:w-2/6 bg-white">

                <input
                    type="text"
                    placeholder="Find influencers to collaborate with"
                    className="placeholder:text-gray-400 p-1 focus:outline-none text-xs md:text-sm flex-1 bg-transparent"
                />

                <span className="text-md">
                    <IoIosSearch />
                </span>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-2 md:gap-4 text-white text-sm w-full md:w-fit">

                <div className="flex items-center justify-center gap-2 bg-[#EAAA45] hover:bg-[#ffac26] p-2 rounded-sm cursor-pointer flex-1 md:flex-none">
                    <IoDiamondOutline />

                    <span className="block">
                        Upgrade
                    </span>
                </div>

                <div className="flex items-center justify-center gap-2 bg-[#3975EA] hover:bg-[#1f69ff] p-2 rounded-sm cursor-pointer flex-1 md:flex-none">
                    <FaPlus />

                    <span className="whitespace-nowrap block">
                        Create Campaign
                    </span>
                </div>

                <div className="flex items-center justify-center gap-2 bg-white text-black text-xl p-2 rounded-lg">
                    <span>
                        <RxAvatar />
                    </span>

                    <span>
                        <RxHamburgerMenu />
                    </span>
                </div>

            </div>
        </div>
    )
}