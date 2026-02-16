

import { MdDashboard } from "react-icons/md";
import { IoBagCheckSharp } from "react-icons/io5";
import { BiSolidOffer } from "react-icons/bi";
import { FaBox } from "react-icons/fa";
import { MdHomeFilled } from "react-icons/md";
import { MdOutlineMessage } from "react-icons/md";
import logo from '../assets/img/logo.jpeg'
import { IoIosSettings } from "react-icons/io";
import { CgToggleOn } from "react-icons/cg";





function Flex1() {
    return (
        <div className="first">
            <div className="a1">
                <img src={logo} />
            </div>
            <div className="a"></div>
            <div className="a"><MdDashboard />
                 live oders</div>
            <div className="a2"><a><IoBagCheckSharp />
                 Order Histor</a></div>
            <div className="a"><BiSolidOffer />
                Offers</div>
            <div className="a"><FaBox />

                Products</div>
            <div className="a">
                <MdHomeFilled />
Stock</div>
            <div className="a">
                <MdOutlineMessage />
Message</div>
            <div className="a">
                <IoIosSettings />
Settings</div>
            <div className="a"></div>
            <div className="a"></div>
            <div className="a"></div>
            <div className="a">Busy Mode <a><CgToggleOn /></a>
</div>
            <div className="a"></div>

        </div>
    )
}
export default Flex1