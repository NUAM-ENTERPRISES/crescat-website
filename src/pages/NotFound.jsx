import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <motionPage>
      <h1 className="font-['Montserrat'] text-6xl font-bold text-[#E4271F] mb-4">404</h1>
      <p className="text-[#4A4A4A] mb-8">Page not found.</p>
      <Link to="/" className="btn-red">
        Back to Home
      </Link>
    </motionPage>
  );
};

const motionPage = ({ children }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-5 text-center">
    {children}
  </div>
);

export default NotFound;