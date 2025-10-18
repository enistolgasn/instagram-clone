import { cn } from "@/lib/utils";
import { useState } from "react";
import { FieldValues, UseFormRegister, UseFormWatch } from "react-hook-form";

type InputProps = {
    text: string;
    type: string;
    name: string;
    register: UseFormRegister<FieldValues>;
    validation: object;
    watch?: UseFormWatch<FieldValues>;
}

export default function Input({ text, type, name, register, validation, watch }: InputProps) {
    const [show, setShow] = useState(false);
    const placeholder = name === "emailConfirmation" ? "Confirmation Code" : ""

    return (
        <div className="w-full relative">
            <input
                {...register(name, validation)}
                type={show ? "text" : type}
                name={name}
                placeholder={placeholder}
                className={cn(
                    name !== "emailConfirmation" && "peer block w-[268px] h-[36px] border border-[#dbdbdb] focus:border-[#a8a8a8] rounded-xs outline-none mb-[6px] ml-[40px] mr-[40px] px-2 valid:pt-3 valid:text-xs",
                    type === "password" && "pr-12",
                    name === "emailConfirmation" && "w-[268px] h-[36px] px-[12px] py-[4px] placeholder:text-[16px] outline-none border border-[#dbdbdb] focus:border-[#a8a8a8] rounded-md ml-[40px] mr-[40px]"
                )}
                required={true}
            />
            {
                type === "password" && watch && watch("password").length > 0 && (
                    <button
                        type="button"
                        className="absolute -translate-y-1/2 top-1/2 right-12 font-semibold text-sm cursor-pointer hover:opacity-50"
                        onClick={() => setShow(!show)}
                    >
                        {show ? "Hide" : "Show"}
                    </button>
                )
            }
            {
                name !== "emailConfirmation" && (
                    <label htmlFor="" className="absolute left-[50px] top-1/2 -translate-y-1/2 pointer-events-none text-[12px] transition-all peer-valid:top-[10px] peer-valid:text-xs">
                        <span>{text}</span>
                    </label>
                )
            }
        </div>
    );
}