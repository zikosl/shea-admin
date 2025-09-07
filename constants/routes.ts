import { RelativePathString } from "expo-router";






export const Routes: { name: string, title: string, href: RelativePathString, icon: string }[] = [

    {
        name: "products",
        title: "Products",
        href: "/product",
        icon: "shopping-bag-outline"
    },
    {
        name: "notification",
        title: "Updates",
        href: "/notification",
        icon: "bell-outline"
    },
    {
        name: "profile",
        title: "Profile",
        href: "/profile",
        icon: "person-outline"
    }
]