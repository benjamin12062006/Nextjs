import {z} from "zod";
import { categories, dateaRangeValues, types } from "./consts";

export const settingsSchema = z.object({
  fullName: z.string()
    .min(2, "Full name must be at least 2 characters long")
    .max(50, "Full name must be less than 50 characters"),
  defaultView: z.enum(dateaRangeValues, {
    errorMap: () => ({ message: "Please select a valid default view" })
  })
})




export const transactionSchema = z.object({
  type: z.enum(types),
  category: z.preprocess(val => val?.length ? val : undefined, z.string().optional()),
  amount: z.coerce.number().min(0.3, {
    message: "Amount must be greater than 0"
  }),
  description: z.string().optional(),
  created_at: z.string().refine(
    val =>  !isNaN(Date.parse(val)),
    {
      message: "Invalid date"
    }
  )
}).refine(data =>{
  // Validación adicional (concisa):
  // - Si `type` es "Expense" entonces `category` es obligatorio
  //   y su valor debe existir en el array `categories`.
  // - Para otros `type` la categoría no es obligatoria.
  if(data.type === "Expense"){
    return data.category !== undefined && categories.includes(data.category); //true or false
  }
  return true;
},{ //le decimos a zod donde enlazar si da false
  path: ["category"], // especifica el campo que falla
  message: "Category is required for expenses"
});

