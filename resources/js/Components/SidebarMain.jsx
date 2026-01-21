"use client";
import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import {
    Sidebar,
    SidebarBody,
    SidebarLink,
    Logo,
    LogoIcon,
    SidebarHeader,
} from "@/Components/ui/sidebar";
import { cn } from "@/lib/utils";
import { router } from "@inertiajs/react";
import { Guitar, BarChart3, LogOut } from "lucide-react";

export default function SidebarMain({ children }) {
    const [open, setOpen] = useState(false);

    const { props } = usePage();
    const user = props.auth?.user; // ✅ get current logged-in user

    useEffect(() => {
        if (user) {
            console.log("User iD:", user.id);
            console.log("User Name:", user.name);
            console.log("User Role:", user.role);
        } else {
            console.log("No authenticated user found.");
        }
    }, [user]);

    const mainLinks =
        user?.role === "admin"
            ? [
                  {
                      label: "Criteria Scores",
                      icon: <BarChart3 />,
                      route: "admin.scores_per_criteria",
                  },
                  {
                      label: "Total Scores",
                      icon: <BarChart3 />,
                      route: "admin.total_scores",
                  },
              ]
            : [
                  {
                      label: "5TH ID BAND",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="5TH ID BAND"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_1",
                  },
                  {
                      label: "MIGHTY BAND",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="MIGHTY BAND"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_2",
                  },
                  {
                      label: "BANDILA",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="BANDILA"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_3",
                  },
                  {
                      label: "MYXTURE",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="MYXTURE"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_4",
                  },
                  {
                      label: "REVERIE",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="REVERIE"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_5",
                  },
                  {
                      label: "AGIMAT",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="AGIMAT"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_6",
                  },
                  {
                      label: "HADAK",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="HADAK"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_7",
                  },
                  {
                      label: "PUNLA",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="PUNLA"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_8",
                  },
                  {
                      label: "ULTRAVIOLET",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="ULTRAVIOLET"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_9",
                  },
                  {
                      label: "KALAKIP",
                      icon: (
                          <img
                              src="/logo.png"
                              alt="KALAKIP"
                              className="w-6 h-6"
                          />
                      ),
                      route: "band_10",
                  },
              ];

    return (
        <div className="dark">
            <div
                className={cn(
                    "flex flex-1 flex-col overflow-hidden rounded-md border border-neutral-200 bg-gray-100 md:flex-row dark:border-neutral-700 dark:bg-neutral-800 w-full h-screen",
                )}
            >
                <Sidebar open={open} setOpen={setOpen}>
                    <SidebarBody className="justify-between gap-10">
                        <div className="flex flex-col overflow-x-hidden overflow-y-auto">
                            {/* Logo at the top */}
                            {open ? <Logo /> : <LogoIcon />}

                            <SidebarHeader
                                label={
                                    <>
                                        <div className="text-l">
                                            BAMBANTI FESTIVAL
                                        </div>
                                        <div className="text-[9px] text-white/70">
                                            Battle of the Bands
                                        </div>
                                    </>
                                }
                            />

                            {/* Main links */}
                            <div className="mt-5 flex flex-col gap-2">
                                {mainLinks.map((link, idx) => {
                                    const iconElement = React.cloneElement(
                                        link.icon,
                                        {
                                            className:
                                                "h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200",
                                        },
                                    );

                                    return (
                                        <SidebarLink
                                            key={idx}
                                            link={{
                                                label: link.label,
                                                icon: iconElement,
                                                href: "#", // href is required but will be handled via onClick
                                                className:
                                                    "text-neutral-700 dark:text-neutral-200",
                                                onClick: (e) => {
                                                    e.preventDefault();
                                                    router.get(
                                                        route(link.route),
                                                    );
                                                },
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <SidebarLink
                                link={{
                                    label: `${
                                        user?.role === "admin"
                                            ? "Admin"
                                            : "Judge"
                                    }: ${user?.name || "User"}`,
                                    href: "#",
                                    icon: (
                                        <img
                                            src="/isu-logo.png"
                                            className="h-7 w-7 shrink-0 rounded-full"
                                            width={50}
                                            height={50}
                                            alt="Avatar"
                                        />
                                    ),
                                    className:
                                        "text-neutral-700 dark:text-neutral-200",
                                }}
                            />
                            <SidebarLink
                                link={{
                                    label: "Logout",
                                    href: "#",
                                    icon: (
                                        <LogOut className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
                                    ),
                                    onClick: (e) => {
                                        e.preventDefault();
                                        router.post("/logout");
                                    },
                                    className:
                                        "text-neutral-700 dark:text-neutral-200",
                                }}
                            />
                        </div>
                    </SidebarBody>
                </Sidebar>

                <div className="flex-1 flex flex-col h-full border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900 overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}
