'use client';
import Input from "@/components/input";
import SubmitButton from "@/components/submit-button";
import { login } from "@/lib/actions";
import { useActionState } from "react";

const initialState = {
    message: "",
    error: false
}


export default function LoginForm() {
    const [state, formAction] = useActionState(login, initialState); // le pasa a login el estado inicial

  return (
    <form action={formAction} className="flex flex-col space-y-4">
      <Input required name="email" type="email" placeholder="Email" />
      <Input required name="password" type="password" placeholder="Password" />
     <SubmitButton type="submit" className="w-full" size="sm">Sign in</SubmitButton>
     <p className={`${state?.error ? "text-red-500" : "text-green-500"} text-sm text-center`}>
       {state?.message}
     </p>
    </form>
  );
}
