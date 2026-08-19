export default function ProgressBar({ step }) {

  return (
    <div className="mt-6">
  <div className="h-2 w-full rounded-full bg-lilac">
    <div className="h-full w-1/3 rounded-full bg-navy" style={{ width: `${(step / 3) * 100}%` }} />
  </div>

  <p className="mt-3 text-sm text-dark dark:text-lilac">
    Step {step} of 3
  </p>
</div>
  );
}