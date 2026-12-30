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
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-0 sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="admission-form-title"
                className="h-auto w-full rounded-none bg-teal-900 p-5 shadow-2xl sm:w-xl sm:p-8"
            >
                <Form />
            </section>
        </div>
    )
}

export default AdmissionForm;
