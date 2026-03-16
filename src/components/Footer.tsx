import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-display font-bold text-xl text-secondary-foreground">
            <img src={logo} alt="Solarbean Energies" className="h-8 w-auto" />
            Solarbean Energies
          </div>
          <p className="text-secondary-foreground/60 text-sm">
            © {new Date().getFullYear()} Solarbean Energies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
