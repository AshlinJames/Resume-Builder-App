import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-white text-slate-800">
      <div className="text-center">
        <div className="text-[22vw] leading-none font-extrabold text-slate-200 select-none">
          404
        </div>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
          Uh-oh!
        </h1>
        <p className="mt-3 text-slate-500 text-lg">We can’t find that page.</p>
        <div className="mt-8">
         <Link to={'/'}> <button className="btn text-primary">Go Back Home</button></Link>
        </div>
      </div>
    </main>
  );
}
