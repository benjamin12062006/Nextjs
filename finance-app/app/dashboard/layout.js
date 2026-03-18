import PageHeader from "@/components/page-header";

export default function DashboardLayout({children}) {
  return (
    <>
      <PageHeader className="my-8"/>
      <main>{children}</main>
    </>
  );
}
