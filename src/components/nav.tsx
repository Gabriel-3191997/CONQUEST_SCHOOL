import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
// import TopNav from "../components/top_nav"
const links = [
  { label: "Home", to: "#banner" },
  { label: "About", to: "#about" },
  { label: "Academics", to: "#academics" },
  { label: "Campus Life", to: "#campus-life" },
  { label: "Admission", to: "#admission" },
  { label: "Contact", to: "#contact" },
];

function NavBar() {
  return (
    <>
    {/* <TopNav/> */}
    <Navbar fluid rounded className="fixed inset-x-0 top-0 z-50 m-0 w-full py-5 rounded-none bg-white! dark:bg-white! shadow-none">
      <NavbarBrand href="#banner" aria-label="Conquest School home">
        {/* <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="" /> */}
        <span className="self-center whitespace-nowrap uppercase md:text-3xl text-3xl md:mx-8 lg:mx-8 mx-8 lg:text-3xl font-extrabold text-teal-950">
          Conquest
        </span>
      </NavbarBrand>
      <NavbarToggle className="!text-teal-950 hover:!bg-teal-50 focus:!ring-teal-800 dark:!text-teal-950 dark:hover:!bg-teal-50 dark:focus:!ring-teal-800" />
      <NavbarCollapse >
        {links.map(({ label, to }) => (
          <NavbarLink key={to} href={to} className="md:text-lg lg:text-lg text-md font-medium !text-teal-900 dark:!text-teal-900 md:mr-8 border-none hover:!text-teal-950 md:hover:!text-teal-950">
            {label}
          </NavbarLink>
        ))}
      </NavbarCollapse>
    </Navbar>
    <div aria-hidden="true" className="h-20 w-full" />
    </>
  );
}

export default NavBar;
