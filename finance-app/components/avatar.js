import { createClient } from "@/lib/supabase/server";
import { Circle, CircleUser } from "lucide-react";
import Image from "next/image";
export default async function Avatar({ width=32, height=32 }) {
    const supabase = await createClient();
    const {data: {user}} = await supabase.auth.getUser();
    const avatarPath = user?.user_metadata?.avatar;
    if (!avatarPath) return <CircleUser className="w-12 h-12 " />;

    const {data:imageData, error} = await supabase.storage.from('avatars').createSignedUrl(avatarPath, 60 * 5);
    // console.log(imageData, error);

    if(error || !imageData?.signedUrl) return <CircleUser className="w-12 h-12 " />;

  return <Image src={imageData.signedUrl} width={width} height={height} alt="Avatar"   />
}
