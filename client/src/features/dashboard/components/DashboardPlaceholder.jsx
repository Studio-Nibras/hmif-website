import { Button, Card } from "../../../components/ui";

export default function DashboardPlaceholder({
  title,
  icon: Icon,
  onBack,
}) {
  return (
    <Card
      as="section"
      className="rounded-3xl border-slate-200/80 px-6 py-16 text-center shadow-sm sm:px-10"
    >
      <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-hmif-teal/10 text-hmif-teal">
        {Icon && <Icon aria-hidden="true" className="size-6" />}
      </div>

      <h2 className="mt-5 font-heading text-xl font-extrabold text-hmif-navy">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        Modul ini akan kita implementasikan berikutnya. Layout dashboard dan
        autentikasi admin tetap aktif.
      </p>

      <Button onClick={onBack} className="mt-6">
        Kembali ke overview
      </Button>
    </Card>
  );
}
