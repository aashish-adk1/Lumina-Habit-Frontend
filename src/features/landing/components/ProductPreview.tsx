export default function ProductPreview() {
  return (
    <section aria-label="Product preview" className="pt-4 pb-14 sm:pt-8 sm:pb-16">
      <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-12">
        <img
          src="/dashboard-preview.png"
          alt="Lumina Habit dashboard preview"
          className="hidden h-auto w-full rounded-2xl border border-border sm:block dark:hidden"
        />
        <img
          src="/dashboard-preview-dark.png"
          alt="Lumina Habit dashboard preview"
          className="hidden h-auto w-full rounded-2xl border border-border sm:dark:block"
        />
      </div>
    </section>
  );
}
