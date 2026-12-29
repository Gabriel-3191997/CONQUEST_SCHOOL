import { useEffect } from "react"
import Form from "./admission_form"

type AdmissionFormProps = {
    onClose: () => void
}

function AdmissionForm({ onClose }: AdmissionFormProps) {
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") onClose()
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [onClose])

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="admission-form-title"
                className=" h-auto w-xl rounded-none bg-teal-900 p-5 shadow-2xl sm:p-8"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close admission form"
                    className="absolute right-5 cursor-pointer top-3 text-3xl leading-none text-red-600 hover:text-red-600"
                >
                    &times;
                </button>
                <Form />
            </section>
        </div>
    )
}

export default AdmissionForm;
