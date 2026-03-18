'use client'

import Button from "@/components/button";
import Input from "@/components/input";
import Label from "@/components/label";
import Select from "@/components/select";
import { categories, types } from "@/lib/consts";
import { useForm } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import { transactionSchema } from "@/lib/validation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTransaction, purgeTransactionListCache, updateTransaction } from "@/lib/actions";
import FormError from "@/components/form-error";
import { set } from "zod";
export default function TransactionForm({initialData}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    resolver: zodResolver(transactionSchema),
    defaultValues: initialData ?? {
      created_at:new Date().toISOString().split('T')[0]
    }
  });

  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [lastError, setLastError] = useState();
  const type = watch('type');

  const editing = Boolean(initialData); // Convertimos a booleano

  const onSubmit = async (data) => {
    setIsSaving(true);
    setLastError();
    try {
      if(editing){
        await updateTransaction(
          initialData.id, 
          data
        );
      }else{
        const result = await createTransaction(data);
        if (!result || !result.success) {
          throw new Error("Failed to create transaction");
      }
      }
      await purgeTransactionListCache();
      router.refresh();
      router.push("/dashboard");
    } catch (error) {
      setLastError(error?.message);
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="mb-1">Type</Label>
          <Select {...register("type",{
            onChange:(e)=>{
              if(e.target.value !== "Expense"){
                setValue("category", undefined) // Limpiar categoría si no es un gasto
              }
            }
          })}>
            {types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </Select>
          {errors.type && <p className="text-sm text-red-500 mt-1">{errors.type.message}</p>}
          <FormError errors={errors.type} />
        </div>
        <div>
          <Label className="mb-1">Category</Label>
          <Select {...register("category")} disabled={type !== "Expense"}>
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </Select>
          <FormError errors={errors.category?.message} />
        </div>
        <div>
          <Label className="mb-1">Date</Label>
          <Input disabled={editing} {...register("created_at")} />
          <FormError errors={errors.created_at?.message} />  
        </div>
        <div>
          <Label className="mb-1">Amount</Label>
          <Input
            type="number"
            step="0.01"
            {...register("amount")}
          />
          <FormError errors={errors.amount?.message} />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <Label className="mb-1">Description</Label>
          <Input
            {...register("description")}
          />
          <FormError errors={errors.description?.message} />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div>
          {lastError && <FormError errors={lastError} />}
        </div>
        <Button type="submit" disabled={isSaving}>Save</Button>
      </div>
    </form>
  );
}
