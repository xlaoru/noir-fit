"use client"

import { IUserPageProps } from "@/utils/models";
import { usePathname } from "next/navigation";
import Orders from "../Orders";
import Profile from "../Profile";
import Settings from "../Settings";
import SignOut from "../SignOut";
import UserInfoTab from "../UserInfoTab";

const tabs = [
    "Profile",
    "Orders",
    "Settings",
    "Sign Out"
]

export default function UserPage({
    email,
    phoneNumber,
    firstName,
    lastName,
    address,
    city,
    country,
    zipCode,
    cardNumber,
    expireDate,
    cvv,
    nameOfCard,
    orders,
    slug,
    statuses,
    avatar
}: IUserPageProps) {
    const pathname = usePathname()

    const currentTab = decodeURIComponent(pathname.split("/").slice(-1)[0] ?? "")
        .toLowerCase()
        .replace(/\s+/g, "")

    function renderSelectedSection() {
        switch (currentTab) {
            case "profile":
                return (
                    <Profile
                        email={email}
                        phoneNumber={phoneNumber}
                        firstName={firstName}
                        lastName={lastName}
                        address={address}
                        city={city}
                        country={country}
                        zipCode={zipCode}
                        cardNumber={cardNumber}
                        expireDate={expireDate}
                        cvv={cvv}
                        nameOfCard={nameOfCard}
                        avatar={avatar}
                    />
                )
            case "orders":
                return (
                    <Orders orders={orders} slug={slug} statuses={statuses} />
                )
            case "settings":
                return (
                    <Settings />
                )
            case "signout":
                return (
                    <SignOut />
                )
        }
    }

    return (
        <section>
            <div className="section-container py-0">
                <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-6 lg:gap-8">
                    <div className="w-full">
                        <div className="lg:sticky lg:top-24 flex flex-col gap-4">
                            <h2 className="text-left">Account</h2>
                            <UserInfoTab slug={slug} tabs={tabs} currentTab={currentTab} />
                        </div>
                    </div>
                    <div className="w-full min-w-0 flex flex-col gap-4 lg:pt-20">
                        {renderSelectedSection()}
                    </div>
                </div>
            </div>
        </section>
    )
}
