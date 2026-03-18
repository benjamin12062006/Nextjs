'use client'
import { LogOut } from "lucide-react";
import SubmitButton from "./submit-button";
import { handleSignOut } from "@/lib/actions"; 

export default function SignOutButton() {


  return (
    <form action={handleSignOut}>
        <SubmitButton variant="ghost" size="sm" onClick={handleSignOut} className="ml-2 flex items-center">
            <LogOut  className="w-4 h-4"/>
        </SubmitButton>

    </form>
  );
}
