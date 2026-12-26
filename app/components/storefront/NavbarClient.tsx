
"use client";

import Link from "next/link";
import NavbarLinks from "./NavbarLinks";
import { ShoppingBagIcon, MenuIcon } from "lucide-react";
import { UserDropdown } from "./UserDropdown";
import { Button } from "@/components/ui/button";
import {
  LoginLink,
  RegisterLink,
} from "@kinde-oss/kinde-auth-nextjs/components";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

type NavbarUser = Awaited<
  ReturnType<Awaited<ReturnType<typeof getKindeServerSession>>["getUser"]>
>;

export function NavbarClient({
  user,
  total,
}: {
  user: NavbarUser;
  total: number;
}) {
  const email = user?.email ?? "";
  const name = user?.given_name ?? "";
  const userImage =
    user?.picture ?? `https://avatar.vercel.sh/${name || "user"}`;

  return (
    <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
      <div className="flex items-center">
        <Link href="/">
          <h1 className="text-black font-bold text-xl lg:text-3xl">
            Avenue<span className="text-primary">Mart</span>
          </h1>
        </Link>

        <div className="hidden md:block">
          <NavbarLinks />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link href="/bag" className="group p-2 flex items-center mr-2">
                <ShoppingBagIcon className="h-6 w-6 text-gray-400 group-hover:text-gray-500" />
                <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                  {total}
                </span>
              </Link>

              <UserDropdown
                email={email}
                name={name}
                userImage={userImage}
              />
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <LoginLink>Sign in</LoginLink>
              </Button>
              <Button variant="ghost" asChild>
                <RegisterLink>Create Account</RegisterLink>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <Sheet>
          <SheetTrigger className="md:hidden">
            <MenuIcon className="h-7 w-7" />
          </SheetTrigger>

          <SheetContent side="right" className="w-64">
            <SheetHeader>
              <SheetTitle>
                <Link href="/">
                  <h1 className="text-black font-bold text-xl lg:text-3xl">
                    Avenue<span className="text-primary">Mart</span>
                  </h1>
                </Link>
              </SheetTitle>
            </SheetHeader>

            <div className="mt-6 flex flex-col gap-4">
              <div className="px-4">
                <NavbarLinks />
              </div>

              {user ? (
                <>
                  <Link href="/bag" className="flex items-center gap-2">
                    <ShoppingBagIcon className="h-6 w-6" />
                    <span>{total} items</span>
                  </Link>

                  <UserDropdown
                    email={email}
                    name={name}
                    userImage={userImage}
                  />
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Button variant="outline" asChild>
                    <LoginLink>Sign in</LoginLink>
                  </Button>
                  <Button variant="default" asChild>
                    <RegisterLink>Create Account</RegisterLink>
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
