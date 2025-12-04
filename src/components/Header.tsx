import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useAuthStore } from "@/store/authState";
import { useUserQuery } from "@/hooks/use-chartform-query";
const Header = () => {
  const user = useAuthStore((state) => state.user);
  const { isLoading, error } = useUserQuery();

  const current = new Date();

  const date = `${current.getDate()}/${
    current.getMonth() + 1
  }/${current.getFullYear()}`;

  if (isLoading) return <p>Loading expenses...</p>;
  if (error) return <p>Error loading expenses!</p>;

  return (
    <div className="flex h-20 mb-5">
      <SidebarProvider>
        <div className="flex flex-1 flex-col">
          <header className="bg-card sticky top-0 z-50 border-b">
            <div className="flex w-full items-center justify-between gap-6 px-4 py-2 sm:px-6">
              <div className="flex items-center gap-4">
                <Avatar className="size-10 rounded-md">
                  <AvatarImage src="https://r2.erweima.ai/imgcompressed/compressed_c91fd23d4370d531174ca24861bfab7d.webp" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <Separator
                  orientation="vertical"
                  className="hidden !h-4 sm:block"
                />
                <Breadcrumb className="hidden sm:block">
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
              <div></div>
              <div className="flex items-center gap-1.5">
                <div className="flex flex-col pr-6">
                  <h1 className="font-poppins ">{user?.username}</h1>
                  <h3>{date}</h3>
                </div>
                <Avatar className="size-11 rounded-md">
                  <AvatarImage src={user?.profilepic} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default Header;
