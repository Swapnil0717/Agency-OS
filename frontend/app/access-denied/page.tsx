import ErrorPage from "@/components/error/ErrorPage";

export default function AccessDeniedPage() {
  return (
    <ErrorPage
      code="403"
      title="Access Denied"
      description="You don't have permission to access this resource."
    />
  );
}