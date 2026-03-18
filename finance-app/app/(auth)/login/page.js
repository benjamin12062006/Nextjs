import LoginForm from "./components/login-form";

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-4 sm:w-[350px] py-40">
       <div className="flex flex-col space-y-8 text-center">
            <h1 className="text-2xl font-bold">Welcome back!</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Please enter your credentials to continue.</p>

       </div>
       <LoginForm />
    </div>
  );
}
