import { LoginForm } from "./login-form";

function Loginform() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-4 md:p-6 lg:p-10">
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
        <LoginForm />
      </div>
    </div>
  );
}

export default Loginform;
