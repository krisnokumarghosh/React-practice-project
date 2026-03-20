import { ChartColumnStacked, Menu } from "lucide-react";
import React from "react";
import Link from "./Link";





const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/home",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Results",
    path: "/results",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const links =  navLinks.map(route => <Link key={route.id} route={route}></Link>)

const NavBar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className=" lg:hidden btn btn-ghost">
            <Menu className="text-[#66ff00]"></Menu>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
           {
            links
           }
          </ul>
        </div>
        <div className="flex items-center gap-2">
          <a className="font-bold text-xl ml-4">Result Analyzer</a>
        <ChartColumnStacked className="hidden lg:grid text-[#66ff00]"></ChartColumnStacked>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal  px-1">
          {
           links
          }
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn bg-[#66ff00] text-black">Sign In</a>
      </div>
    </div>
  );
};

export default NavBar;
