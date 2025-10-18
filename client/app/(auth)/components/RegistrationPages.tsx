"use client";

import { useState } from "react";
import SignupForm from "./SignupForm";
import ProfileInfo from "./ProfileInfo";
import Validation from "./Validation";

export default function RegistrationPages() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState(null);

    return (
        <div>
            {step === 1 && (
                <SignupForm onNext={() => setStep(2)} setData={setData} />
            )}
            {step === 2 && (
                <ProfileInfo
                    data={data}
                    onNext={() => setStep(3)}
                    onBack={() => setStep(1)}
                />
            )}
        </div>
    );
}