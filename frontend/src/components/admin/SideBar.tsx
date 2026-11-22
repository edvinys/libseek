import React, {useEffect, useState} from 'react'
import {
    CAvatar,
    CDropdown,
    CDropdownDivider,
    CDropdownItem,
    CDropdownMenu,
    CDropdownToggle,
    CNavGroup,
    CNavItem,
    CNavLink,
    CSidebar,
    CSidebarBrand,
    CSidebarFooter,
    CSidebarHeader,
    CSidebarNav,
} from '@coreui/react'

import CIcon from '@coreui/icons-react'
import {
    cilAccountLogout,
    cilBarChart,
    cilBook,
    cilCloudDownload,
    cilCreditCard,
    cilMinus,
    cilOptions,
    cilPlus,
    cilSettings,
    cilUser,
} from '@coreui/icons'

import Caller, {type Result} from "../../API/Caller.ts";
import User from "../../data/User.ts";
import {useNavigate} from "react-router-dom";
import libseekLogo from "../../../public/libseek-logo-horizontal-color.svg"
import githubLogo from "../../assets/GitHub_logo.png"
import useAuth from "../../auth/useAuth.ts";

export const SideBar = () =>
{
    const [user, setUser] = useState<User | null>(null);
    const navigate = useNavigate();
    const {logout} = useAuth();

    useEffect((): void =>
    {
        async function loadUser()
        {
            const result: Result<User | null> = await Caller.getEmailNameSurname();
            if (result.ok)
                setUser(result.fetchResult);
            else
                console.log("Error trying to get user credentials:" + result);
        }

        void loadUser()
    }, []);

    async function handleLogout(): Promise<void>
    {
        await logout();
        navigate("", {replace: true})
    }

    return (
        <CSidebar className="border-end min-vh-100" unfoldable={false}>
            {/* Logo */}
            <CSidebarHeader className="position-relative">
                <CSidebarBrand>
                    <img
                        alt="Libseek logo"
                        width="100px"
                        height="auto"
                        src={libseekLogo}>
                    </img>
                </CSidebarBrand>
            </CSidebarHeader>

            <CSidebarNav variant="tree">
                {/* Dashboard */}
                <CNavItem as="div">
                    <CNavLink
                        onClick={() => navigate("/dashboard")}
                        style={{cursor: "pointer"}}>
                        <CIcon customClassName="nav-icon" icon={cilBarChart}/>Dashboard
                    </CNavLink>
                </CNavItem>

                {/* Books */}
                <CNavGroup
                    toggler={({visible}) => (
                        <>
                            <CIcon customClassName="nav-icon" icon={cilBook}/> Books
                            <span className="nav-group-toggle-indicator">
                <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus}/>
              </span></>)} compact visible>
                    <CNavLink
                        onClick={() => navigate("/book/add")}
                        style={{cursor: "pointer", paddingLeft: "25px"}}>
                        <CNavItem href="#">Add</CNavItem>
                    </CNavLink>
                    <CNavLink
                        onClick={() => navigate("/book/remove")}
                        style={{cursor: "pointer", paddingLeft: "25px"}}>
                        <CNavItem href="#">Remove</CNavItem>
                    </CNavLink>
                </CNavGroup>

                {/* Authors */}
                <CNavGroup
                    toggler={({visible}) => (
                        <>
                            <CIcon customClassName="nav-icon" icon={cilUser}/> Authors
                            <span className="nav-group-toggle-indicator">
                <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus}/>
              </span></>)} compact visible>
                    <CNavLink
                        onClick={() => navigate("/author/add")}
                        style={{cursor: "pointer", paddingLeft: "25px"}}>
                        <CNavItem href="#">Add</CNavItem>
                    </CNavLink>
                    <CNavLink
                        onClick={() => navigate("/author/remove")}
                        style={{cursor: "pointer", paddingLeft: "25px"}}>
                        <CNavItem href="#">Remove</CNavItem>
                    </CNavLink>
                </CNavGroup>

                {/* Reservations */}
                <CNavItem as="div">
                    <CNavLink
                        onClick={() => navigate("/reservations")}
                        style={{cursor: "pointer"}}>
                        <CIcon customClassName="nav-icon" icon={cilUser}/> Reservations
                    </CNavLink>
                </CNavItem>

                {/* Coreui */}
                <CNavItem href="https://coreui.io">
                    <CIcon customClassName="nav-icon" icon={cilCloudDownload}/> Download CoreUI
                </CNavItem>
            </CSidebarNav>

            {/* Footer */}
            <CSidebarFooter className={"mt-auto"}>
                <CDropdown className="w-100" direction="dropup">
                    <CDropdownToggle
                        caret={false}
                        className="w-100 d-flex gap-2 p-1 align-items-center"
                        variant="ghost"
                    >
                        <CAvatar shape="rounded" size="md" src={githubLogo}/>
                        <div className="small text-start d-sidebar-narrow-none">
                            <div className="fw-semibold">{user ? `${user.name} ${user.surname}` : "Loading..."} </div>
                            <div>{user ? `${user.email}` : "Loading..."}</div>
                        </div>
                        <CIcon className="nav-icon ms-auto d-sidebar-narrow-none" icon={cilOptions}/>
                    </CDropdownToggle>
                    <CDropdownMenu className="w-100">
                        <CDropdownItem href="#">
                            <div className="d-flex align-items-center gap-2">
                                <CIcon icon={cilUser}/>
                                Account
                            </div>
                        </CDropdownItem>
                        <CDropdownItem href="#">
                            <div className="d-flex align-items-center gap-2">
                                <CIcon icon={cilCreditCard}/>
                                Billing
                            </div>
                        </CDropdownItem>
                        <CDropdownItem href="#">
                            <div className="d-flex align-items-center gap-2">
                                <CIcon icon={cilSettings}/>
                                Settings
                            </div>
                        </CDropdownItem>
                        <CDropdownDivider/>
                        <CDropdownItem onClick={() => handleLogout()}>
                            <div className="d-flex align-items-center gap-2">
                                <CIcon icon={cilAccountLogout}/>
                                Logout
                            </div>
                        </CDropdownItem>
                    </CDropdownMenu>
                </CDropdown>
            </CSidebarFooter>
        </CSidebar>
    )
}


// <CNavGroup
//     toggler={({ visible }) => (
//         <>
//                 <span className="nav-icon">
//                   <span className="nav-icon-bullet"></span>
//                 </span>{' '}
//             Items group 2
//             <span className="nav-group-toggle-indicator">
//                   <CIcon className="icon icon-sm" icon={visible ? cilMinus : cilPlus} />
//                 </span>
//         </>
//     )}
//     visible
// >
//     <CNavItem href="#">Item</CNavItem>
//     <CNavItem href="#">Item</CNavItem>
//
// </CNavGroup>