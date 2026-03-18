'use client';

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Select from "./select";
import RangeSelect from "./range-select";

export default function Range({defaultView}){
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const {replace} = useRouter();

    const range = searchParams.get('range') ?? defaultView ?? 'Last30days'; // Default to Last30days if not present

    const handleChange = e => {
                const params = new URLSearchParams(searchParams);
                params.set('range', e.target.value);
                replace(`${pathName}?${params.toString()}`); // Update the URL with the new range
            }

    return (<>
        <RangeSelect
            defaultValue={range}
            onChange={handleChange}
        />
    </>)
}