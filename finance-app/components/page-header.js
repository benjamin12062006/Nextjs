import Link from "next/link"; 
import DarkModeToggle from "./dark-mode-toggle";
import { getServerDarkMode } from "@/hooks/use-server-dark-mode";
import { createClient } from "@/lib/supabase/server";
import { CircleUser, KeyRound } from "lucide-react";
import { sizes, variants } from "@/lib/variants";
import SignOutButton from "./sign-out-button";
import Avatar from "./avatar";


export default async function PageHeader({className}) {
  const theme = await getServerDarkMode();
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  return (
    <header className={`flex justify-between items-center ${className}`}>
      <Link href={"/dashboard"} className="text-lg hover:underline">
        Finance App
      </Link>
      <div className="flex items-center">
        <DarkModeToggle defaultMode={theme} />
        {user && (
          <Link href={"/dashboard/settings"}  className={`flex items-centers space-x-1 ${variants['ghost']} ${sizes['sm']}`}>
            <Avatar/>
            <span className="ml-2">{user?.user_metadata?.fullName ?? user?.email}</span>
          </Link>
        )}
        {user && <SignOutButton />}
        {!user && (
          <Link
            href={"login"}
            className={`${variants["ghost"]} ${sizes["sm"]}`}
          >
            <KeyRound className="w-4 h-4" />
          </Link>
        )}
      </div>
    </header>
  );
}
