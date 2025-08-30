import { ThemeToggle } from "@/components/theme-toggle";
import {
  SignInButton,
  SignOutButton,
  UserButton,
  SignIn,
  SignedOut,
  ClerkProvider,
  SignedIn,
} from "@clerk/nextjs";
import Link from "next/link";

export default function Navigation() {
  return (
    <div className="w-full bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4">
      <nav className="w-full flex justify-between space-x-4">
        <div>Link to page</div>
        <div className=" flex">
          <SignedOut>
            <SignInButton mode="modal" />
          </SignedOut>
          {/*            <UserButton /> */}
          <SignedIn>
            <Link href="/user-profile">User Profile</Link>
            <SignOutButton />
          </SignedIn>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
