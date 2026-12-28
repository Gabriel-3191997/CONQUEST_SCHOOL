import NavBar from "../components/nav"
import Banner from "../components/banner"
import Section from "../components/section"
import Events from "../components/events"
import Updates from "../components/updates"
import Admin from "../components/admission_section"
import AdmissionForm from "../components/admission/form"
import Newsletter from "../components/newsletter"
import Footer from "../components/footer"

function HomePage() {

    return(

        <>
            
            <NavBar />
            <Banner />
            <Section />
            <Events />
            <Admin/>
            <section id="admission-form" className="scroll-mt-24">
                <AdmissionForm />
            </section>
            <Updates />
            <Newsletter />
            <Footer/>
        </>
    )
}
export default HomePage
