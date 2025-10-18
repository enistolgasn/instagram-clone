import { useEffect, useState } from "react";
import { FieldValues, UseFormRegister, UseFormWatch } from "react-hook-form";

type ProfileInfoSelectBoxProps = {
    register: UseFormRegister<FieldValues>;
    watch: UseFormWatch<FieldValues>;
    name: string;
}

export default function ProfileInfoSelectBox({ register, watch, name }: ProfileInfoSelectBoxProps) {
    const [daysForMonth, setDaysForMonth] = useState(31);

    useEffect(() => {
        const getDaysForMonth = (year: number, month: number) => {
            const daysPerMonth: { [key: number]: number } = {
                1: 31,
                2: 28,
                3: 31,
                4: 30,
                5: 31,
                6: 30,
                7: 31,
                8: 31,
                9: 30,
                10: 31,
                11: 30,
                12: 31
            }

            if (month === 2) {
                if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
                    return 29
                }
            }

            return daysPerMonth[month];
        }

        setDaysForMonth(getDaysForMonth(Number(watch("year")), Number(watch("month"))));

        if (Number(watch("day")) > getDaysForMonth(Number(watch("year")), Number(watch("month")))) {
            watch("day").value = 1;
        }
    }, [watch("year"), watch("month")]);

    const years = Array.from({ length: 76 }, (_, i) => 1950 + i);

    const months = [
        "Ocak",
        "Şubat",
        "Mart",
        "Nisan",
        "Mayıs",
        "Haziran",
        "Temmuz",
        "Ağustos",
        "Eylül",
        "Ekim",
        "Kasım",
        "Aralık"
    ];

    return (
        <select
            {...register(name)}
            name={name}
            id=""
            className="border border-[#dbdbdb] rounded-xs outline-none h-[36px] pl-[8px] pr-[24px] mb-[8px]"
        >
            {
                name === "month" && months.map((m, index) => (
                    <option key={index} value={index + 1}>{m}</option>
                ))
            }
            {
                name === "day" && Array.from({ length: daysForMonth }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))
            }
            {
                name === "year" && years.map(y => (
                    <option key={y} value={y}>{y}</option>
                ))
            }
        </select>
    );
}