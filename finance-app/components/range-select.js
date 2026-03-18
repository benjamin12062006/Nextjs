import Select from "./select";

export default function RangeSelect(props) {
    return (
        <Select
            {...props}
        >
            <option value={"last24hours"}>Last 24 Hours</option>
            <option value={"last7days"}>Last 7 Days</option>
            <option value={"last30days"}>Last 30 Days</option>
            <option value={"last12months"}>Last 12 Months</option>

        </Select>
    );
}
