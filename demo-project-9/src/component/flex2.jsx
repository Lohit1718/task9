import { MdSearch } from "react-icons/md";
import { LiaToggleOnSolid } from "react-icons/lia";
import { FaBell } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import prof from '../assets/img/profile.avif'
import { IoCalendarOutline } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { TbPointFilled } from "react-icons/tb";
import i1 from '../assets/img/im1.jpg'
import i2 from '../assets/img/im2.jpg'
import i3 from '../assets/img/im3.jpg'
import i4 from '../assets/img/im4.jpg'
import i5 from '../assets/img/im5.jpg'
import i6 from '../assets/img/im6.jpg'
import i7 from '../assets/img/im7.jpg'

function Flex2() {
    return (
        <div className="second">
            <div className="b1">
                <div className="e1">
                    <div className="f1"><MdSearch />
                    </div>
                    <div className="f2"><input type="text" placeholder="search" /></div>
                </div>
                <div className="e2"></div>
                <div className="e3">Open For Order</div>
                <div className="e4"><LiaToggleOnSolid />
                </div>
                <div className="e5">
                    <FaBell />

                </div>
                <div className="e6">
                    <img src={prof} />
                </div>
                <div className="e7">Lubomir Dvorok
                    <a><FaAngleDown />
                    </a>
                </div>
            </div>
            <div className="b2">
                <div className="b3">Order History</div>
                <div className="b4">
                    <div className="g1">
                        <a><button>All Order</button></a>
                        <button>Summary</button>
                        <button>Completed</button>
                        <button>Cancelled</button>
                    </div>
                    <div className="g2">
                        <button>
                            <IoCalendarOutline />
                            11-01-2021</button>
                        To
                        <button>
                            <IoCalendarOutline />
                            11-03-2021</button>
                    </div>
                </div>
                <div className="b5">
                    <div className="c">
                        <div className="d1">Id
                            <FaAngleDown />
                        </div>
                        <div className="d2"><a>Name</a></div>
                        <div className="d3">Payment</div>
                        <div className="d4">Time remaining
                            <FaAngleDown />
                        </div>
                        <div className="d5">Type</div>
                        <div className="d6">Status</div>
                        <div className="d7">Total</div>
                        <div className="d8">Action</div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i1} /></div>
                            <div className="h2">Brooklyn Zoe</div>
                        </div>
                        <div className="d3">Cash</div>
                        <div className="d4">
                            <IoMdTime />
                            13min</div>
                        <div className="d5"><a>Delivery</a></div>
                        <div className="d6"><a><TbPointFilled />
                            Delivered</a></div>
                        <div className="d7">$12.00</div>
                        <div className="d8"><button><CiMenuKebab />
                        </button></div>
                    </div>
                    <div className="c1">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1">
                                <img src={i2} />
                            </div>
                            <div className="h2">Alice Krejtova</div>
                        </div>
                        <div className="d3">paid</div>
                        <div className="d4"><IoMdTime />
                            49min</div>
                        <div className="d5">collection</div>
                        <div className="d6"><TbPointFilled />
                            collected</div>
                        <div className="d7">$14.00</div>
                        <div className="d9"><div className="i"><a>Refund</a></div>
                        <div className="i">Message </div></div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i3} /></div>
                            <div className="h2">Juriman Van</div>
                        </div>
                        <div className="d3">Cash</div>
                        <div className="d4"><IoMdTime />
                            07min</div>
                        <div className="d5"><a>Delivery</a></div>
                        <div className="d6"><n><TbPointFilled />
                            cancelled</n></div>
                        <div className="d7">$10.00</div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i4} /></div>
                            <div className="h2">Tio Chin-Ho</div>
                        </div>
                        <div className="d3">Paid</div>
                        <div className="d4"><IoMdTime />
                            49min</div>
                        <div className="d5">collection</div>
                        <div className="d6"><TbPointFilled />
                            collected</div>
                        <div className="d7">$26.00</div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i5} /></div>
                            <div className="h2">Shoamkh Ali</div>
                        </div>
                        <div className="d3">Cash</div>
                        <div className="d4"><IoMdTime />
                            13min</div>
                        <div className="d5"><a>Delivery</a></div>
                        <div className="d6"><a><TbPointFilled />
                            Delivered</a></div>
                        <div className="d7">$08.00</div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i6} /></div>
                            <div className="h2">Nik Bove</div>
                        </div>
                        <div className="d3">Paid</div>
                        <div className="d4"><IoMdTime />
                            00min</div>
                        <div className="d5">collection</div>
                        <div className="d6"><n><TbPointFilled />
                            cancelled</n></div>
                        <div className="d7">$15.00</div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                    <div className="c">
                        <div className="d1">#2632</div>
                        <div className="d2">
                            <div className="h1"><img src={i7} /></div>
                            <div className="h2">Uhwa Himona</div>
                        </div>
                        <div className="d3">Cash</div>
                        <div className="d4"><IoMdTime />
                            15min</div>
                        <div className="d5"><a>Delivery</a></div>
                        <div className="d6"><a><TbPointFilled />
                            Delivered</a></div>
                        <div className="d7">$19.00</div>
                        <div className="d8">
                            <button><CiMenuKebab />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Flex2