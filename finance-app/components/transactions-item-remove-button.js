
'use client'

import { deleteTransaction } from "@/lib/actions";
import Button from "./button";
import { Loader, X } from "lucide-react";
import { useState } from "react";

export default function TransactionsItemRemoveButton({id, onRemoved}) {

    const [loading, setLoading] = useState();
    const [confirmed, setConfirmed] = useState();
    const handleRemove = async () => {
        if(!confirmed) {setConfirmed(true); return;}
        await deleteTransaction(id);
        try {
            setLoading(true);
            await deleteTransaction(id);
            onRemoved(id);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);  
        }
    };

    return (
        <Button sizes="xs" variant={!confirmed ? "ghost" : "danger"} onClick={handleRemove} aria-disabled={loading}>
            {!loading && <X className="w-4 h-4" />}
            {loading && <Loader className="w-4 h-4 animate-spin" />}
        </Button>
    );
}
