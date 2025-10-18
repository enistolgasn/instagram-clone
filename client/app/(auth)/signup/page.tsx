import Footer from "../components/Footer";
import RegistrationPages from "../components/RegistrationPages";

export default function Signup() {
    return (
        <div className="w-full h-full flex-col items-center p-[10px]">
            <div className="w-full h-full max-h-[800px] flex items-center justify-center">
                <RegistrationPages />
            </div>
            <div className="flex items-center justify-center">
                <Footer />
            </div>
        </div>
    );
}