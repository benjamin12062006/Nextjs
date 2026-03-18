'use server';
import { revalidateTag, revalidatePath } from "next/cache";
import { createClient } from "./supabase/server";
import { settingsSchema, transactionSchema } from "./validation";
import { redirect } from "next/navigation";

export const purgeTransactionListCache = async () => { 
  // TÉCNICA 1: revalidateTag - Invalida específicamente los datos cacheados con tag 'transaction-list'
  // Según docs: Marca los datos como obsoletos, pero los datos frescos solo se obtienen cuando 
  // las páginas que usan ese tag son visitadas nuevamente
  revalidateTag('transaction-list'); 
  
  // TÉCNICA 2: revalidatePath - Invalida la ruta específica para forzar actualización inmediata
  // Según docs: Invalida una ruta específica y actualiza la UI inmediatamente si estás viendo esa ruta
  // También invalida el Full Route Cache y purga el Client-side Router Cache
  revalidatePath('/dashboard');
};

export async function createTransaction(formData){
  console.log('Form data received in action:', formData);
  const validated = transactionSchema.safeParse(formData);
  console.log('Validated data:', validated);

  if (!validated.success) {
    throw new Error('Invalid form data');
  }

  const supabase = await createClient();
  const {error} = await supabase.from('transactions').insert(validated.data);

  if (error) {
    console.error('Error creating transaction:', error);
    throw new Error(`Failed to create transaction: ${error.message}`);
  }
  
  return { success: true };
} 



export async function updateTransaction(id, formData){
  console.log('Transaction ID:', id);
  console.log('Form data received in action:', formData);
  const validated = transactionSchema.safeParse(formData);
  console.log('Validated data:', validated);

  if (!validated.success) {
    throw new Error('Invalid form data');
  }

  const supabase = await createClient();
  const {error} = await supabase.from('transactions').update(validated.data).eq('id', id);

  if (error) {
    console.error('Error updating transaction:', error);
    throw new Error(`Failed to update transaction: ${error.message}`);
  }
  return { success: true };
} 



export async function fetchTransactions(range, offset = 0, limit = 10) {
  const supabase = await createClient();
  let { data:transactions, error } = await supabase
    .rpc('fetch_transactions', {
          limit_arg : limit,
          offset_arg: offset,
          range_arg: range
    })
  if (error) throw new Error(error.message)

    return transactions || [];

}


export async function deleteTransaction(id){
   const supabase = await createClient();
   const {error} = await supabase.from('transactions').delete().eq('id', id);
   if (error) throw new Error(error.message);

   revalidatePath('/dashboard');
}


export async function login(prevState, formData){
  const supabase = await createClient();
  const email = formData.get('email');
  const password = formData.get('password');
  const {error} = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if(error) {
    return {
      error: true,
      message: `Failed to send email: ${error.message}`
    }
  }

  return {
    error: false,
    message: "Signed in successfully"
  }
}


export const handleSignOut = async () => {
    const supabase = await createClient();
    const {error} = await supabase.auth.signOut();
    
    redirect('/login');
  };


  export async function uploadAvatar(prevState, formData){
    try {
      const supabase = await createClient();
      const file = formData.get('file'); // Obtiene el archivo del formulario
      
      // Verifica que el archivo existe y no excede el tamaño de 5MB
      if(!file || file.size === 0){
        return {
          error: true,
          message: 'Please select a file to upload'
        };
      }
      
      if(file.size > 5 * 1024 * 1024){
        return {
          error: true,
          message: 'File is too large. Maximum size is 5MB'
        };
      }

      const fileExt = file.name.split('.').pop(); // Obtiene la extensión del archivo
      const fileName = `${Math.random()}.${fileExt}`; // Genera un nombre de archivo único

      // Primero obtenemos el avatar anterior antes de subir el nuevo
      const {data: userData, error: userError} = await supabase.auth.getUser(); 
      if(userError){
        return {
          error: true,
          message: `Failed to get user data: ${userError.message}`
        }
      }
      
      const oldAvatar = userData.user?.user_metadata?.avatar_url;

      // Subimos el nuevo archivo
      const {error: uploadError} = await supabase.storage.from('avatars').upload(fileName, file); 
      if(uploadError){
        return {
          error: true,
          message: `Failed to upload avatar: ${uploadError.message}`
        };
      }

      // Actualizamos el perfil del usuario con el nuevo avatar
      const {error: profileError} = await supabase.auth.updateUser({
        data: { avatar: fileName }
      });
      if(profileError){
        // Si falla la actualización del perfil, eliminamos el archivo que acabamos de subir
        await supabase.storage.from('avatars').remove([fileName]);
        return {
          error: true,
          message: `Failed to update profile: ${profileError.message}`
        };
      }

      // Solo después de que todo sea exitoso, eliminamos el avatar anterior
      if(oldAvatar && oldAvatar.trim() !== ''){
        console.log('Removing old avatar:', oldAvatar);
        const {error: deleteError} = await supabase.storage
          .from('avatars')
          .remove([oldAvatar]);
        if(deleteError){
          console.log('Warning: Could not delete old avatar:', deleteError);
          // No fallar aquí, el nuevo avatar ya está funcionando
        }
      }

      return {
        error: false,
        message: 'Avatar uploaded successfully!'
      };
      
    } catch (error) {
      console.error('Upload error:', error);
      return {
        error: true,
        message: `Unexpected error: ${error.message}`
      };
    }
  }





  export async function updateSettings(prevState, formData){
    const validated = settingsSchema.safeParse({
      fullName: formData.get('fullName'),
      defaultView: formData.get('defaultView')
    });
    
    if (!validated.success){
      console.log('Validation errors:', validated.error.flatten().fieldErrors);
      return {
        error: true,
        message: 'Please fix the errors below',
        errors: validated.error.flatten().fieldErrors,
      };
    }
    
    try {
      const supabase = await createClient();
      const {error} = await supabase.auth.updateUser({
        data:{
          fullName: validated.data.fullName,
          defaultView: validated.data.defaultView
        }
      });

      if(error){
        return {
          error: true,
          message: `Failed to update settings: ${error.message}`,
          errors: {}
        };
      }

      return {
        error: false,
        message: 'Settings updated successfully',
        errors: {}
      };
    } catch (error) {
      return {
        error: true,
        message: `Unexpected error: ${error.message}`,
        errors: {}
      };
    }
  }
