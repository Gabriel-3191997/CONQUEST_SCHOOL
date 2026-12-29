import { useState } from "react"
import AdmissionForm from "./form"

function Admission() {
    const [isFormOpen, setIsFormOpen] = useState(true)

    return isFormOpen ? <AdmissionForm onClose={() => setIsFormOpen(false)} /> : null
}

export default Admission;
