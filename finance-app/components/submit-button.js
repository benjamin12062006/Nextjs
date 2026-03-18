import Button from "./button";
import { useFormStatus } from "react-dom";
import { Loader } from "lucide-react";
export default function SubmitButton(props) {
    const { pending } = useFormStatus();

    return (
        <Button {...props} disabled={pending} className={`${props.className} flex items-center space-x-1  justify-center`}>
            {pending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
            <span>{props.children}</span>

        </Button>
    );
}
