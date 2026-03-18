'use client';

import Alert from "@/components/alert";
import AlertError from "@/components/alert-error";
import AlertSuccess from "@/components/alert-succes";
import Input from "@/components/input";
import SubmitButton from "@/components/submit-button";
import { uploadAvatar } from "@/lib/actions";

import { useState, useActionState } from "react";

const initalMessage = {
    message: "",
    error: null,
}

export default function AvatarPage() {
    const [message, setMessage] = useActionState(uploadAvatar, initalMessage);

    return (
      <div>
        <h1 className="text-4xl font-semibold mb-8">Avatar</h1>

        <form className="space-y-4" action={setMessage}>
          {message?.error === true && (
            <AlertError message={message.message} />
          )}

          {message?.error === false && (
            <AlertSuccess message={message.message} />
          )}

          <Input type="file" name="file" id="file" />
          <SubmitButton>Upload Avatar</SubmitButton>
        </form>
      </div>
    );
}
