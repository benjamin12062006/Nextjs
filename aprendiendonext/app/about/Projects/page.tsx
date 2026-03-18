import { Suspense } from 'react';
import ProjectList from './components/project-list';
import ProjectListLoading from './components/project-list-loading';
import { ErrorBoundary } from 'react-error-boundary';
import H1 from '@/components/h1';

export default function ProjectsPage() {
  return (
    <div className="p-20">
      <H1>Projects</H1>
      <ErrorBoundary
        fallback={
            <div className="p-4 bg-red-100 text-red-700 rounded">
            <h2 className="text-lg font-bold">Error al cargar proyectos</h2>
            <p>Por favor, inténtelo de nuevo más tarde.</p>
            </div>
        }
      >
        <Suspense fallback={<ProjectListLoading />}>
          <ProjectList />
        </Suspense>
      </ErrorBoundary>

    </div>
  );
}