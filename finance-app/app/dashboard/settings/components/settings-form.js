'use client';

import AlertError from "@/components/alert-error";
import AlertSuccess from "@/components/alert-succes";
import FormError from "@/components/form-error";
import Input from "@/components/input";
import Label from "@/components/label";
import RangeSelect from "@/components/range-select";
import SubmitButton from "@/components/submit-button";
import { updateSettings, uploadAvatar } from "@/lib/actions";
import { useState, useActionState } from "react";

const initalMessage = {
    message: "",
    error: null,
    errors:{

    }
}

export default function SettingsForm({defaults}) {
    console.log('defaults:', defaults);
    const [message, setMessage] = useActionState(updateSettings, initalMessage);
    console.log('message:', message);
    
    return (
        <form className="space-y-4" action={setMessage}>
          {message?.error === true && (
            <AlertError message={message.message} />
          )}

          {message?.error === false && (
            <AlertSuccess message={message.message} />
          )}

          <Label htmlFor="fullName">User full name</Label>
          <Input id="fullName" type="text" name="fullName" defaultValue={defaults?.fullName} />
          {message?.errors?.fullName?.map((error, index) => (
            <FormError key={`fullName-${index}`} errors={error} />
          ))}

          <Label htmlFor="defaultView">Default Transactions</Label>
          <RangeSelect name="defaultView" id="defaultView" defaultValue={defaults?.defaultView} />
          {message?.errors?.defaultView?.map((error, index) => (
            <FormError key={`defaultView-${index}`} errors={error} />
          ))}
          
          <SubmitButton>Update Settings</SubmitButton>
        </form>
    );
}
