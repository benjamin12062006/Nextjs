import PageHeader from "@/components/page-header";


export default function Home({children}) {
  return (
    <>
        <PageHeader />
        <main className="flex-grow">
           {children}
        </main>
        <footer className="mt-auto text-center py-8">
          Footer Content
        </footer>
    </>

  );
}
