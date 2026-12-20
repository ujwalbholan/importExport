type PageHeadersProps = {
  title: string;
  subTitle: string;
};

export function PageHeader({ title, subTitle }: PageHeadersProps) {
  return (
    <section className="flex flex-col gap-3 max-w-2xl">
      <h2 className="text-xl font-semibold tracking-tighter text-gray-950 sm:text-4xl">
        {title}
      </h2>
      <p className="text-sm text-gray-600">{subTitle}</p>
    </section>
  );
}
